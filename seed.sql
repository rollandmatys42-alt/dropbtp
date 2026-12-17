-- Seed Users (Password for ALL demo accounts: demo1234)
-- Passwords are stored as "<saltHex>:<pbkdf2HashHex>" (100,000 iterations, SHA-256),
-- matching src/lib/crypto.ts. Never store or compare plaintext passwords.
INSERT OR IGNORE INTO users (id, email, password_hash, name, role, phone, company_name, trade, city, postal_code, credits, verified, bio, years_experience) VALUES
  (1, 'admin@dropbtp.com', '3ab404e951ccc2d71ceb798b8ac12612:7556930a373d0a2578b55d0fe0a4639217a6514b1d983631da3559acc9fd0588', 'Super Admin DropBTP', 'admin', '+33 1 80 00 00 00', 'DropBTP HQ', 'all', 'Paris', '75001', 9999, 1, NULL, NULL),
  (2, 'artisan@dropbtp.com', 'a1cd19e63bad3c6b585c16e6bda0b8e:68e11362174e08f43eda088ac869202a42669d3786da12c6e30925273f6b256f', 'Marc Lefevre', 'artisan', '+33 6 12 34 56 78', 'Lefevre Rénovation & Plomberie', 'plumbing', 'Lyon', '69002', 65, 1, 'Plombier-chauffagiste depuis 12 ans, spécialiste des salles de bain clé en main. Devis gratuit sous 48h.', 12),
  (3, 'elec@dropbtp.com', '7475d415410d44ead4893c702068f224:0cecf95a6ce6f7d1ea18d9233e9d490f3e1e788fca0e8726a26edd58aab407f5', 'Sophie Martin', 'artisan', '+33 6 98 76 54 32', 'Martin Élec Pro', 'electrical', 'Paris', '75011', 40, 1, 'Électricienne certifiée Consuel, interventions rapides sur Paris et petite couronne.', 8),
  (4, 'client@dropbtp.com', '8d607ac3a2a3816ed1e75d5823edb836:758389252c7d71fc30b91f7023d80657f1d63ac3f1ddc69a6c2e872f4087aec4', 'Jean Dupont', 'client', '+33 6 45 23 11 90', NULL, NULL, 'Lyon', '69003', 0, 1, NULL, NULL);

-- Seed Qualified & Pending Leads (real demo-only sample data for local testing; is_demo=0
-- because these simulate real clients for development purposes, distinct from the
-- auto-generated [EXEMPLE] marketplace-activity leads which always have is_demo=1)
INSERT OR IGNORE INTO leads (id, client_id, title_fr, title_en, description_fr, description_en, trade, city, postal_code, budget_range, urgency, status, lead_price_credits, max_artisans, contact_name, contact_phone, contact_email, is_demo) VALUES
  (1, 4, 'Rénovation complète salle de bain 8m²', 'Complete 8m² bathroom renovation', 'Remplacement baignoire par douche à l''italienne, pose carrelage grand format, plomberie complète et meuble double vasque.', 'Replace bathtub with walk-in shower, large format tiling, full plumbing and double vanity unit.', 'plumbing', 'Lyon', '69003', '5 000€ - 10 000€', 'urgent', 'qualified', 18, 3, 'Jean Dupont', '+33 6 45 23 11 90', 'client@dropbtp.com', 0),
  (2, 4, 'Mise aux normes tableau électrique T4', 'Electrical panel upgrade 3-bed apartment', 'Remplacement ancien tableau à fusibles par tableau Legrand 3 rangées avec différentiels et ajout de 4 prises.', 'Replace old fuse box with modern 3-row breaker panel with RCDs and add 4 wall outlets.', 'electrical', 'Paris', '75011', '2 000€ - 4 000€', '1_month', 'qualified', 15, 3, 'Claire Bernard', '+33 6 77 88 99 00', 'claire.b@example.com', 0),
  (3, 4, 'Peinture intérieure appartement 75m²', 'Interior painting 75m² apartment', 'Lessivage, rebouchage fissures et 2 couches peinture mate blanche sur murs et plafonds.', 'Wall washing, crack filling and 2 coats of matte white paint on walls and ceilings.', 'painting', 'Bordeaux', '33000', '2 500€ - 4 500€', '1_month', 'qualified', 12, 3, 'Lucas Moreau', '+33 6 55 44 33 22', 'lucas.m@example.com', 0),
  (4, 4, 'Réfection toiture tuiles + isolation combles', 'Tile roof repair + attic insulation', 'Vérification charpente, remplacement de 40 tuiles cassées et soufflage laine de roche 300mm sur 90m².', 'Roof frame check, replace 40 broken tiles and blow 300mm rockwool insulation over 90m².', 'roofing', 'Toulouse', '31000', '8 000€ - 15 000€', '3_months', 'qualified', 22, 3, 'Emma Petit', '+33 6 11 22 33 44', 'emma.p@example.com', 0),
  (5, 4, 'Pose parquet chêne massif salon 35m²', 'Solid oak flooring installation 35m²', 'Dépose ancien lino, ragréage et pose collée parquet chêne massif avec plinthes assorties.', 'Remove old vinyl, floor leveling and glued installation of solid oak parquet with matching skirting.', 'carpentry', 'Nantes', '44000', '3 000€ - 5 500€', 'flexible', 'pending_review', 14, 3, 'Thomas Roux', '+33 6 22 33 44 55', 'thomas.r@example.com', 0);

-- Seed Lead Unlocks
INSERT OR IGNORE INTO lead_unlocks (id, lead_id, artisan_id, credits_spent, status, quote_amount, notes) VALUES
  (1, 1, 2, 18, 'quoted', 7800, 'Devis envoyé suite à visite technique');

-- Seed Credit Transactions
INSERT OR IGNORE INTO credit_transactions (id, artisan_id, amount_credits, amount_eur, pack_name, type) VALUES
  (1, 2, 83, 99.00, 'Pack Pro 80 Crédits', 'purchase'),
  (2, 2, -18, 0, 'Déblocage Lead #1', 'spend'),
  (3, 3, 40, 59.00, 'Pack Starter 40 Crédits', 'purchase');

-- Seed a sample conversation + message between the demo client and demo artisan
INSERT OR IGNORE INTO conversations (id, lead_id, client_id, artisan_id) VALUES (1, 1, 4, 2);
INSERT OR IGNORE INTO messages (id, conversation_id, sender_id, body) VALUES
  (1, 1, 2, 'Bonjour, je peux passer voir votre salle de bain jeudi matin, cela vous convient-il ?'),
  (2, 1, 4, 'Bonjour, oui jeudi 9h c''est parfait, merci !');

-- Seed a sample quote
INSERT OR IGNORE INTO quotes (id, lead_id, artisan_id, client_id, title, line_items, amount_ht, tva_rate, amount_ttc, status) VALUES
  (1, 1, 2, 4, 'Devis rénovation salle de bain', '[{"label":"Dépose ancienne baignoire + évacuation","quantity":1,"unit_price":350},{"label":"Fourniture et pose douche à l''italienne","quantity":1,"unit_price":2800},{"label":"Carrelage sol + murs (grand format)","quantity":1,"unit_price":2200},{"label":"Meuble double vasque + robinetterie","quantity":1,"unit_price":1450}]', 6800, 10, 7480, 'sent');
