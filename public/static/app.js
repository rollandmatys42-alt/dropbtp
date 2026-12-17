const i18n = {
  fr: {
    brand: 'DropBTP',
    tagline: 'La référence pour vos travaux',
    nav_marketplace: 'Annonces & Leads',
    nav_client: 'Espace Client',
    nav_artisan: 'Espace Artisan',
    nav_admin: 'Super Admin',
    login: 'Connexion',
    logout: 'Déconnexion',
    quick_demo: 'Accès Démo Rapide :',
    hero_title: 'Trouvez des chantiers qualifiés ou le bon artisan en 2 minutes',
    hero_sub: 'La plateforme où les particuliers publient leurs projets vérifiés et les artisans ne paient que pour les leads qualifiés qui les intéressent.',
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
    login_as_artisan: 'Connectez-vous en tant qu\'artisan pour débloquer ce lead.',
    demo_badge: 'EXEMPLE',
    demo_notice: 'Annonce exemple à but illustratif. Non débloquable, pas un vrai client.',
    messages: 'Messagerie',
    my_profile: 'Mon profil pro',
    my_quotes: 'Mes devis',
    send: 'Envoyer',
    write_message: 'Écrire un message…',
    new_quote: 'Nouveau devis',
    quote_title: 'Titre du devis',
    add_line: 'Ajouter une ligne',
    send_quote: 'Envoyer le devis',
    accept_quote: 'Accepter',
    refuse_quote: 'Refuser',
    quote_status_sent: 'Envoyé',
    quote_status_accepted: 'Accepté',
    quote_status_refused: 'Refusé',
    portfolio: 'Photos & vidéos de chantiers',
    add_media: 'Ajouter une photo/vidéo (URL)',
    bio: 'Présentation',
    hourly_rate: 'Taux horaire (€)',
    years_exp: 'Années d\'expérience',
    save: 'Enregistrer',
    demo_leads_setting: 'Annonces exemples (démo)',
    enabled: 'Activées',
    disabled: 'Désactivées',
    contact_message: 'Contacter'
  },
  en: {
    brand: 'DropBTP',
    tagline: 'The reference for home services',
    nav_marketplace: 'Marketplace & Leads',
    nav_client: 'Client Dashboard',
    nav_artisan: 'Artisan Dashboard',
    nav_admin: 'Super Admin',
    login: 'Sign In',
    logout: 'Sign Out',
    quick_demo: 'Quick Demo Access:',
    hero_title: 'Get qualified construction leads or hire vetted tradespeople',
    hero_sub: 'The marketplace where homeowners post verified projects and tradespeople pay only for the qualified leads they want to unlock.',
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
    login_as_artisan: 'Please sign in as an artisan to unlock this lead.',
    demo_badge: 'EXAMPLE',
    demo_notice: 'Example listing for illustration only. Not unlockable, not a real client.',
    messages: 'Messages',
    my_profile: 'My Pro Profile',
    my_quotes: 'My Quotes',
    send: 'Send',
    write_message: 'Write a message…',
    new_quote: 'New Quote',
    quote_title: 'Quote title',
    add_line: 'Add line item',
    send_quote: 'Send Quote',
    accept_quote: 'Accept',
    refuse_quote: 'Refuse',
    quote_status_sent: 'Sent',
    quote_status_accepted: 'Accepted',
    quote_status_refused: 'Refused',
    portfolio: 'Job-site photos & videos',
    add_media: 'Add a photo/video (URL)',
    bio: 'Bio',
    hourly_rate: 'Hourly rate (€)',
    years_exp: 'Years of experience',
    save: 'Save',
    demo_leads_setting: 'Example listings (demo)',
    enabled: 'Enabled',
    disabled: 'Disabled',
    contact_message: 'Contact'
  }
};

