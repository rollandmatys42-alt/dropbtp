import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import { hashPassword, verifyPassword } from './lib/crypto'
import { ensureDailyDemoLeads } from './lib/dailyDemoJob'

type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('/api/*', cors())
app.use('/static/*', serveStatic({ root: './public' }))

const SAFE_USER_FIELDS =
  'id, email, name, role, phone, company_name, trade, city, postal_code, credits, verified, bio, avatar_url, cover_url, hourly_rate_eur, years_experience'

// Keep the marketplace looking active for visiting tradespeople without ever
// faking a real client: generate today's batch of clearly labeled demo leads
// (if not already done) on normal homepage/marketplace traffic.
app.use('*', async (c, next) => {
  await next()
  if (c.req.method === 'GET' && (c.req.path === '/' || c.req.path === '/api/leads')) {
    c.executionCtx.waitUntil(ensureDailyDemoLeads(c.env.DB))
  }
})

// Health check
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', service: 'DropBTP SaaS' })
})

// ============================================================
// AUTH
// ============================================================

app.post('/api/auth/login', async (c) => {
  const { email, password } = await c.req.json()
  if (!email || !password) return c.json({ error: 'Missing credentials' }, 400)

  const row: any = await c.env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first()
  if (!row) return c.json({ error: 'Invalid credentials' }, 401)

  const ok = await verifyPassword(password, row.password_hash)
  if (!ok) return c.json({ error: 'Invalid credentials' }, 401)

  const { password_hash, ...user } = row
  return c.json({ user })
})

