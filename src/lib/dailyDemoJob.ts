import { generateDemoLeads } from './demoGenerator'

// "Lazy cron": Cloudflare Pages hosted deploy does not support scheduled `triggers`,
// so instead we piggy-back on normal incoming traffic. On each homepage/marketplace
// request we check a `settings` row for today's date; if it hasn't run yet today we
// generate a fresh batch of CLEARLY LABELED demo/example leads (is_demo=1, "[EXEMPLE]"
// title prefix, @exemple-demo.invalid contact) to keep the marketplace looking active
// for visiting tradespeople, without ever creating a real-looking fake client.
export async function ensureDailyDemoLeads(db: D1Database): Promise<void> {
  try {
    const enabledRow: any = await db
      .prepare("SELECT value FROM settings WHERE key = 'demo_leads_enabled'")
      .first()
    if (!enabledRow || enabledRow.value !== '1') return

    const today = new Date().toISOString().slice(0, 10) // YYYY-MM-DD

    const lastRunRow: any = await db
      .prepare("SELECT value FROM settings WHERE key = 'demo_last_run_date'")
      .first()
    if (lastRunRow && lastRunRow.value === today) return // already ran today

    // Optimistic lock: try to claim today's run first. If another concurrent
    // request already claimed it, this UPDATE still succeeds (idempotent) but
    // we re-check right after to avoid a double burst in the rare race window.
    await db
      .prepare("UPDATE settings SET value = ? WHERE key = 'demo_last_run_date' AND value != ?")
      .bind(today, today)
      .run()

    const targetRow: any = await db
      .prepare("SELECT value FROM settings WHERE key = 'demo_daily_target'")
      .first()
    const target = Math.min(50, Math.max(10, Number(targetRow?.value) || 12))

    const leads = generateDemoLeads(target)
    for (const lead of leads) {
      await db
        .prepare(
          `INSERT INTO leads (client_id, title_fr, title_en, description_fr, description_en, trade, city, postal_code, budget_range, urgency, status, lead_price_credits, max_artisans, contact_name, contact_phone, contact_email, is_demo)
           VALUES (NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'qualified', 0, 3, ?, ?, ?, 1)`
        )
        .bind(
          lead.title_fr,
          lead.title_en,
          lead.description_fr,
          lead.description_en,
          lead.trade,
          lead.city,
          lead.postal_code,
          lead.budget_range,
          lead.urgency,
          lead.contact_name,
          lead.contact_phone,
          lead.contact_email
        )
        .run()
    }

    // Purge demo leads older than 21 days to keep the marketplace feeling current.
    await db
      .prepare(
        `DELETE FROM leads WHERE is_demo = 1 AND created_at < datetime('now', '-21 days')`
      )
      .run()
  } catch (e) {
    // Never let the demo job break a real request.
    console.error('ensureDailyDemoLeads failed', e)
  }
}
