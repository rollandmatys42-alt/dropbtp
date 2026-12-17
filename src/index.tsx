import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('/api/*', cors())
app.use('/static/*', serveStatic({ root: './public' }))

// Health check
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', service: 'DropBTP SaaS' })
})

// Auth: Login
app.post('/api/auth/login', async (c) => {
  const { email, password } = await c.req.json()
  const user = await c.env.DB.prepare(
    'SELECT id, email, name, role, phone, company_name, trade, city, postal_code, credits, verified FROM users WHERE email = ? AND password_hash = ?'
  )
    .bind(email, password)
    .first()

  if (!user) {
    return c.json({ error: 'Invalid credentials' }, 401)
  }
  return c.json({ user })
})

// Auth: Register
app.post('/api/auth/register', async (c) => {
  const body = await c.req.json()
  const { email, password, name, role, phone, company_name, trade, city, postal_code } = body

  if (!email || !password || !name || !['artisan', 'client'].includes(role)) {
    return c.json({ error: 'Missing required fields' }, 400)
  }

  const existing = await c.env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first()
  if (existing) {
    return c.json({ error: 'Email already exists' }, 409)
  }

  const initialCredits = role === 'artisan' ? 20 : 0
  const result = await c.env.DB.prepare(
    `INSERT INTO users (email, password_hash, name, role, phone, company_name, trade, city, postal_code, credits, verified)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      email,
      password,
      name,
      role,
      phone || null,
      company_name || null,
      trade || null,
      city || null,
      postal_code || null,
      initialCredits,
      role === 'client' ? 1 : 0
    )
    .run()

  if (role === 'artisan') {
    await c.env.DB.prepare(
      `INSERT INTO credit_transactions (artisan_id, amount_credits, amount_eur, pack_name, type) VALUES (?, 20, 0, 'Welcome Bonus', 'bonus')`
    )
      .bind(result.meta.last_row_id)
      .run()
  }

  const user = await c.env.DB.prepare(
    'SELECT id, email, name, role, phone, company_name, trade, city, postal_code, credits, verified FROM users WHERE id = ?'
  )
    .bind(result.meta.last_row_id)
    .first()

  return c.json({ user }, 201)
})

// Auth: Get user by ID
app.get('/api/users/:id', async (c) => {
  const id = c.req.param('id')
  const user = await c.env.DB.prepare(
    'SELECT id, email, name, role, phone, company_name, trade, city, postal_code, credits, verified FROM users WHERE id = ?'
  )
    .bind(id)
    .first()
  if (!user) return c.json({ error: 'Not found' }, 404)
  return c.json({ user })
})

// Public / Marketplace Leads (anonymized contact info unless unlocked by artisan)
app.get('/api/leads', async (c) => {
  const trade = c.req.query('trade')
  const artisanId = c.req.query('artisan_id')

  let query = `
    SELECT l.*,
      (SELECT COUNT(*) FROM lead_unlocks u WHERE u.lead_id = l.id) as unlock_count
    FROM leads l
    WHERE l.status = 'qualified'
  `
  const params: any[] = []
  if (trade && trade !== 'all') {
    query += ' AND l.trade = ?'
    params.push(trade)
  }
  query += ' ORDER BY l.created_at DESC'

  const { results } = await c.env.DB.prepare(query).bind(...params).all()

  let unlockedIds = new Set<number>()
  if (artisanId) {
    const unlocks = await c.env.DB.prepare('SELECT lead_id FROM lead_unlocks WHERE artisan_id = ?')
      .bind(artisanId)
      .all()
    unlockedIds = new Set((unlocks.results || []).map((r: any) => r.lead_id))
  }

  const sanitized = (results || []).map((lead: any) => {
    const isUnlocked = unlockedIds.has(lead.id)
    return {
      ...lead,
      is_unlocked: isUnlocked,
      contact_name: isUnlocked ? lead.contact_name : '*** (Débloquer / Unlock)',
      contact_phone: isUnlocked ? lead.contact_phone : '+33 6 ** ** ** **',
      contact_email: isUnlocked ? lead.contact_email : '***@***.com'
    }
  })

  return c.json({ leads: sanitized })
})

// Create a new Lead (Client / Public Announcement)
app.post('/api/leads', async (c) => {
  const body = await c.req.json()
  const {
    client_id,
    title_fr,
    title_en,
    description_fr,
    description_en,
    trade,
    city,
    postal_code,
    budget_range,
    urgency,
    contact_name,
    contact_phone,
    contact_email
  } = body

  if (!title_fr || !description_fr || !trade || !city || !contact_name || !contact_phone || !contact_email) {
    return c.json({ error: 'Missing required fields' }, 400)
  }

  const result = await c.env.DB.prepare(
    `INSERT INTO leads (client_id, title_fr, title_en, description_fr, description_en, trade, city, postal_code, budget_range, urgency, status, lead_price_credits, contact_name, contact_phone, contact_email)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_review', 15, ?, ?, ?)`
  )
    .bind(
      client_id || null,
      title_fr,
      title_en || title_fr,
      description_fr,
      description_en || description_fr,
      trade,
      city,
      postal_code || '75000',
      budget_range || '2 000€ - 5 000€',
      urgency || '1_month',
      contact_name,
      contact_phone,
      contact_email
    )
    .run()

  return c.json({ id: result.meta.last_row_id, status: 'pending_review' }, 201)
})