app.post('/api/auth/register', async (c) => {
  const body = await c.req.json()
  const { email, password, name, role, phone, company_name, trade, city, postal_code } = body

  if (!email || !password || !name || !['artisan', 'client'].includes(role)) {
    return c.json({ error: 'Missing required fields' }, 400)
  }
  if (password.length < 6) {
    return c.json({ error: 'Password must be at least 6 characters' }, 400)
  }

  const existing = await c.env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email).first()
  if (existing) {
    return c.json({ error: 'Email already exists' }, 409)
  }

  const passwordHash = await hashPassword(password)
  const initialCredits = role === 'artisan' ? 20 : 0
  const result = await c.env.DB.prepare(
    `INSERT INTO users (email, password_hash, name, role, phone, company_name, trade, city, postal_code, credits, verified)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      email,
      passwordHash,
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

  const user = await c.env.DB.prepare(`SELECT ${SAFE_USER_FIELDS} FROM users WHERE id = ?`)
    .bind(result.meta.last_row_id)
    .first()

  return c.json({ user }, 201)
})

app.get('/api/users/:id', async (c) => {
  const id = c.req.param('id')
  const user = await c.env.DB.prepare(`SELECT ${SAFE_USER_FIELDS} FROM users WHERE id = ?`).bind(id).first()
  if (!user) return c.json({ error: 'Not found' }, 404)
  return c.json({ user })
})

// Artisan: self-service profile update (bio, pricing, logo/cover)
app.patch('/api/users/:id/profile', async (c) => {
  const id = c.req.param('id')
  const body = await c.req.json()
  const { bio, avatar_url, cover_url, hourly_rate_eur, years_experience, phone, company_name, city, postal_code } = body

  await c.env.DB.prepare(
    `UPDATE users SET
      bio = COALESCE(?, bio),
      avatar_url = COALESCE(?, avatar_url),
      cover_url = COALESCE(?, cover_url),
      hourly_rate_eur = COALESCE(?, hourly_rate_eur),
      years_experience = COALESCE(?, years_experience),
      phone = COALESCE(?, phone),
      company_name = COALESCE(?, company_name),
      city = COALESCE(?, city),
      postal_code = COALESCE(?, postal_code)
     WHERE id = ?`
  )
    .bind(
      bio ?? null,
      avatar_url ?? null,
      cover_url ?? null,
      hourly_rate_eur ?? null,
      years_experience ?? null,
      phone ?? null,
      company_name ?? null,
      city ?? null,
      postal_code ?? null,
      id
    )
    .run()

  const user = await c.env.DB.prepare(`SELECT ${SAFE_USER_FIELDS} FROM users WHERE id = ?`).bind(id).first()
  return c.json({ user })
})

// Public artisan profile page (used for the pro's shareable portfolio page)
app.get('/api/artisans/:id/public', async (c) => {
  const id = c.req.param('id')
  const artisan: any = await c.env.DB.prepare(
    `SELECT id, name, company_name, trade, city, postal_code, bio, avatar_url, cover_url, hourly_rate_eur, years_experience, verified
     FROM users WHERE id = ? AND role = 'artisan'`
  )
    .bind(id)
    .first()
  if (!artisan) return c.json({ error: 'Not found' }, 404)

  const media = await c.env.DB.prepare(
    'SELECT id, media_url, media_type, caption FROM portfolio_media WHERE artisan_id = ? ORDER BY created_at DESC'
  )
    .bind(id)
    .all()

  return c.json({ artisan, portfolio: media.results || [] })
})

// ============================================================
// PORTFOLIO (job-site photos/videos self-service)
// ============================================================

app.get('/api/artisan/:id/portfolio', async (c) => {
  const id = c.req.param('id')
  const media = await c.env.DB.prepare(
    'SELECT id, media_url, media_type, caption, created_at FROM portfolio_media WHERE artisan_id = ? ORDER BY created_at DESC'
  )
    .bind(id)
    .all()
  return c.json({ portfolio: media.results || [] })
})

app.post('/api/artisan/:id/portfolio', async (c) => {
  const id = c.req.param('id')
  const { media_url, media_type, caption } = await c.req.json()
  if (!media_url) return c.json({ error: 'media_url required' }, 400)

  const result = await c.env.DB.prepare(
    'INSERT INTO portfolio_media (artisan_id, media_url, media_type, caption) VALUES (?, ?, ?, ?)'
  )
    .bind(id, media_url, media_type === 'video' ? 'video' : 'image', caption || null)
    .run()

  return c.json({ id: result.meta.last_row_id }, 201)
})

app.delete('/api/artisan/portfolio/:mediaId', async (c) => {
  const mediaId = c.req.param('mediaId')
  await c.env.DB.prepare('DELETE FROM portfolio_media WHERE id = ?').bind(mediaId).run()
  return c.json({ success: true })
})

// ============================================================
// LEADS (marketplace)
// ============================================================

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
  query += ' ORDER BY l.created_at DESC LIMIT 100'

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
    // Demo/example leads NEVER reveal fabricated "real-looking" unlocked contact
    // details as if they were a genuine client — they stay clearly marked instead.
    if (lead.is_demo) {
      return {
        ...lead,
        is_unlocked: false,
        is_demo: true,
        contact_name: '[EXEMPLE] Non disponible',
        contact_phone: '[EXEMPLE]',
        contact_email: '[EXEMPLE]'
      }
    }
    return {
      ...lead,
      is_unlocked: isUnlocked,
      is_demo: false,
      contact_name: isUnlocked ? lead.contact_name : '*** (Débloquer / Unlock)',
      contact_phone: isUnlocked ? lead.contact_phone : '+33 6 ** ** ** **',
      contact_email: isUnlocked ? lead.contact_email : '***@***.com'
    }
  })

  return c.json({ leads: sanitized })
})

app.get('/api/leads/:id', async (c) => {
  const id = c.req.param('id')
  const artisanId = c.req.query('artisan_id')
  const lead: any = await c.env.DB.prepare('SELECT * FROM leads WHERE id = ?').bind(id).first()
  if (!lead) return c.json({ error: 'Not found' }, 404)

  let isUnlocked = false
  if (artisanId) {
    const u = await c.env.DB.prepare('SELECT id FROM lead_unlocks WHERE lead_id = ? AND artisan_id = ?')
      .bind(id, artisanId)
      .first()
    isUnlocked = !!u
  }

  if (lead.is_demo) {
    return c.json({
      lead: { ...lead, is_unlocked: false, contact_name: '[EXEMPLE]', contact_phone: '[EXEMPLE]', contact_email: '[EXEMPLE]' }
    })
  }

  if (!isUnlocked) {
    lead.contact_name = '*** (Débloquer / Unlock)'
    lead.contact_phone = '+33 6 ** ** ** **'
    lead.contact_email = '***@***.com'
  }
  return c.json({ lead: { ...lead, is_unlocked: isUnlocked } })
})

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
    `INSERT INTO leads (client_id, title_fr, title_en, description_fr, description_en, trade, city, postal_code, budget_range, urgency, status, lead_price_credits, contact_name, contact_phone, contact_email, is_demo)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending_review', 15, ?, ?, ?, 0)`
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

// ============================================================
// LEAD UNLOCK (credits)
// ============================================================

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

  // Demo/example leads can NEVER be unlocked with real credits — they are not
  // real clients. This is enforced server-side, not just hidden in the UI.
  if (lead.is_demo) {
    return c.json({ error: 'Ceci est une annonce EXEMPLE et ne peut pas être débloquée.' }, 403)
  }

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

  // Auto-create the messaging conversation so the artisan can contact the client immediately.
  if (lead.client_id) {
    await c.env.DB.prepare(
      'INSERT OR IGNORE INTO conversations (lead_id, client_id, artisan_id) VALUES (?, ?, ?)'
    )
      .bind(leadId, lead.client_id, artisan_id)
      .run()
  }

  const updatedUser = await c.env.DB.prepare(`SELECT ${SAFE_USER_FIELDS} FROM users WHERE id = ?`)
    .bind(artisan_id)
    .first()

  return c.json({ success: true, lead, user: updatedUser })
})