const state = {
  lang: localStorage.getItem('dropbtp_lang') || 'fr',
  tab: 'marketplace',
  user: JSON.parse(localStorage.getItem('dropbtp_user') || 'null'),
  leads: [],
  filterTrade: 'all',
  artisanData: { unlocks: [], transactions: [], quotes: [] },
  clientData: { leads: [], quotes: [] },
  adminData: { leads: [], users: [], stats: {}, settings: {} },
  showPostModal: false,
  showQuoteModal: null, // unlock object when open
  conversations: [],
  activeConversationId: null,
  activeMessages: [],
  portfolio: [],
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
  } else {
    showToast(data.error || 'Erreur de connexion', 'error');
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
  const [dashRes, userRes, portfolioRes] = await Promise.all([
    fetch(`/api/artisan/${state.user.id}/dashboard`),
    fetch(`/api/users/${state.user.id}`),
    fetch(`/api/artisan/${state.user.id}/portfolio`)
  ]);
  state.artisanData = await dashRes.json();
  const uData = await userRes.json();
  if (uData.user) setUser(uData.user);
  const pData = await portfolioRes.json();
  state.portfolio = pData.portfolio || [];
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

async function loadConversations() {
  if (!state.user || state.user.role === 'admin') return;
  const res = await fetch(`/api/conversations?user_id=${state.user.id}&role=${state.user.role}`);
  const data = await res.json();
  state.conversations = data.conversations || [];
}

async function loadCurrentTabData() {
  await loadLeads();
  if (state.tab === 'artisan') await loadArtisanData();
  if (state.tab === 'client') await loadClientData();
  if (state.tab === 'admin') await loadAdminData();
  if (state.tab === 'messages') await loadConversations();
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
  await fetch(`/api/unlocks/${unlockId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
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

async function adminToggleDemo(enabled) {
  await fetch('/api/admin/settings/demo', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ enabled })
  });
  await loadAdminData();
  render();
}

async function adminPurgeDemo() {
  await fetch('/api/admin/settings/demo/purge', { method: 'POST' });
  showToast('Annonces exemples supprimées');
  await loadAdminData();
  await loadLeads();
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

// ---------------- Messaging ----------------

async function openConversation(convId) {
  state.activeConversationId = convId;
  const res = await fetch(`/api/conversations/${convId}/messages`);
  const data = await res.json();
  state.activeMessages = data.messages || [];
  await fetch(`/api/conversations/${convId}/read`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: state.user.id })
  });
  render();
  setTimeout(() => {
    const box = document.getElementById('msg-scroll');
    if (box) box.scrollTop = box.scrollHeight;
  }, 50);
}

async function sendMessage(e) {
  e.preventDefault();
  const input = document.getElementById('msg-input');
  const body = input.value.trim();
  if (!body || !state.activeConversationId) return;
  input.value = '';
  await fetch(`/api/conversations/${state.activeConversationId}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sender_id: state.user.id, body })
  });
  await openConversation(state.activeConversationId);
  await loadConversations();
}

// ---------------- Quotes ----------------

function openQuoteModal(unlock) {
  state.showQuoteModal = { ...unlock, lines: [{ label: '', quantity: 1, unit_price: 0 }] };
  render();
}

function closeQuoteModal() {
  state.showQuoteModal = null;
  render();
}

function addQuoteLine() {
  state.showQuoteModal.lines.push({ label: '', quantity: 1, unit_price: 0 });
  render();
}

function updateQuoteLine(idx, field, value) {
  state.showQuoteModal.lines[idx][field] = field === 'label' ? value : Number(value);
}

async function submitQuote(e) {
  e.preventDefault();
  const m = state.showQuoteModal;
  const title = document.getElementById('quote-title-input').value;
  const lines = m.lines.filter((l) => l.label);
  if (!title || lines.length === 0) {
    showToast('Veuillez remplir le titre et au moins une ligne', 'error');
    return;
  }
  const res = await fetch('/api/quotes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      lead_id: m.id,
      artisan_id: state.user.id,
      client_id: m.client_id,
      title,
      line_items: lines,
      tva_rate: 10
    })
  });
  if (res.ok) {
    showToast('Devis envoyé au client !');
    closeQuoteModal();
    await loadArtisanData();
    render();
  }
}