// Artisan: Unlock a qualified lead
app.post('/api/leads/:id/unlock', async (c) => {
  const leadId = Number(c.req.param('id'))
  const { artisan_id } = await c.req.json()

  const artisan: any = await c.env.DB.prepare('SELECT * FROM users WHERE id = ? AND role = ?')
    .bind(artisan_id, 'artisan')
    .first()
  if (!artisan) return c.json({ error: 'Artisan not found' }, 404)

  const lead: any = await c.env.DB.prepare('SELECT * FROM leads WHERE id = ? AND status = ?')
    .bind(leadId, 'qualified')
    .first()
  if (!lead) return c.json({ error: 'Qualified lead not found' }, 404)

  const existing = await c.env.DB.prepare('SELECT id FROM lead_unlocks WHERE lead_id = ? AND artisan_id = ?')
    .bind(leadId, artisan_id)
    .first()
  if (existing) return c.json({ error: 'Already unlocked' }, 400)

  const countRes: any = await c.env.DB.prepare('SELECT COUNT(*) as cnt FROM lead_unlocks WHERE lead_id = ?')
    .bind(leadId)
    .first()
  if (countRes && countRes.cnt >= lead.max_artisans) {
    return c.json({ error: 'Max artisans reached for this lead' }, 400)
  }

  if (artisan.credits < lead.lead_price_credits) {
    return c.json({ error: 'Insufficient credits' }, 402)
  }

  // Deduct credits, insert unlock, log transaction
  await c.env.DB.prepare('UPDATE users SET credits = credits - ? WHERE id = ?')
    .bind(lead.lead_price_credits, artisan_id)
    .run()

  await c.env.DB.prepare(
    'INSERT INTO lead_unlocks (lead_id, artisan_id, credits_spent, status) VALUES (?, ?, ?, ?)'
  )
    .bind(leadId, artisan_id, lead.lead_price_credits, 'unlocked')
    .run()

  await c.env.DB.prepare(
    `INSERT INTO credit_transactions (artisan_id, amount_credits, amount_eur, pack_name, type) VALUES (?, ?, 0, ?, 'spend')`
  )
    .bind(artisan_id, -lead.lead_price_credits, `Unlock Lead #${leadId}`)
    .run()

  const updatedUser = await c.env.DB.prepare(
    'SELECT id, email, name, role, phone, company_name, trade, city, postal_code, credits, verified FROM users WHERE id = ?'
  )
    .bind(artisan_id)
    .first()

  return c.json({ success: true, lead, user: updatedUser })
})

// Artisan: Update unlock status / quote
app.patch('/api/unlocks/:id', async (c) => {
  const id = c.req.param('id')
  const { status, quote_amount, notes } = await c.req.json()
  await c.env.DB.prepare('UPDATE lead_unlocks SET status = ?, quote_amount = ?, notes = ? WHERE id = ?')
    .bind(status, quote_amount || null, notes || null, id)
    .run()
  return c.json({ success: true })
})