app.patch('/api/unlocks/:id', async (c) => {
  const id = c.req.param('id')
  const { status, quote_amount, notes } = await c.req.json()
  await c.env.DB.prepare('UPDATE lead_unlocks SET status = ?, quote_amount = ?, notes = ? WHERE id = ?')
    .bind(status, quote_amount || null, notes || null, id)
    .run()
  return c.json({ success: true })
})

// ============================================================
// MESSAGING (client <-> artisan, scoped per unlocked lead)
// ============================================================

app.get('/api/conversations', async (c) => {
  const userId = Number(c.req.query('user_id'))
  const role = c.req.query('role')
  if (!userId || !role) return c.json({ error: 'user_id and role required' }, 400)

  const column = role === 'artisan' ? 'artisan_id' : 'client_id'
  const { results } = await c.env.DB.prepare(
    `SELECT conv.id, conv.lead_id, conv.client_id, conv.artisan_id, conv.created_at,
            l.title_fr, l.title_en,
            cu.name as client_name, au.name as artisan_name, au.company_name as artisan_company,
            (SELECT body FROM messages m WHERE m.conversation_id = conv.id ORDER BY m.created_at DESC LIMIT 1) as last_message,
            (SELECT COUNT(*) FROM messages m WHERE m.conversation_id = conv.id AND m.sender_id != ? AND m.read_at IS NULL) as unread_count
     FROM conversations conv
     JOIN leads l ON conv.lead_id = l.id
     JOIN users cu ON conv.client_id = cu.id
     JOIN users au ON conv.artisan_id = au.id
     WHERE conv.${column} = ?
     ORDER BY conv.created_at DESC`
  )
    .bind(userId, userId)
    .all()

  return c.json({ conversations: results || [] })
})

app.get('/api/conversations/:id/messages', async (c) => {
  const id = c.req.param('id')
  const { results } = await c.env.DB.prepare(
    `SELECT m.*, u.name as sender_name, u.role as sender_role
     FROM messages m JOIN users u ON m.sender_id = u.id
     WHERE m.conversation_id = ? ORDER BY m.created_at ASC`
  )
    .bind(id)
    .all()
  return c.json({ messages: results || [] })
})

app.post('/api/conversations/:id/messages', async (c) => {
  const id = c.req.param('id')
  const { sender_id, body } = await c.req.json()
  if (!sender_id || !body || !body.trim()) return c.json({ error: 'Missing fields' }, 400)

  const result = await c.env.DB.prepare(
    'INSERT INTO messages (conversation_id, sender_id, body) VALUES (?, ?, ?)'
  )
    .bind(id, sender_id, body.trim())
    .run()

  return c.json({ id: result.meta.last_row_id }, 201)
})

app.post('/api/conversations/:id/read', async (c) => {
  const id = c.req.param('id')
  const { user_id } = await c.req.json()
  await c.env.DB.prepare(
    `UPDATE messages SET read_at = CURRENT_TIMESTAMP WHERE conversation_id = ? AND sender_id != ? AND read_at IS NULL`
  )
    .bind(id, user_id)
    .run()
  return c.json({ success: true })
})

// ============================================================
// QUOTES (devis) — created by artisan, sent to client for accept/refuse
// ============================================================