async function respondQuote(quoteId, status) {
  await fetch(`/api/quotes/${quoteId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  showToast(status === 'accepted' ? 'Devis accepté !' : 'Devis refusé');
  await loadClientData();
  render();
}

// ---------------- Profile / Portfolio ----------------

async function saveProfile(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const payload = {
    bio: fd.get('bio'),
    hourly_rate_eur: fd.get('hourly_rate_eur') ? Number(fd.get('hourly_rate_eur')) : null,
    years_experience: fd.get('years_experience') ? Number(fd.get('years_experience')) : null,
    phone: fd.get('phone'),
    company_name: fd.get('company_name'),
    city: fd.get('city'),
    postal_code: fd.get('postal_code')
  };
  const res = await fetch(`/api/users/${state.user.id}/profile`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (data.user) {
    setUser(data.user);
    showToast('Profil mis à jour');
    render();
  }
}

async function addPortfolioMedia(e) {
  e.preventDefault();
  const input = document.getElementById('media-url-input');
  const typeSelect = document.getElementById('media-type-select');
  const url = input.value.trim();
  if (!url) return;
  await fetch(`/api/artisan/${state.user.id}/portfolio`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ media_url: url, media_type: typeSelect.value })
  });
  input.value = '';
  await loadArtisanData();
  render();
}

async function deletePortfolioMedia(mediaId) {
  await fetch(`/api/artisan/portfolio/${mediaId}`, { method: 'DELETE' });
  await loadArtisanData();
  render();
}

// ---------------- Render ----------------

function renderHeader() {
  const unreadTotal = (state.conversations || []).reduce((s, c) => s + (c.unread_count || 0), 0);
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
      <nav class="hidden md:flex items-center gap-5 h-full">
        <button onclick="state.tab='marketplace'; loadCurrentTabData()" class="h-full px-1 text-sm ${state.tab === 'marketplace' ? 'tab-active' : 'text-slate-600 hover:text-slate-900'}">
          <i class="fas fa-bullhorn mr-1.5"></i>${t('nav_marketplace')}
        </button>
        <button onclick="state.tab='client'; loadCurrentTabData()" class="h-full px-1 text-sm ${state.tab === 'client' ? 'tab-active' : 'text-slate-600 hover:text-slate-900'}">
          <i class="fas fa-user mr-1.5"></i>${t('nav_client')}
        </button>
        <button onclick="state.tab='artisan'; loadCurrentTabData()" class="h-full px-1 text-sm ${state.tab === 'artisan' ? 'tab-active' : 'text-slate-600 hover:text-slate-900'}">
          <i class="fas fa-hard-hat mr-1.5"></i>${t('nav_artisan')}
        </button>
        ${state.user && state.user.role !== 'admin' ? `
        <button onclick="state.tab='messages'; loadCurrentTabData()" class="h-full px-1 text-sm relative ${state.tab === 'messages' ? 'tab-active' : 'text-slate-600 hover:text-slate-900'}">
          <i class="fas fa-comments mr-1.5"></i>${t('messages')}
          ${unreadTotal > 0 ? `<span class="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">${unreadTotal}</span>` : ''}
        </button>` : ''}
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
        <article class="bg-white rounded-2xl border ${lead.is_demo ? 'border-amber-300' : 'border-slate-200'} p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between relative overflow-hidden">
          ${lead.is_demo ? `<div class="absolute top-0 right-0 demo-badge text-amber-900 text-[10px] font-bold px-3 py-1 rounded-bl-xl border-l border-b border-amber-300">${t('demo_badge')}</div>` : ''}
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700">${t(lead.trade)}</span>
              <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700">
                <i class="fas fa-coins mr-1"></i>${lead.lead_price_credits} ${t('credits')}
              </span>
            </div>
            <h3 class="font-bold text-lg text-slate-900 mb-2">${state.lang === 'fr' ? lead.title_fr : lead.title_en}</h3>
            <p class="text-sm text-slate-600 mb-4 line-clamp-3">${state.lang === 'fr' ? lead.description_fr : lead.description_en}</p>
            ${lead.is_demo ? `<p class="text-xs italic text-amber-700 mb-3"><i class="fas fa-info-circle mr-1"></i>${t('demo_notice')}</p>` : ''}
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
            ${lead.is_demo ? `
              <button disabled class="w-full py-2.5 rounded-xl bg-amber-100 text-amber-700 font-bold text-sm cursor-not-allowed">
                <i class="fas fa-flask mr-1.5"></i>${t('demo_badge')} — ${state.lang === 'fr' ? 'non disponible' : 'not available'}
              </button>
            ` : lead.is_unlocked ? `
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
              <select onchange="updateUnlockStatus(${u.unlock_id}, this.value)" class="px-2.5 py-1.5 text-xs border rounded-lg bg-slate-50 font-semibold">
                <option value="unlocked" ${u.unlock_status === 'unlocked' ? 'selected' : ''}>Débloqué</option>
                <option value="quoted" ${u.unlock_status === 'quoted' ? 'selected' : ''}>Devis envoyé</option>
                <option value="won" ${u.unlock_status === 'won' ? 'selected' : ''}>Chantier gagné</option>
                <option value="lost" ${u.unlock_status === 'lost' ? 'selected' : ''}>Perdu</option>
              </select>
              <button onclick='openQuoteModal(${JSON.stringify({ id: u.id, client_id: u.client_id }).replace(/'/g, "&#39;")})' class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-white text-xs font-bold">
                <i class="fas fa-file-invoice-dollar mr-1"></i>${t('new_quote')}
              </button>
            </div>
          </div>
        `).join('') || '<p class="text-sm text-slate-500">Aucun lead débloqué pour le moment.</p>'}
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-slate-200 p-6">
      <h2 class="text-xl font-bold mb-4">${t('my_quotes')}</h2>
      <div class="space-y-3">
        ${(state.artisanData.quotes || []).map(q => `
          <div class="border rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <div class="font-semibold">${q.title}</div>
              <div class="text-xs text-slate-500">${state.lang === 'fr' ? q.title_fr : q.title_en} • ${q.client_name} • <strong>${q.amount_ttc}€ TTC</strong></div>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-bold ${q.status === 'accepted' ? 'bg-emerald-100 text-emerald-800' : q.status === 'refused' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}">${t('quote_status_' + q.status)}</span>
          </div>
        `).join('') || '<p class="text-sm text-slate-500">Aucun devis envoyé pour le moment.</p>'}
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-slate-200 p-6">
      <h2 class="text-xl font-bold mb-4">${t('my_profile')}</h2>
      <form onsubmit="saveProfile(event)" class="grid md:grid-cols-2 gap-3 text-sm">
        <input name="company_name" value="${state.user.company_name || ''}" placeholder="Nom de l'entreprise" class="px-3 py-2 border rounded-xl" />
        <input name="phone" value="${state.user.phone || ''}" placeholder="Téléphone" class="px-3 py-2 border rounded-xl" />
        <input name="city" value="${state.user.city || ''}" placeholder="Ville" class="px-3 py-2 border rounded-xl" />
        <input name="postal_code" value="${state.user.postal_code || ''}" placeholder="Code postal" class="px-3 py-2 border rounded-xl" />
        <input name="hourly_rate_eur" type="number" value="${state.user.hourly_rate_eur || ''}" placeholder="${t('hourly_rate')}" class="px-3 py-2 border rounded-xl" />
        <input name="years_experience" type="number" value="${state.user.years_experience || ''}" placeholder="${t('years_exp')}" class="px-3 py-2 border rounded-xl" />
        <textarea name="bio" rows="3" placeholder="${t('bio')}" class="md:col-span-2 px-3 py-2 border rounded-xl">${state.user.bio || ''}</textarea>
        <button type="submit" class="md:col-span-2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold">${t('save')}</button>
      </form>

      <div class="mt-6 pt-6 border-t">
        <h3 class="font-bold mb-3">${t('portfolio')}</h3>
        <form onsubmit="addPortfolioMedia(event)" class="flex flex-wrap gap-2 mb-4">
          <input id="media-url-input" placeholder="${t('add_media')}" class="flex-1 min-w-[200px] px-3 py-2 border rounded-xl text-sm" />
          <select id="media-type-select" class="px-3 py-2 border rounded-xl text-sm">
            <option value="image">Photo</option>
            <option value="video">Vidéo</option>
          </select>
          <button type="submit" class="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-sm">+</button>
        </form>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          ${(state.portfolio || []).map(m => `
            <div class="relative group rounded-xl overflow-hidden border aspect-square bg-slate-100">
              ${m.media_type === 'video' ? `<video src="${m.media_url}" class="w-full h-full object-cover" muted></video>` : `<img src="${m.media_url}" class="w-full h-full object-cover" onerror="this.src='https://via.placeholder.com/200?text=Image'" />`}
              <button onclick="deletePortfolioMedia(${m.id})" class="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 text-xs opacity-0 group-hover:opacity-100 transition"><i class="fas fa-times"></i></button>
            </div>
          `).join('') || '<p class="text-xs text-slate-500 col-span-4">Aucune photo/vidéo ajoutée.</p>'}
        </div>
      </div>
    </div>
  </div>
  ${renderQuoteModal()}`;
}

