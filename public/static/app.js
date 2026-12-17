const i18n = {
  fr: {
    brand: 'DropBTP',
    tagline: 'Leads Qualifiés pour Artisans',
    nav_marketplace: 'Annonces & Leads',
    nav_client: 'Espace Client',
    nav_artisan: 'Espace Artisan',
    nav_admin: 'Super Admin',
    login: 'Connexion',
    logout: 'Déconnexion',
    quick_demo: 'Accès Démo Rapide :',
    hero_title: 'Trouvez des chantiers qualifiés ou le bon artisan en 2 minutes',
    hero_sub: 'La plateforme B2B/B2C où les particuliers publient leurs projets vérifiés et les artisans ne paient que pour les leads qualifiés qui les intéressent.',
    post_project: 'Publier une annonce travaux',
    browse_leads: 'Voir les leads disponibles',
    filter_all: 'Tous les métiers',
    plumbing: 'Plomberie',
    electrical: 'Électricité',
    painting: 'Peinture',
    roofing: 'Toiture',
    carpentry: 'Menuiserie',
    masonry: 'Maçonnerie',
    unlock_lead: 'Débloquer le lead',
    unlocked: 'Débloqué',
    credits: 'crédits',
    budget: 'Budget',
    urgency: 'Urgence',
    city: 'Ville',
    artisans_interested: 'artisans intéressés',
    buy_credits: 'Acheter des crédits',
    my_unlocked_leads: 'Mes leads débloqués',
    my_requests: 'Mes demandes de travaux',
    pending_review: 'En attente de qualification',
    qualified: 'Qualifié',
    closed: 'Clôturé',
    admin_kpis: 'Statistiques Globales',
    revenue: 'Revenus Crédits',
    total_leads: 'Total Annonces',
    total_unlocks: 'Leads Débloqués',
    total_artisans: 'Artisans',
    qualify_btn: 'Qualifier & Publier',
    close_btn: 'Clôturer',
    verify_btn: 'Vérifier Pro',
    verified: 'Vérifié',
    submit_lead: 'Publier mon annonce gratuitement',
    lead_submitted: 'Annonce publiée ! Elle est en attente de qualification par notre équipe.',
    insufficient_credits: 'Crédits insuffisants. Rechargez votre compte artisan.',
    login_as_artisan: 'Connectez-vous en tant qu\'artisan pour débloquer ce lead.'
  },
  en: {
    brand: 'DropBTP',
    tagline: 'Qualified Leads for Tradespeople',
    nav_marketplace: 'Marketplace & Leads',
    nav_client: 'Client Dashboard',
    nav_artisan: 'Artisan Dashboard',
    nav_admin: 'Super Admin',
    login: 'Sign In',
    logout: 'Sign Out',
    quick_demo: 'Quick Demo Access:',
    hero_title: 'Get qualified construction leads or hire vetted tradespeople',
    hero_sub: 'The B2B/B2C marketplace where homeowners post verified projects and tradespeople pay only for the qualified leads they want to unlock.',
    post_project: 'Post a Project',
    browse_leads: 'Browse Available Leads',
    filter_all: 'All Trades',
    plumbing: 'Plumbing',
    electrical: 'Electrical',
    painting: 'Painting',
    roofing: 'Roofing',
    carpentry: 'Carpentry',
    masonry: 'Masonry',
    unlock_lead: 'Unlock Lead',
    unlocked: 'Unlocked',
    credits: 'credits',
    budget: 'Budget',
    urgency: 'Urgency',
    city: 'City',
    artisans_interested: 'artisans unlocked',
    buy_credits: 'Buy Credits',
    my_unlocked_leads: 'My Unlocked Leads',
    my_requests: 'My Project Requests',
    pending_review: 'Pending Review',
    qualified: 'Qualified',
    closed: 'Closed',
    admin_kpis: 'Global Analytics',
    revenue: 'Credit Revenue',
    total_leads: 'Total Projects',
    total_unlocks: 'Unlocked Leads',
    total_artisans: 'Tradespeople',
    qualify_btn: 'Qualify & Publish',
    close_btn: 'Close',
    verify_btn: 'Verify Pro',
    verified: 'Verified',
    submit_lead: 'Post my project for free',
    lead_submitted: 'Project posted! It is pending qualification by our team.',
    insufficient_credits: 'Insufficient credits. Please top up your artisan account.',
    login_as_artisan: 'Please sign in as an artisan to unlock this lead.'
  }
};