app.post('/api/quotes', async (c) => {
  const body = await c.req.json()
  const { lead_id, artisan_id, client_id, title, line_items, tva_rate, valid_until, notes } = body

  if (!lead_id || !artisan_id || !client_id || !title || !Array.isArray(line_items) || line_items.length === 0) {
    return c.json({ error: 'Missing required fields' }, 400)
  }

  const amountHt = line_items.reduce(
    (sum: number, item: any) => sum + Number(item.quantity || 1) * Number(item.unit_price || 0),
    0
  )
  const rate = Number(tva_rate) || 10
  const amountTtc = Math.round(amountHt * (1 + rate / 100) * 100) / 100

  const result = await c.env.DB.prepare(
    `INSERT INTO quotes (lead_id, artisan_id, client_id, title, line_items, amount_ht, tva_rate, amount_ttc, valid_until, notes, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'sent')`
  )
    .bind(
      lead_id,
      artisan_id,
      client_id,
      title,
      JSON.stringify(line_items),
      amountHt,
      rate,
      amountTtc,
      valid_until || null,
      notes || null
    )
    .run()

  return c.json({ id: result.meta.last_row_id, amount_ht: amountHt, amount_ttc: amountTtc }, 201)
})

app.get('/api/quotes', async (c) => {
  const artisanId = c.req.query('artisan_id')
  const clientId = c.req.query('client_id')

  let query = `SELECT q.*, l.title_fr, l.title_en, au.name as artisan_name, au.company_name, cu.name as client_name
               FROM quotes q
               JOIN leads l ON q.lead_id = l.id
               JOIN users au ON q.artisan_id = au.id
               JOIN users cu ON q.client_id = cu.id
               WHERE 1=1`
  const params: any[] = []
  if (artisanId) {
    query += ' AND q.artisan_id = ?'
    params.push(artisanId)
  }
  if (clientId) {
    query += ' AND q.client_id = ?'
    params.push(clientId)
  }
  query += ' ORDER BY q.created_at DESC'

  const { results } = await c.env.DB.prepare(query).bind(...params).all()
  return c.json({ quotes: results || [] })
})

app.patch('/api/quotes/:id', async (c) => {
  const id = c.req.param('id')
  const { status } = await c.req.json()
  if (!['accepted', 'refused'].includes(status)) {
    return c.json({ error: 'Invalid status' }, 400)
  }
  await c.env.DB.prepare('UPDATE quotes SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
    .bind(status, id)
    .run()
  return c.json({ success: true })
})

// ============================================================
// ARTISAN DASHBOARD
// ============================================================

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

  const quotes = await c.env.DB.prepare(
    `SELECT q.*, l.title_fr, l.title_en, cu.name as client_name
     FROM quotes q JOIN leads l ON q.lead_id = l.id JOIN users cu ON q.client_id = cu.id
     WHERE q.artisan_id = ? ORDER BY q.created_at DESC`
  )
    .bind(artisanId)
    .all()

  return c.json({
    unlocks: unlocks.results || [],
    transactions: transactions.results || [],
    quotes: quotes.results || []
  })
})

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

  const user = await c.env.DB.prepare(`SELECT ${SAFE_USER_FIELDS} FROM users WHERE id = ?`)
    .bind(artisanId)
    .first()

  return c.json({ success: true, user })
})

// ============================================================
// CLIENT DASHBOARD
// ============================================================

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

  const quotes = await c.env.DB.prepare(
    `SELECT q.*, au.name as artisan_name, au.company_name, au.phone as artisan_phone
     FROM quotes q JOIN users au ON q.artisan_id = au.id
     WHERE q.client_id = ? ORDER BY q.created_at DESC`
  )
    .bind(clientId)
    .all()

  return c.json({ leads: leads.results || [], quotes: quotes.results || [] })
})

// ============================================================
// SUPER ADMIN
// ============================================================