function renderQuoteModal() {
  const m = state.showQuoteModal;
  if (!m) return '';
  const total = m.lines.reduce((s, l) => s + (l.quantity || 0) * (l.unit_price || 0), 0);
  return `
  <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl fade-in max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-xl font-bold">${t('new_quote')}</h3>
        <button onclick="closeQuoteModal()" class="text-slate-400 hover:text-slate-700"><i class="fas fa-times text-lg"></i></button>
      </div>
      <form onsubmit="submitQuote(event)" class="space-y-3 text-sm">
        <input id="quote-title-input" required placeholder="${t('quote_title')}" class="w-full px-3 py-2 border rounded-xl" />
        <div class="space-y-2">
          ${m.lines.map((l, i) => `
            <div class="flex gap-2">
              <input value="${l.label}" oninput="updateQuoteLine(${i}, 'label', this.value)" placeholder="Désignation" class="flex-1 px-2 py-1.5 border rounded-lg text-xs" />
              <input type="number" value="${l.quantity}" oninput="updateQuoteLine(${i}, 'quantity', this.value); render()" placeholder="Qté" class="w-14 px-2 py-1.5 border rounded-lg text-xs" />
              <input type="number" value="${l.unit_price}" oninput="updateQuoteLine(${i}, 'unit_price', this.value); render()" placeholder="PU €" class="w-20 px-2 py-1.5 border rounded-lg text-xs" />
            </div>
          `).join('')}
        </div>
        <button type="button" onclick="addQuoteLine()" class="text-xs font-semibold text-blue-600"><i class="fas fa-plus mr-1"></i>${t('add_line')}</button>
        <div class="text-right text-sm font-bold pt-2 border-t">Total HT: ${total.toFixed(2)}€ (TVA 10% incluse à l'envoi)</div>
        <button type="submit" class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold">${t('send_quote')}</button>
      </form>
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

    <h2 class="text-2xl font-bold pt-4">${t('my_quotes')}</h2>
    <div class="space-y-4">
      ${(state.clientData.quotes || []).map(q => `
        <div class="bg-white rounded-2xl border border-slate-200 p-5">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-2">
            <div>
              <h3 class="font-bold text-lg">${q.title}</h3>
              <div class="text-xs text-slate-500">Par ${q.artisan_name} (${q.company_name || ''}) • ${q.artisan_phone}</div>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-bold ${q.status === 'accepted' ? 'bg-emerald-100 text-emerald-800' : q.status === 'refused' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}">${t('quote_status_' + q.status)}</span>
          </div>
          <div class="text-sm text-slate-700 space-y-1 bg-slate-50 p-3 rounded-xl mb-3">
            ${JSON.parse(q.line_items || '[]').map(li => `<div class="flex justify-between"><span>${li.label} x${li.quantity}</span><span>${(li.quantity * li.unit_price).toFixed(2)}€</span></div>`).join('')}
            <div class="flex justify-between font-bold pt-2 border-t"><span>Total TTC (TVA ${q.tva_rate}%)</span><span>${q.amount_ttc}€</span></div>
          </div>
          ${q.status === 'sent' ? `
            <div class="flex gap-2">
              <button onclick="respondQuote(${q.id}, 'accepted')" class="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm">${t('accept_quote')}</button>
              <button onclick="respondQuote(${q.id}, 'refused')" class="flex-1 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm">${t('refuse_quote')}</button>
            </div>
          ` : ''}
        </div>
      `).join('') || '<p class="text-slate-500">Aucun devis reçu pour le moment.</p>'}
    </div>
  </div>`;
}

