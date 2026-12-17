-- Feature upgrade: messaging, quotes (devis), artisan portfolio/profile self-service,
-- demo/example leads (clearly flagged, never real/unlockable), settings table.

-- Artisan self-service profile fields
ALTER TABLE users ADD COLUMN bio TEXT;
ALTER TABLE users ADD COLUMN avatar_url TEXT;
ALTER TABLE users ADD COLUMN cover_url TEXT;
ALTER TABLE users ADD COLUMN hourly_rate_eur REAL;
ALTER TABLE users ADD COLUMN years_experience INTEGER;

-- Demo/example leads flag: these are CLEARLY LABELED placeholder listings used to
-- showcase activity on the site to attract tradespeople. They are NEVER real clients,
-- NEVER unlockable with credits, and must always display an "EXEMPLE" badge in the UI.
ALTER TABLE leads ADD COLUMN is_demo INTEGER DEFAULT 0;

-- Portfolio media (job-site photos/videos managed by the artisan)
CREATE TABLE IF NOT EXISTS portfolio_media (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  artisan_id INTEGER NOT NULL,
  media_url TEXT NOT NULL,
  media_type TEXT NOT NULL DEFAULT 'image' CHECK(media_type IN ('image', 'video')),
  caption TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (artisan_id) REFERENCES users(id)
);
CREATE INDEX IF NOT EXISTS idx_portfolio_artisan ON portfolio_media(artisan_id);

-- Internal messaging between client and artisan, scoped to a lead
CREATE TABLE IF NOT EXISTS conversations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER NOT NULL,
  client_id INTEGER NOT NULL,
  artisan_id INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(lead_id, artisan_id),
  FOREIGN KEY (lead_id) REFERENCES leads(id),
  FOREIGN KEY (client_id) REFERENCES users(id),
  FOREIGN KEY (artisan_id) REFERENCES users(id)
);
CREATE INDEX IF NOT EXISTS idx_conv_client ON conversations(client_id);
CREATE INDEX IF NOT EXISTS idx_conv_artisan ON conversations(artisan_id);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  conversation_id INTEGER NOT NULL,
  sender_id INTEGER NOT NULL,
  body TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  read_at DATETIME,
  FOREIGN KEY (conversation_id) REFERENCES conversations(id),
  FOREIGN KEY (sender_id) REFERENCES users(id)
);
CREATE INDEX IF NOT EXISTS idx_msg_conv ON messages(conversation_id);

-- Quotes (devis) created by the artisan directly from their dashboard and sent
-- to the client for acceptance/refusal.
CREATE TABLE IF NOT EXISTS quotes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER NOT NULL,
  artisan_id INTEGER NOT NULL,
  client_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  line_items TEXT NOT NULL DEFAULT '[]',
  amount_ht REAL NOT NULL DEFAULT 0,
  tva_rate REAL NOT NULL DEFAULT 10,
  amount_ttc REAL NOT NULL DEFAULT 0,
  valid_until TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'sent' CHECK(status IN ('draft', 'sent', 'accepted', 'refused', 'expired')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES leads(id),
  FOREIGN KEY (artisan_id) REFERENCES users(id),
  FOREIGN KEY (client_id) REFERENCES users(id)
);
CREATE INDEX IF NOT EXISTS idx_quotes_lead ON quotes(lead_id);
CREATE INDEX IF NOT EXISTS idx_quotes_artisan ON quotes(artisan_id);
CREATE INDEX IF NOT EXISTS idx_quotes_client ON quotes(client_id);

-- Key/value settings store (used for the daily demo-lead "lazy cron" lock)
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT
);

INSERT OR IGNORE INTO settings (key, value) VALUES ('demo_leads_enabled', '1');
INSERT OR IGNORE INTO settings (key, value) VALUES ('demo_daily_target', '12');
INSERT OR IGNORE INTO settings (key, value) VALUES ('demo_last_run_date', '');
