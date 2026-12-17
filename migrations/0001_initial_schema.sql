-- Users table (Super Admin, Artisans, Clients)
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('admin', 'artisan', 'client')),
  phone TEXT,
  company_name TEXT,
  trade TEXT,
  city TEXT,
  postal_code TEXT,
  credits INTEGER DEFAULT 0,
  verified INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Leads / Announcements table
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_id INTEGER,
  title_fr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_fr TEXT NOT NULL,
  description_en TEXT NOT NULL,
  trade TEXT NOT NULL,
  city TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  budget_range TEXT NOT NULL,
  urgency TEXT DEFAULT '1_month',
  status TEXT DEFAULT 'pending_review' CHECK(status IN ('pending_review', 'qualified', 'closed')),
  lead_price_credits INTEGER DEFAULT 15,
  max_artisans INTEGER DEFAULT 3,
  contact_name TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (client_id) REFERENCES users(id)
);

-- Lead Unlocks (Artisans paying credits to unlock qualified leads)
CREATE TABLE IF NOT EXISTS lead_unlocks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER NOT NULL,
  artisan_id INTEGER NOT NULL,
  credits_spent INTEGER NOT NULL,
  status TEXT DEFAULT 'unlocked' CHECK(status IN ('unlocked', 'quoted', 'won', 'lost')),
  quote_amount INTEGER,
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(lead_id, artisan_id),
  FOREIGN KEY (lead_id) REFERENCES leads(id),
  FOREIGN KEY (artisan_id) REFERENCES users(id)
);

-- Credit Transactions
CREATE TABLE IF NOT EXISTS credit_transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  artisan_id INTEGER NOT NULL,
  amount_credits INTEGER NOT NULL,
  amount_eur REAL DEFAULT 0,
  pack_name TEXT,
  type TEXT NOT NULL CHECK(type IN ('purchase', 'spend', 'bonus')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (artisan_id) REFERENCES users(id)
);

CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_trade ON leads(trade);
CREATE INDEX IF NOT EXISTS idx_unlocks_artisan ON lead_unlocks(artisan_id);
CREATE INDEX IF NOT EXISTS idx_unlocks_lead ON lead_unlocks(lead_id);