function renderMessagesTab() {
  if (!state.user) {
    return `<div class="max-w-xl mx-auto my-16 bg-white p-8 rounded-2xl border text-center">
      <i class="fas fa-comments text-4xl text-blue-600 mb-4"></i>
      <h2 class="text-xl font-bold mb-2">${t('messages')}</h2>
      <p class="text-slate-600">Connectez-vous pour accéder à votre messagerie.</p>
    </div>`;
  }
  const activeConv = (state.conversations || []).find(c => c.id === state.activeConversationId);
  return `
  <div class="max-w-6xl mx-auto px-4 py-8 w-full">
    <div class="bg-white rounded-2xl border border-slate-200 grid md:grid-cols-3 overflow-hidden" style="height:70vh">
      <div class="border-r border-slate-200 overflow-y-auto">
        ${(state.conversations || []).map(c => `
          <button onclick="openConversation(${c.id})" class="w-full text-left p-4 border-b hover:bg-slate-50 ${state.activeConversationId === c.id ? 'bg-blue-50' : ''}">
            <div class="font-semibold text-sm flex items-center justify-between">
              <span>${state.user.role === 'artisan' ? c.client_name : (c.artisan_company || c.artisan_name)}</span>
              ${c.unread_count > 0 ? `<span class="bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">${c.unread_count}</span>` : ''}
            </div>
            <div class="text-xs text-slate-500 truncate">${state.lang === 'fr' ? c.title_fr : c.title_en}</div>
            <div class="text-xs text-slate-400 truncate mt-1">${c.last_message || ''}</div>
          </button>
        `).join('') || '<p class="p-4 text-sm text-slate-500">Aucune conversation. Débloquez un lead pour commencer à échanger.</p>'}
      </div>
      <div class="md:col-span-2 flex flex-col">
        ${activeConv ? `
          <div class="p-4 border-b font-semibold text-sm">${state.lang === 'fr' ? activeConv.title_fr : activeConv.title_en}</div>
          <div id="msg-scroll" class="flex-1 overflow-y-auto p-4 space-y-3">
            ${state.activeMessages.map(m => `
              <div class="flex ${m.sender_id === state.user.id ? 'justify-end' : 'justify-start'}">
                <div class="max-w-[70%] px-3 py-2 rounded-xl text-sm ${m.sender_id === state.user.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-800'}">
                  ${m.body}
                </div>
              </div>
            `).join('')}
          </div>
          <form onsubmit="sendMessage(event)" class="p-3 border-t flex gap-2">
            <input id="msg-input" placeholder="${t('write_message')}" class="flex-1 px-3 py-2 border rounded-xl text-sm" />
            <button type="submit" class="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-sm">${t('send')}</button>
          </form>
        ` : `<div class="flex-1 flex items-center justify-center text-slate-400 text-sm">Sélectionnez une conversation</div>`}
      </div>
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
  const settings = state.adminData.settings || {};
  return `
  <div class="max-w-7xl mx-auto px-4 py-8 w-full space-y-8">
    <h2 class="text-2xl font-bold">${t('admin_kpis')}</h2>
    <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
      <div class="bg-white p-5 rounded-2xl border"><div class="text-xs text-slate-500 uppercase">${t('revenue')}</div><div class="text-2xl font-extrabold text-emerald-600 mt-1">${s.total_revenue_eur || 0} €</div></div>
      <div class="bg-white p-5 rounded-2xl border"><div class="text-xs text-slate-500 uppercase">Annonces réelles</div><div class="text-2xl font-extrabold text-slate-900 mt-1">${s.total_real_leads || 0}</div></div>
      <div class="bg-white p-5 rounded-2xl border"><div class="text-xs text-slate-500 uppercase">${t('total_unlocks')}</div><div class="text-2xl font-extrabold text-blue-600 mt-1">${s.total_unlocks || 0}</div></div>
      <div class="bg-white p-5 rounded-2xl border"><div class="text-xs text-slate-500 uppercase">${t('total_artisans')}</div><div class="text-2xl font-extrabold text-purple-600 mt-1">${s.total_artisans || 0}</div></div>
      <div class="bg-white p-5 rounded-2xl border border-amber-300"><div class="text-xs text-amber-700 uppercase">Annonces EXEMPLE</div><div class="text-2xl font-extrabold text-amber-600 mt-1">${s.total_demo_leads || 0}</div></div>
    </div>

    <div class="bg-white rounded-2xl border p-6">
      <h3 class="text-lg font-bold mb-2">${t('demo_leads_setting')}</h3>
      <p class="text-xs text-slate-500 mb-4">Génère automatiquement ~${settings.demo_daily_target || 12} annonces EXEMPLE par jour pour montrer l'activité du site aux artisans visiteurs. Ces annonces sont clairement marquées, ne sont jamais de vrais clients, et ne peuvent jamais être débloquées avec des crédits réels.</p>
      <div class="flex items-center gap-3">
        <button onclick="adminToggleDemo(${!settings.demo_leads_enabled})" class="px-4 py-2 rounded-xl text-sm font-bold ${settings.demo_leads_enabled ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'}">
          ${settings.demo_leads_enabled ? t('enabled') : t('disabled')}
        </button>
        <button onclick="adminPurgeDemo()" class="px-4 py-2 rounded-xl text-sm font-bold bg-red-50 text-red-700 border border-red-200">
          <i class="fas fa-trash mr-1"></i>Purger les annonces exemple
        </button>
      </div>
    </div>

    <div class="bg-white rounded-2xl border p-6">
      <h3 class="text-lg font-bold mb-4">Qualification des Leads / Annonces</h3>
      <div class="space-y-3">
        ${(state.adminData.leads || []).filter(l => !l.is_demo).map(l => `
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
        `).join('') || '<p class="text-sm text-slate-500">Aucune annonce réelle en attente.</p>'}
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
  else if (state.tab === 'messages') content = renderMessagesTab();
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
      © 2026 DropBTP — ${t('tagline')} (FR / EN)
    </footer>
  `;
}

loadCurrentTabData();