const state = {
  lang: localStorage.getItem('dropbtp_lang') || 'fr',
  tab: 'marketplace',
  user: JSON.parse(localStorage.getItem('dropbtp_user') || 'null'),
  leads: [],
  filterTrade: 'all',
  artisanData: { unlocks: [], transactions: [] },
  clientData: { leads: [] },
  adminData: { leads: [], users: [], stats: {} },
  showPostModal: false,
  showAuthModal: false,
  toast: null
};

function t(key) {
  return (i18n[state.lang] && i18n[state.lang][key]) || key;
}

function showToast(msg, type = 'success') {
  state.toast = { msg, type };
  render();
  setTimeout(() => {
    state.toast = null;
    render();
  }, 3500);
}

function setLang(lang) {
  state.lang = lang;
  localStorage.setItem('dropbtp_lang', lang);
  render();
}

function setUser(user) {
  state.user = user;
  if (user) {
    localStorage.setItem('dropbtp_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('dropbtp_user');
  }
}

async function quickLogin(email) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: 'demo1234' })
  });
  const data = await res.json();
  if (data.user) {
    setUser(data.user);
    if (data.user.role === 'admin') state.tab = 'admin';
    else if (data.user.role === 'artisan') state.tab = 'artisan';
    else state.tab = 'client';
    await loadCurrentTabData();
    showToast(`${data.user.name} (${data.user.role})`);
  }
}

async function loadLeads() {
  const artisanParam = state.user && state.user.role === 'artisan' ? `&artisan_id=${state.user.id}` : '';
  const res = await fetch(`/api/leads?trade=${state.filterTrade}${artisanParam}`);
  const data = await res.json();
  state.leads = data.leads || [];
}

async function loadArtisanData() {
  if (!state.user || state.user.role !== 'artisan') return;
  const [dashRes, userRes] = await Promise.all([
    fetch(`/api/artisan/${state.user.id}/dashboard`),
    fetch(`/api/users/${state.user.id}`)
  ]);
  state.artisanData = await dashRes.json();
  const uData = await userRes.json();
  if (uData.user) setUser(uData.user);
}

async function loadClientData() {
  if (!state.user) return;
  const res = await fetch(`/api/client/${state.user.id}/dashboard`);
  state.clientData = await res.json();
}

async function loadAdminData() {
  if (!state.user || state.user.role !== 'admin') return;
  const res = await fetch('/api/admin/dashboard');
  state.adminData = await res.json();
}

async function loadCurrentTabData() {
  await loadLeads();
  if (state.tab === 'artisan') await loadArtisanData();
  if (state.tab === 'client') await loadClientData();
  if (state.tab === 'admin') await loadAdminData();
  render();
}

async function unlockLead(leadId) {
  if (!state.user || state.user.role !== 'artisan') {
    showToast(t('login_as_artisan'), 'error');
    return;
  }
  const res = await fetch(`/api/leads/${leadId}/unlock`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ artisan_id: state.user.id })
  });
  const data = await res.json();
  if (!res.ok) {
    showToast(res.status === 402 ? t('insufficient_credits') : (data.error || 'Error'), 'error');
    return;
  }
  setUser(data.user);
  showToast(t('unlocked') + ' !');
  await loadCurrentTabData();
}

async function buyCredits(credits, amount_eur, pack_name) {
  if (!state.user || state.user.role !== 'artisan') return;
  const res = await fetch(`/api/artisan/${state.user.id}/credits`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ credits, amount_eur, pack_name })
  });
  const data = await res.json();
  if (data.user) {
    setUser(data.user);
    showToast(`+${credits} ${t('credits')}`);
    await loadArtisanData();
    render();
  }
}

async function updateUnlockStatus(unlockId, status) {
  const quoteInput = document.getElementById(`quote-${unlockId}`);
  const quote_amount = quoteInput ? Number(quoteInput.value) : null;
  await fetch(`/api/unlocks/${unlockId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, quote_amount })
  });
  showToast('Statut mis à jour');
  await loadArtisanData();
  render();
}

async function adminQualifyLead(leadId, status) {
  const priceInput = document.getElementById(`price-${leadId}`);
  const lead_price_credits = priceInput ? Number(priceInput.value) : 15;
  await fetch(`/api/admin/leads/${leadId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, lead_price_credits })
  });
  showToast(`Lead #${leadId} -> ${status}`);
  await loadAdminData();
  await loadLeads();
  render();
}