app.get('/api/admin/dashboard', async (c) => {
  const leads = await c.env.DB.prepare(
    `SELECT l.*, (SELECT COUNT(*) FROM lead_unlocks u WHERE u.lead_id = l.id) as unlock_count
     FROM leads l ORDER BY l.created_at DESC LIMIT 200`
  ).all()

  const users = await c.env.DB.prepare(
    'SELECT id, email, name, role, company_name, trade, city, credits, verified, created_at FROM users ORDER BY created_at DESC'
  ).all()

  const revenueRes: any = await c.env.DB.prepare(
    "SELECT COALESCE(SUM(amount_eur), 0) as total_eur FROM credit_transactions WHERE type = 'purchase'"
  ).first()

  const unlocksRes: any = await c.env.DB.prepare('SELECT COUNT(*) as total_unlocks FROM lead_unlocks').first()
  const demoRes: any = await c.env.DB.prepare('SELECT COUNT(*) as total_demo FROM leads WHERE is_demo = 1').first()
  const realLeadsRes: any = await c.env.DB.prepare('SELECT COUNT(*) as total_real FROM leads WHERE is_demo = 0').first()

  const demoEnabledRow: any = await c.env.DB.prepare(
    "SELECT value FROM settings WHERE key = 'demo_leads_enabled'"
  ).first()
  const demoTargetRow: any = await c.env.DB.prepare(
    "SELECT value FROM settings WHERE key = 'demo_daily_target'"
  ).first()

  return c.json({
    leads: leads.results || [],
    users: users.results || [],
    stats: {
      total_revenue_eur: revenueRes?.total_eur || 0,
      total_unlocks: unlocksRes?.total_unlocks || 0,
      total_leads: (leads.results || []).length,
      total_real_leads: realLeadsRes?.total_real || 0,
      total_demo_leads: demoRes?.total_demo || 0,
      total_artisans: (users.results || []).filter((u: any) => u.role === 'artisan').length
    },
    settings: {
      demo_leads_enabled: demoEnabledRow?.value === '1',
      demo_daily_target: Number(demoTargetRow?.value) || 12
    }
  })
})

app.patch('/api/admin/leads/:id', async (c) => {
  const id = c.req.param('id')
  const { status, lead_price_credits } = await c.req.json()
  await c.env.DB.prepare('UPDATE leads SET status = ?, lead_price_credits = ? WHERE id = ?')
    .bind(status, lead_price_credits || 15, id)
    .run()
  return c.json({ success: true })
})

app.delete('/api/admin/leads/:id', async (c) => {
  const id = c.req.param('id')
  await c.env.DB.prepare('DELETE FROM leads WHERE id = ?').bind(id).run()
  return c.json({ success: true })
})

app.patch('/api/admin/users/:id/verify', async (c) => {
  const id = c.req.param('id')
  const { verified } = await c.req.json()
  await c.env.DB.prepare('UPDATE users SET verified = ? WHERE id = ?').bind(verified ? 1 : 0, id).run()
  return c.json({ success: true })
})

// Admin control over the demo/example-lead generator (transparency + kill switch)
app.patch('/api/admin/settings/demo', async (c) => {
  const { enabled, daily_target } = await c.req.json()
  if (typeof enabled === 'boolean') {
    await c.env.DB.prepare("UPDATE settings SET value = ? WHERE key = 'demo_leads_enabled'")
      .bind(enabled ? '1' : '0')
      .run()
  }
  if (daily_target) {
    await c.env.DB.prepare("UPDATE settings SET value = ? WHERE key = 'demo_daily_target'")
      .bind(String(Math.min(50, Math.max(10, Number(daily_target)))))
      .run()
  }
  return c.json({ success: true })
})

app.post('/api/admin/settings/demo/purge', async (c) => {
  await c.env.DB.prepare('DELETE FROM leads WHERE is_demo = 1').run()
  return c.json({ success: true })
})

// ============================================================
// FRONTEND SPA
// ============================================================

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DropBTP — Leads Qualifiés pour Artisans | Qualified Tradesperson Leads</title>
  <meta name="description" content="DropBTP : la référence pour trouver des chantiers qualifiés ou le bon artisan. Messagerie intégrée, devis en ligne, portfolio professionnel." />
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
  <style>
    .tab-active { border-bottom: 2px solid #2563eb; color: #2563eb; font-weight: 600; }
    .fade-in { animation: fadeIn 0.2s ease-in-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
    .demo-badge { background: repeating-linear-gradient(45deg, #fef3c7, #fef3c7 6px, #fde68a 6px, #fde68a 12px); }
  </style>
</head>
<body class="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
  <div id="app" class="flex-1 flex flex-col"></div>
  <script src="/static/app.js"></script>
</body>
</html>`)
})

export default app