// Artisan: Dashboard data
app.get('/api/artisan/:id/dashboard', async (c) => {
  const artisanId = c.req.param('id')
  const unlocks = await c.env.DB.prepare(
    `SELECT u.id as unlock_id, u.status as unlock_status, u.quote_amount, u.notes, u.credits_spent, u.created_at as unlocked_at,
            l.*
     FROM lead_unlocks u
     JOIN leads l ON u.lead_id = l.id
     WHERE u.artisan_id = ?
     ORDER BY u.created_at DESC`
  )
    .bind(artisanId)
    .all()

  const transactions = await c.env.DB.prepare(
    'SELECT * FROM credit_transactions WHERE artisan_id = ? ORDER BY created_at DESC LIMIT 20'
  )
    .bind(artisanId)
    .all()

  return c.json({
    unlocks: unlocks.results || [],
    transactions: transactions.results || []
  })
})

// Artisan: Buy Credits Pack
app.post('/api/artisan/:id/credits', async (c) => {
  const artisanId = c.req.param('id')
  const { credits, amount_eur, pack_name } = await c.req.json()

  await c.env.DB.prepare('UPDATE users SET credits = credits + ? WHERE id = ?')
    .bind(credits, artisanId)
    .run()

  await c.env.DB.prepare(
    `INSERT INTO credit_transactions (artisan_id, amount_credits, amount_eur, pack_name, type) VALUES (?, ?, ?, ?, 'purchase')`
  )
    .bind(artisanId, credits, amount_eur, pack_name)
    .run()

  const user = await c.env.DB.prepare(
    'SELECT id, email, name, role, phone, company_name, trade, city, postal_code, credits, verified FROM users WHERE id = ?'
  )
    .bind(artisanId)
    .first()

  return c.json({ success: true, user })
})

// Client: Dashboard data
app.get('/api/client/:id/dashboard', async (c) => {
  const clientId = c.req.param('id')
  const leads = await c.env.DB.prepare(
    `SELECT l.*,
      (SELECT COUNT(*) FROM lead_unlocks u WHERE u.lead_id = l.id) as artisan_count
     FROM leads l
     WHERE l.client_id = ?
     ORDER BY l.created_at DESC`
  )
    .bind(clientId)
    .all()

  return c.json({ leads: leads.results || [] })
})

// Super Admin: Full Dashboard
app.get('/api/admin/dashboard', async (c) => {
  const leads = await c.env.DB.prepare(
    `SELECT l.*, (SELECT COUNT(*) FROM lead_unlocks u WHERE u.lead_id = l.id) as unlock_count
     FROM leads l ORDER BY l.created_at DESC`
  ).all()

  const users = await c.env.DB.prepare(
    'SELECT id, email, name, role, company_name, trade, city, credits, verified, created_at FROM users ORDER BY created_at DESC'
  ).all()

  const revenueRes: any = await c.env.DB.prepare(
    "SELECT COALESCE(SUM(amount_eur), 0) as total_eur FROM credit_transactions WHERE type = 'purchase'"
  ).first()

  const unlocksRes: any = await c.env.DB.prepare('SELECT COUNT(*) as total_unlocks FROM lead_unlocks').first()

  return c.json({
    leads: leads.results || [],
    users: users.results || [],
    stats: {
      total_revenue_eur: revenueRes?.total_eur || 0,
      total_unlocks: unlocksRes?.total_unlocks || 0,
      total_leads: (leads.results || []).length,
      total_artisans: (users.results || []).filter((u: any) => u.role === 'artisan').length
    }
  })
})

// Super Admin: Qualify / Update Lead
app.patch('/api/admin/leads/:id', async (c) => {
  const id = c.req.param('id')
  const { status, lead_price_credits } = await c.req.json()
  await c.env.DB.prepare('UPDATE leads SET status = ?, lead_price_credits = ? WHERE id = ?')
    .bind(status, lead_price_credits || 15, id)
    .run()
  return c.json({ success: true })
})

// Super Admin: Verify Artisan
app.patch('/api/admin/users/:id/verify', async (c) => {
  const id = c.req.param('id')
  const { verified } = await c.req.json()
  await c.env.DB.prepare('UPDATE users SET verified = ? WHERE id = ?').bind(verified ? 1 : 0, id).run()
  return c.json({ success: true })
})

// Main Frontend SPA
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DropBTP — Leads Qualifiés pour Artisans | Qualified Tradesperson Leads</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
  <style>
    .tab-active { border-bottom: 2px solid #2563eb; color: #2563eb; font-weight: 600; }
    .fade-in { animation: fadeIn 0.2s ease-in-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
  </style>
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
  <div id="app" class="flex-1 flex flex-col"></div>
  <script src="/static/app.js"></script>
</body>
</html>`)
})

export default app