async function adminVerifyUser(userId, verified) {
  await fetch(`/api/admin/users/${userId}/verify`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ verified })
  });
  showToast('Artisan updated');
  await loadAdminData();
  render();
}

async function submitNewLead(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const payload = {
    client_id: state.user ? state.user.id : 4,
    title_fr: fd.get('title'),
    title_en: fd.get('title'),
    description_fr: fd.get('description'),
    description_en: fd.get('description'),
    trade: fd.get('trade'),
    city: fd.get('city'),
    postal_code: fd.get('postal_code'),
    budget_range: fd.get('budget_range'),
    urgency: fd.get('urgency'),
    contact_name: fd.get('contact_name'),
    contact_phone: fd.get('contact_phone'),
    contact_email: fd.get('contact_email')
  };
  const res = await fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (res.ok) {
    state.showPostModal = false;
    showToast(t('lead_submitted'));
    await loadCurrentTabData();
  }
}

function renderHeader() {
  return `
  <header class="bg-white border-b border-slate-200 sticky top-0 z-30">
    <div class="bg-slate-900 text-slate-200 text-xs py-1.5 px-4">
      <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="font-semibold text-amber-400"><i class="fas fa-bolt mr-1"></i>${t('quick_demo')}</span>
          <button onclick="quickLogin('admin@dropbtp.com')" class="px-2 py-0.5 rounded bg-purple-600 hover:bg-purple-500 text-white">Super Admin</button>
          <button onclick="quickLogin('artisan@dropbtp.com')" class="px-2 py-0.5 rounded bg-blue-600 hover:bg-blue-500 text-white">Artisan (Marc)</button>
          <button onclick="quickLogin('client@dropbtp.com')" class="px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white">Client (Jean)</button>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="setLang('fr')" class="px-2 py-0.5 rounded ${state.lang === 'fr' ? 'bg-white text-slate-900 font-bold' : 'text-slate-300 hover:text-white'}">🇫🇷 FR</button>
          <button onclick="setLang('en')" class="px-2 py-0.5 rounded ${state.lang === 'en' ? 'bg-white text-slate-900 font-bold' : 'text-slate-300 hover:text-white'}">🇬🇧 EN</button>
        </div>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <div class="flex items-center gap-3 cursor-pointer" onclick="state.tab='marketplace'; loadCurrentTabData()">
        <div class="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xl shadow-sm">
          <i class="fas fa-hammer"></i>
        </div>
        <div>
          <span class="font-extrabold text-xl tracking-tight text-slate-900">${t('brand')}</span>
          <span class="hidden sm:inline-block ml-2 text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">${t('tagline')}</span>
        </div>
      </div>
      <nav class="hidden md:flex items-center gap-6 h-full">
        <button onclick="state.tab='marketplace'; loadCurrentTabData()" class="h-full px-1 text-sm ${state.tab === 'marketplace' ? 'tab-active' : 'text-slate-600 hover:text-slate-900'}">
          <i class="fas fa-bullhorn mr-1.5"></i>${t('nav_marketplace')}
        </button>
        <button onclick="state.tab='client'; loadCurrentTabData()" class="h-full px-1 text-sm ${state.tab === 'client' ? 'tab-active' : 'text-slate-600 hover:text-slate-900'}">
          <i class="fas fa-user mr-1.5"></i>${t('nav_client')}
        </button>
        <button onclick="state.tab='artisan'; loadCurrentTabData()" class="h-full px-1 text-sm ${state.tab === 'artisan' ? 'tab-active' : 'text-slate-600 hover:text-slate-900'}">
          <i class="fas fa-hard-hat mr-1.5"></i>${t('nav_artisan')}
        </button>
        <button onclick="state.tab='admin'; loadCurrentTabData()" class="h-full px-1 text-sm ${state.tab === 'admin' ? 'tab-active' : 'text-slate-600 hover:text-slate-900'}">
          <i class="fas fa-shield-alt mr-1.5"></i>${t('nav_admin')}
        </button>
      </nav>
      <div class="flex items-center gap-3">
        ${state.user ? `
          <div class="text-right hidden sm:block">
            <div class="text-sm font-semibold">${state.user.name}</div>
            <div class="text-xs text-slate-500 uppercase">${state.user.role}${state.user.role === 'artisan' ? ` • <span class="text-blue-600 font-bold">${state.user.credits} ${t('credits')}</span>` : ''}</div>
          </div>
          <button onclick="setUser(null); render()" class="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 hover:bg-slate-100">${t('logout')}</button>
        ` : `
          <button onclick="state.showPostModal=true; render()" class="px-4 py-2 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm">
            <i class="fas fa-plus mr-1.5"></i>${t('post_project')}
          </button>
        `}
      </div>
    </div>
  </header>`;
}

