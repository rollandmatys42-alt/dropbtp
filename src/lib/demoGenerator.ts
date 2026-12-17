// Generates clearly-labeled DEMO/EXAMPLE leads to showcase marketplace activity.
// These are NEVER real clients and are NEVER unlockable with credits (enforced in
// the /api/leads/:id/unlock route by checking is_demo = 1). Every demo lead uses an
// @exemple-demo.invalid email and a contact name prefixed so it cannot be confused
// with a real client, on top of the is_demo=1 DB flag and the "EXEMPLE" UI badge.

type DemoLeadTemplate = {
  trade: string
  title_fr: string
  title_en: string
  description_fr: string
  description_en: string
  budget_range: string
}

const TEMPLATES: DemoLeadTemplate[] = [
  {
    trade: 'plumbing',
    title_fr: 'Remplacement chauffe-eau et robinetterie cuisine',
    title_en: 'Water heater replacement and kitchen tap renewal',
    description_fr: "Chauffe-eau de 15 ans à remplacer, plus changement du mitigeur de l'évier de cuisine qui fuit.",
    description_en: 'A 15-year-old water heater needs replacing, plus a leaking kitchen sink mixer tap to change.',
    budget_range: '800€ - 1 800€'
  },
  {
    trade: 'electrical',
    title_fr: 'Installation de prises et éclairage extérieur jardin',
    title_en: 'Outdoor garden lighting and socket installation',
    description_fr: 'Pose de 3 prises étanches et 4 spots LED encastrés le long de la terrasse.',
    description_en: 'Installation of 3 weatherproof sockets and 4 recessed LED spotlights along the terrace.',
    budget_range: '1 200€ - 2 500€'
  },
  {
    trade: 'painting',
    title_fr: 'Peinture façade extérieure maison individuelle',
    title_en: 'Exterior facade painting for a detached house',
    description_fr: 'Nettoyage haute pression, traitement anti-mousse et 2 couches de peinture façade sur 120m².',
    description_en: 'Pressure washing, anti-moss treatment and 2 coats of facade paint over 120m².',
    budget_range: '4 000€ - 7 000€'
  },
  {
    trade: 'roofing',
    title_fr: 'Démoussage et vérification étanchéité toiture',
    title_en: 'Roof moss removal and waterproofing inspection',
    description_fr: 'Toiture en tuiles avec traces de mousse, souhait de démoussage + traitement hydrofuge.',
    description_en: 'Tiled roof with visible moss, looking for moss removal plus a waterproof treatment.',
    budget_range: '1 500€ - 3 000€'
  },
  {
    trade: 'carpentry',
    title_fr: 'Pose de placards sur mesure dans chambre',
    title_en: 'Custom built-in wardrobe installation in bedroom',
    description_fr: 'Conception et pose de placards du sol au plafond, largeur 3m, avec portes coulissantes.',
    description_en: 'Design and installation of floor-to-ceiling wardrobes, 3m wide, with sliding doors.',
    budget_range: '2 500€ - 5 000€'
  },
  {
    trade: 'masonry',
    title_fr: "Construction d'un muret de clôture en parpaing",
    title_en: 'Construction of a cinder block boundary wall',
    description_fr: 'Muret de 15m de long sur 1m de haut avec fondations et enduit taloché.',
    description_en: '15m long, 1m high boundary wall with foundations and a smooth rendered finish.',
    budget_range: '3 000€ - 6 000€'
  }
]

const CITIES: { city: string; postal_code: string }[] = [
  { city: 'Lyon', postal_code: '69003' },
  { city: 'Paris', postal_code: '75015' },
  { city: 'Marseille', postal_code: '13008' },
  { city: 'Toulouse', postal_code: '31000' },
  { city: 'Nice', postal_code: '06000' },
  { city: 'Nantes', postal_code: '44000' },
  { city: 'Strasbourg', postal_code: '67000' },
  { city: 'Bordeaux', postal_code: '33000' },
  { city: 'Lille', postal_code: '59000' },
  { city: 'Rennes', postal_code: '35000' },
  { city: 'Montpellier', postal_code: '34000' },
  { city: 'Grenoble', postal_code: '38000' }
]

const URGENCIES = ['urgent', '1_month', '3_months', 'flexible']
const FIRST_NAMES = ['Alex', 'Camille', 'Julien', 'Léa', 'Nicolas', 'Sarah', 'Hugo', 'Manon']
const LAST_NAMES = ['D.', 'M.', 'B.', 'R.', 'L.', 'T.']

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function generateDemoLeads(count: number) {
  const leads = []
  for (let i = 0; i < count; i++) {
    const tpl = pick(TEMPLATES)
    const loc = pick(CITIES)
    const name = `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`
    leads.push({
      title_fr: `[EXEMPLE] ${tpl.title_fr}`,
      title_en: `[EXAMPLE] ${tpl.title_en}`,
      description_fr: `${tpl.description_fr} (Annonce exemple à but illustratif — non réelle.)`,
      description_en: `${tpl.description_en} (Example listing for illustration purposes — not a real request.)`,
      trade: tpl.trade,
      city: loc.city,
      postal_code: loc.postal_code,
      budget_range: tpl.budget_range,
      urgency: pick(URGENCIES),
      contact_name: `${name} (exemple)`,
      contact_phone: '+33 6 00 00 00 00',
      contact_email: `exemple.${Date.now()}.${i}@exemple-demo.invalid`
    })
  }
  return leads
}

function LAST_NAME_SAFE() {
  return LAST_NAMES
}
