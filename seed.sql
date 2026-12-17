-- Seed Users (Password for all demo accounts: demo1234)
INSERT OR IGNORE INTO users (id, email, password_hash, name, role, phone, company_name, trade, city, postal_code, credits, verified) VALUES
  (1, 'admin@dropbtp.com', 'demo1234', 'Super Admin DropBTP', 'admin', '+33 1 80 00 00 00', 'DropBTP HQ', 'all', 'Paris', '75001', 9999, 1),
  (2, 'artisan@dropbtp.com', 'demo1234', 'Marc Lefevre', 'artisan', '+33 6 12 34 56 78', 'Lefevre Rénovation & Plomberie', 'plumbing', 'Lyon', '69002', 65, 1),
  (3, 'elec@dropbtp.com', 'demo1234', 'Sophie Martin', 'artisan', '+33 6 98 76 54 32', 'Martin Élec Pro', 'electrical', 'Paris', '75011', 40, 1),
  (4, 'client@dropbtp.com', 'demo1234', 'Jean Dupont', 'client', '+33 6 45 23 11 90', NULL, NULL, 'Lyon', '69003', 0, 1);

-- Seed Qualified & Pending Leads
INSERT OR IGNORE INTO leads (id, client_id, title_fr, title_en, description_fr, description_en, trade, city, postal_code, budget_range, urgency, status, lead_price_credits, max_artisans, contact_name, contact_phone, contact_email) VALUES
  (1, 4, 'Rénovation complète salle de bain 8m²', 'Complete 8m² bathroom renovation', 'Remplacement baignoire par douche à l''italienne, pose carrelage grand format, plomberie complète et meuble double vasque.', 'Replace bathtub with walk-in shower, large format tiling, full plumbing and double vanity unit.', 'plumbing', 'Lyon', '69003', '5 000€ - 10 000€', 'urgent', 'qualified', 18, 3, 'Jean Dupont', '+33 6 45 23 11 90', 'client@dropbtp.com'),
  (2, 4, 'Mise aux normes tableau électrique T4', 'Electrical panel upgrade 3-bed apartment', 'Remplacement ancien tableau à fusibles par tableau Legrand 3 rangées avec différentiels et ajout de 4 prises.', 'Replace old fuse box with modern 3-row breaker panel with RCDs and add 4 wall outlets.', 'electrical', 'Paris', '75011', '2 000€ - 4 000€', '1_month', 'qualified', 15, 3, 'Claire Bernard', '+33 6 77 88 99 00', 'claire.b@example.com'),
  (3, 4, 'Peinture intérieure appartement 75m²', 'Interior painting 75m² apartment', 'Lessivage, rebouchage fissures et 2 couches peinture mate blanche sur murs et plafonds.', 'Wall washing, crack filling and 2 coats of matte white paint on walls and ceilings.', 'painting', 'Bordeaux', '33000', '2 500€ - 4 500€', '1_month', 'qualified', 12, 3, 'Lucas Moreau', '+33 6 55 44 33 22', 'lucas.m@example.com'),
  (4, 4, 'Réfection toiture tuiles + isolation combles', 'Tile roof repair + attic insulation', 'Vérification charpente, remplacement de 40 tuiles cassées et soufflage laine de roche 300mm sur 90m².', 'Roof frame check, replace 40 broken tiles and blow 300mm rockwool insulation over 90m².', 'roofing', 'Toulouse', '31000', '8 000€ - 15 000€', '3_months', 'qualified', 22, 3, 'Emma Petit', '+33 6 11 22 33 44', 'emma.p@example.com'),
  (5, 4, 'Pose parquet chêne massif salon 35m²', 'Solid oak flooring installation 35m²', 'Dépose ancien lino, ragréage et pose collée parquet chêne massif avec plinthes assorties.', 'Remove old vinyl, floor leveling and glued installation of solid oak parquet with matching skirting.', 'carpentry', 'Nantes', '44000', '3 000€ - 5 500€', 'flexible', 'pending_review', 14, 3, 'Thomas Roux', '+33 6 22 33 44 55', 'thomas.r@example.com');

-- Seed Lead Unlocks
INSERT OR IGNORE INTO lead_unlocks (id, lead_id, artisan_id, credits_spent, status, quote_amount, notes) VALUES
  (1, 1, 2, 18, 'quoted', 7800, 'Devis envoyé suite à visite technique');

-- Seed Credit Transactions
INSERT OR IGNORE INTO credit_transactions (id, artisan_id, amount_credits, amount_eur, pack_name, type) VALUES
  (1, 2, 83, 99.00, 'Pack Pro 80 Crédits', 'purchase'),
  (2, 2, -18, 0, 'Déblocage Lead #1', 'spend'),
  (3, 3, 40, 59.00, 'Pack Starter 40 Crédits', 'purchase');