function renderMarketplace() {
  const trades = ['all', 'plumbing', 'electrical', 'painting', 'roofing', 'carpentry', 'masonry'];
  return `
  <section class="bg-gradient-to-br from-blue-700 via-blue-800 to-slate-900 text-white py-12 px-4">
    <div class="max-w-5xl mx-auto text-center">
      <h1 class="text-3xl md:text-4xl font-extrabold mb-4">${t('hero_title')}</h1>
      <p class="text-blue-100 text-base md:text-lg max-w-2xl mx-auto mb-8">${t('hero_sub')}</p>
      <div class="flex flex-wrap justify-center gap-4">
        <button onclick="state.showPostModal=true; render()" class="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold shadow-lg transition">
          <i class="fas fa-plus-circle mr-2"></i>${t('post_project')}
        </button>
        <a href="#leads-list" class="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold backdrop-blur transition">
          <i class="fas fa-search mr-2"></i>${t('browse_leads')}
        </a>
      </div>
    </div>
  </section>

  <section id="leads-list" class="max-w-7xl mx-auto px-4 py-10 w-full">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <h2 class="text-2xl font-bold text-slate-800">${t('browse_leads')} (${state.leads.length})</h2>
      <div class="flex flex-wrap gap-2">
        ${trades.map(tr => `
          <button onclick="state.filterTrade='${tr}'; loadCurrentTabData()" class="px-3 py-1.5 rounded-full text-xs font-semibold border ${state.filterTrade === tr ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}">
            ${tr === 'all' ? t('filter_all') : t(tr)}
          </button>
        `).join('')}
      </div>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      ${state.leads.map(lead => `
        <article class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">${t(lead.trade)}</span>
              <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700">
                <i class="fas fa-coins mr-1"></i>${lead.lead_price_credits} ${t('credits')}
              </span>
            </div>
            <h3 class="font-bold text-lg text-slate-900 mb-2">${state.lang === 'fr' ? lead.title_fr : lead.title_en}</h3>
            <p class="text-sm text-slate-600 mb-4 line-clamp-3">${state.lang === 'fr' ? lead.description_fr : lead.description_en}</p>
            <div class="space-y-1.5 text-xs text-slate-500 mb-4 bg-slate-50 p-3 rounded-xl">
              <div><i class="fas fa-map-marker-alt w-4 text-blue-600"></i> <strong>${t('city')}:</strong> ${lead.city} (${lead.postal_code})</div>
              <div><i class="fas fa-euro-sign w-4 text-emerald-600"></i> <strong>${t('budget')}:</strong> ${lead.budget_range}</div>
              <div><i class="fas fa-users w-4 text-purple-600"></i> ${lead.unlock_count}/${lead.max_artisans} ${t('artisans_interested')}</div>
              ${lead.is_unlocked ? `
                <div class="pt-2 mt-2 border-t border-slate-200 text-emerald-700 font-semibold">
                  <div><i class="fas fa-user w-4"></i> ${lead.contact_name}</div>
                  <div><i class="fas fa-phone w-4"></i> ${lead.contact_phone}</div>
                  <div><i class="fas fa-envelope w-4"></i> ${lead.contact_email}</div>
                </div>
              ` : ''}
            </div>
          </div>
          <div>
            ${lead.is_unlocked ? `
              <button disabled class="w-full py-2.5 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-sm">
                <i class="fas fa-check-circle mr-1.5"></i>${t('unlocked')}
              </button>
            ` : `
              <button onclick="unlockLead(${lead.id})" class="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition">
                <i class="fas fa-unlock-alt mr-1.5"></i>${t('unlock_lead')} (${lead.lead_price_credits} ${t('credits')})
              </button>
            `}
          </div>
        </article>
      `).join('')}
    </div>
  </section>`;
}

function renderArtisanDashboard() {
  if (!state.user || state.user.role !== 'artisan') {
    return `<div class="max-w-xl mx-auto my-16 bg-white p-8 rounded-2xl border text-center">
      <i class="fas fa-hard-hat text-4xl text-blue-600 mb-4"></i>
      <h2 class="text-xl font-bold mb-2">${t('nav_artisan')}</h2>
      <p class="text-slate-600 mb-6">${t('login_as_artisan')}</p>
      <button onclick="quickLogin('artisan@dropbtp.com')" class="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold">Connexion Démo Artisan (Marc)</button>
    </div>`;
  }

  return `
  <div class="max-w-7xl mx-auto px-4 py-8 w-full space-y-8">
    <div class="grid md:grid-cols-4 gap-4">
      <div class="bg-white p-5 rounded-2xl border border-slate-200">
        <div class="text-xs text-slate-500 uppercase font-semibold">Solde Crédits</div>
        <div class="text-3xl font-extrabold text-blue-600 mt-1">${state.user.credits}</div>
      </div>
      <div class="bg-white p-5 rounded-2xl border border-slate-200">
        <div class="text-xs text-slate-500 uppercase font-semibold">${t('my_unlocked_leads')}</div>
        <div class="text-3xl font-extrabold text-slate-900 mt-1">${(state.artisanData.unlocks || []).length}</div>
      </div>
      <div class="bg-white p-5 rounded-2xl border border-slate-200 md:col-span-2 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="font-bold text-slate-900">${t('buy_credits')}</div>
          <div class="text-xs text-slate-500">Recharge instantanée pour débloquer plus de chantiers</div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button onclick="buyCredits(40, 59, 'Pack Starter 40')" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-xs font-bold border border-slate-200">+40 cr (59€)</button>
          <button onclick="buyCredits(80, 99, 'Pack Pro 80')" class="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold">+80 cr (99€)</button>
          <button onclick="buyCredits(200, 199, 'Pack Business 200')" class="px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs font-bold">+200 cr (199€)</button>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-slate-200 p-6">
      <h2 class="text-xl font-bold mb-4">${t('my_unlocked_leads')}</h2>
      <div class="space-y-4">
        ${(state.artisanData.unlocks || []).map(u => `
          <div class="border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div class="font-bold text-slate-900">${state.lang === 'fr' ? u.title_fr : u.title_en}</div>
              <div class="text-xs text-slate-500 mt-1">
                <span class="mr-3"><i class="fas fa-user mr-1"></i>${u.contact_name}</span>
                <span class="mr-3"><i class="fas fa-phone mr-1"></i>${u.contact_phone}</span>
                <span><i class="fas fa-envelope mr-1"></i>${u.contact_email}</span>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <input id="quote-${u.unlock_id}" type="number" placeholder="Devis €" value="${u.quote_amount || ''}" class="w-24 px-2 py-1.5 text-xs border rounded-lg" />
              <select onchange="updateUnlockStatus(${u.unlock_id}, this.value)" class="px-2.5 py-1.5 text-xs border rounded-lg bg-slate-50 font-semibold">
                <option value="unlocked" ${u.unlock_status === 'unlocked' ? 'selected' : ''}>Débloqué</option>
                <option value="quoted" ${u.unlock_status === 'quoted' ? 'selected' : ''}>Devis envoyé</option>
                <option value="won" ${u.unlock_status === 'won' ? 'selected' : ''}>Chantier gagné</option>
                <option value="lost" ${u.unlock_status === 'lost' ? 'selected' : ''}>Perdu</option>
              </select>
            </div>
          </div>
        `).join('') || '<p class="text-sm text-slate-500">Aucun lead débloqué pour le moment.</p>'}
      </div>
    </div>
  </div>`;
}

function renderClientDashboard() {
  if (!state.user) {
    return `<div class="max-w-xl mx-auto my-16 bg-white p-8 rounded-2xl border text-center">
      <i class="fas fa-user text-4xl text-emerald-600 mb-4"></i>
      <h2 class="text-xl font-bold mb-2">${t('nav_client')}</h2>
      <p class="text-slate-600 mb-6">Connectez-vous pour suivre vos demandes de devis.</p>
      <button onclick="quickLogin('client@dropbtp.com')" class="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold">Connexion Démo Client (Jean)</button>
    </div>`;
  }

  return `
  <div class="max-w-5xl mx-auto px-4 py-8 w-full space-y-6">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-bold">${t('my_requests')}</h2>
      <button onclick="state.showPostModal=true; render()" class="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-sm">
        <i class="fas fa-plus mr-1.5"></i>${t('post_project')}
      </button>
    </div>
    <div class="space-y-4">
      ${(state.clientData.leads || []).map(l => `
        <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${l.status === 'qualified' ? 'bg-emerald-100 text-emerald-800' : l.status === 'pending_review' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'}">${t(l.status)}</span>
              <span class="text-xs text-slate-500">${l.city} • ${l.budget_range}</span>
            </div>
            <h3 class="font-bold text-lg">${state.lang === 'fr' ? l.title_fr : l.title_en}</h3>
            <p class="text-sm text-slate-600 mt-1">${state.lang === 'fr' ? l.description_fr : l.description_en}</p>
          </div>
          <div class="text-right shrink-0">
            <div class="text-2xl font-extrabold text-blue-600">${l.artisan_count || 0}</div>
            <div class="text-xs text-slate-500">${t('artisans_interested')}</div>
          </div>
        </div>
      `).join('') || '<p class="text-slate-500">Aucune demande trouvée.</p>'}
    </div>
  </div>`;
}

function renderAdminDashboard() {
  if (!state.user || state.user.role !== 'admin') {
    return `<div class="max-w-xl mx-auto my-16 bg-white p-8 rounded-2xl border text-center">
      <i class="fas fa-shield-alt text-4xl text-purple-600 mb-4"></i>
      <h2 class="text-xl font-bold mb-2">${t('nav_admin')}</h2>
      <p class="text-slate-600 mb-6">Accès réservé à l'équipe Super Admin DropBTP.</p>
      <button onclick="quickLogin('admin@dropbtp.com')" class="px-6 py-2.5 rounded-xl bg-purple-600 text-white font-bold">Connexion Démo Super Admin</button>
    </div>`;
  }

  const s = state.adminData.stats || {};
  return `
  <div class="max-w-7xl mx-auto px-4 py-8 w-full space-y-8">
    <h2 class="text-2xl font-bold">${t('admin_kpis')}</h2>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="bg-white p-5 rounded-2xl border"><div class="text-xs text-slate-500 uppercase">${t('revenue')}</div><div class="text-2xl font-extrabold text-emerald-600 mt-1">${s.total_revenue_eur || 0} €</div></div>
      <div class="bg-white p-5 rounded-2xl border"><div class="text-xs text-slate-500 uppercase">${t('total_leads')}</div><div class="text-2xl font-extrabold text-slate-900 mt-1">${s.total_leads || 0}</div></div>
      <div class="bg-white p-5 rounded-2xl border"><div class="text-xs text-slate-500 uppercase">${t('total_unlocks')}</div><div class="text-2xl font-extrabold text-blue-600 mt-1">${s.total_unlocks || 0}</div></div>
      <div class="bg-white p-5 rounded-2xl border"><div class="text-xs text-slate-500 uppercase">${t('total_artisans')}</div><div class="text-2xl font-extrabold text-purple-600 mt-1">${s.total_artisans || 0}</div></div>
    </div>

    <div class="bg-white rounded-2xl border p-6">
      <h3 class="text-lg font-bold mb-4">Qualification des Leads / Annonces</h3>
      <div class="space-y-3">
        ${(state.adminData.leads || []).map(l => `
          <div class="border rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded-full text-xs font-bold ${l.status === 'qualified' ? 'bg-emerald-100 text-emerald-800' : l.status === 'pending_review' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'}">${t(l.status)}</span>
                <span class="font-bold">${l.title_fr}</span>
              </div>
              <div class="text-xs text-slate-500 mt-1">${l.city} • ${l.budget_range} • ${l.contact_name} (${l.contact_phone})</div>
            </div>
            <div class="flex items-center gap-2">
              <input id="price-${l.id}" type="number" value="${l.lead_price_credits}" class="w-16 px-2 py-1 text-xs border rounded-lg" title="Crédits" />
              <button onclick="adminQualifyLead(${l.id}, 'qualified')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">${t('qualify_btn')}</button>
              <button onclick="adminQualifyLead(${l.id}, 'closed')" class="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold">${t('close_btn')}</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="bg-white rounded-2xl border p-6">
      <h3 class="text-lg font-bold mb-4">Artisans & Utilisateurs</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm text-left">
          <thead class="text-xs text-slate-500 uppercase border-b">
            <tr><th class="py-2">Nom</th><th>Rôle</th><th>Entreprise</th><th>Crédits</th><th>Statut</th><th>Action</th></tr>
          </thead>
          <tbody class="divide-y">
            ${(state.adminData.users || []).map(u => `
              <tr>
                <td class="py-2.5 font-semibold">${u.name}</td>
                <td><span class="px-2 py-0.5 rounded bg-slate-100 text-xs uppercase">${u.role}</span></td>
                <td class="text-slate-600">${u.company_name || '-'}</td>
                <td class="font-bold text-blue-600">${u.credits}</td>
                <td>${u.verified ? `<span class="text-emerald-600 font-semibold">${t('verified')}</span>` : 'Non vérifié'}</td>
                <td>${u.role === 'artisan' && !u.verified ? `<button onclick="adminVerifyUser(${u.id}, true)" class="px-2.5 py-1 rounded bg-blue-600 text-white text-xs">${t('verify_btn')}</button>` : '-'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function renderPostModal() {
  if (!state.showPostModal) return '';
  return `
  <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl fade-in max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-xl font-bold">${t('post_project')}</h3>
        <button onclick="state.showPostModal=false; render()" class="text-slate-400 hover:text-slate-700"><i class="fas fa-times text-lg"></i></button>
      </div>
      <form onsubmit="submitNewLead(event)" class="space-y-3 text-sm">
        <input name="title" required placeholder="Titre du projet (ex: Rénovation salle de bain)" class="w-full px-3 py-2 border rounded-xl" />
        <textarea name="description" required rows="3" placeholder="Décrivez votre besoin en détail..." class="w-full px-3 py-2 border rounded-xl"></textarea>
        <div class="grid grid-cols-2 gap-3">
          <select name="trade" class="px-3 py-2 border rounded-xl">
            <option value="plumbing">${t('plumbing')}</option>
            <option value="electrical">${t('electrical')}</option>
            <option value="painting">${t('painting')}</option>
            <option value="roofing">${t('roofing')}</option>
            <option value="carpentry">${t('carpentry')}</option>
            <option value="masonry">${t('masonry')}</option>
          </select>
          <input name="budget_range" required placeholder="Budget (ex: 3 000€ - 6 000€)" class="px-3 py-2 border rounded-xl" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <input name="city" required placeholder="Ville (ex: Lyon)" class="px-3 py-2 border rounded-xl" />
          <input name="postal_code" required placeholder="Code postal (ex: 69003)" class="px-3 py-2 border rounded-xl" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <input name="contact_name" required placeholder="Votre nom" class="px-3 py-2 border rounded-xl" />
          <input name="contact_phone" required placeholder="Téléphone" class="px-3 py-2 border rounded-xl" />
        </div>
        <input name="contact_email" type="email" required placeholder="Email" class="w-full px-3 py-2 border rounded-xl" />
        <button type="submit" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold">${t('submit_lead')}</button>
      </form>
    </div>
  </div>`;
}

function render() {
  const root = document.getElementById('app');
  let content = '';
  if (state.tab === 'marketplace') content = renderMarketplace();
  else if (state.tab === 'artisan') content = renderArtisanDashboard();
  else if (state.tab === 'client') content = renderClientDashboard();
  else if (state.tab === 'admin') content = renderAdminDashboard();

  root.innerHTML = `
    ${renderHeader()}
    <main class="flex-1 flex flex-col">${content}</main>
    ${renderPostModal()}
    ${state.toast ? `
      <div class="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold text-white ${state.toast.type === 'error' ? 'bg-red-600' : 'bg-slate-900'} fade-in">
        ${state.toast.msg}
      </div>
    ` : ''}
    <footer class="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
      © 2026 DropBTP SaaS — ${t('tagline')} (FR / EN)
    </footer>
  `;
}

loadCurrentTabData();
