/**
 * MARKAZ by M I K Λ R S H — Master Engine
 * "Everything connects. All in one place."
 */

// Default MARKAZ Catalog
const DEFAULT_APPS = [
  {
    id: 'iris-basic',
    name: 'IRIS Basic',
    url: 'https://iris-basic.vercel.app/',
    category: 'knowledge',
    description: 'Foundational knowledge repository, architectural guides, and core learning documentation.',
    tags: ['MARKAZ', 'Docs', 'Learning', 'IRIS', 'Vercel'],
    iconBg: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    iconText: 'IB',
    isBuiltin: true
  },
  {
    id: 'ja-rosy',
    name: 'JA Rosy',
    url: 'https://ja-rosy-mu.vercel.app/',
    category: 'knowledge',
    description: 'Interactive documentation, reference manual, and specialized technical knowledge guides.',
    tags: ['MARKAZ', 'Docs', 'Knowledge', 'Reference', 'Vercel'],
    iconBg: 'linear-gradient(135deg, #0d9488 0%, #14b8a6 100%)',
    iconText: 'JR',
    isBuiltin: true
  },
  {
    id: 'masar-v1',
    name: 'Masar v1',
    url: 'https://masar-v1.vercel.app/',
    category: 'work',
    description: 'Enterprise operations, milestone track management, and organizational workflow engine.',
    tags: ['MARKAZ', 'Work', 'Operations', 'Masar', 'Vercel'],
    iconBg: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
    iconText: 'MS',
    isBuiltin: true
  },
  {
    id: 'nasaq',
    name: 'Nasaq',
    url: 'https://nasaq-by-mikarsh.vercel.app/',
    category: 'work',
    description: 'Workspace alignment suite, project orchestration, and execution management dashboard.',
    tags: ['MARKAZ', 'Work', 'Workspace', 'Nasaq', 'Mikarsh'],
    iconBg: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)',
    iconText: 'NQ',
    isBuiltin: true
  },
  {
    id: 'miran',
    name: 'Miran',
    url: 'https://miran-by-mikarsh.vercel.app/',
    category: 'work',
    description: 'Professional workspace, productivity applications, and business utilities hub.',
    tags: ['MARKAZ', 'Work', 'Productivity', 'Miran', 'Mikarsh'],
    iconBg: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
    iconText: 'MR',
    isBuiltin: true
  },
  {
    id: 'mizan',
    name: 'Mizan',
    url: 'https://mizan-by-mikarsh.vercel.app/',
    category: 'personal',
    description: 'Personal lifestyle equilibrium, life tracking, metrics, and daily companion suite.',
    tags: ['MARKAZ', 'Personal', 'Balance', 'Mizan', 'Mikarsh'],
    iconBg: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 100%)',
    iconText: 'MZ',
    isBuiltin: true
  },
  {
    id: 'luvina',
    name: 'Luvina',
    url: 'https://luvina-by-mikarsh.vercel.app/',
    category: 'personal',
    description: 'Personal toolkit, notes management, creative utility workspace, and daily hub.',
    tags: ['MARKAZ', 'Personal', 'Lifestyle', 'Luvina', 'Mikarsh'],
    iconBg: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)',
    iconText: 'LV',
    isBuiltin: true
  }
];

// Section Metadata Definitions
const SECTION_INFO = {
  knowledge: {
    badge: '📚 KNOWLEDGE & DOCUMENTATION',
    heading: 'Knowledge & Learning Documents',
    desc: 'Foundational knowledge repositories, technical documentation, and interactive learning guides.',
    badgeColor: 'var(--color-knowledge)',
    badgeBg: 'var(--color-knowledge-bg)',
    badgeBorder: 'var(--color-knowledge-border)',
    categoryLabel: 'Knowledge'
  },
  work: {
    badge: '💼 WORK & ENTERPRISE APPLICATIONS',
    heading: 'Work & Enterprise Suite',
    desc: 'Operational management, workflow tracking, project orchestration, and productivity platforms.',
    badgeColor: 'var(--color-work)',
    badgeBg: 'var(--color-work-bg)',
    badgeBorder: 'var(--color-work-border)',
    categoryLabel: 'Work'
  },
  personal: {
    badge: '👤 PERSONAL TOOLS & LIFESTYLE',
    heading: 'Personal & Lifestyle Apps',
    desc: 'Personal companion tools, lifestyle tracking, balance systems, and private utilities.',
    badgeColor: 'var(--color-personal)',
    badgeBg: 'var(--color-personal-bg)',
    badgeBorder: 'var(--color-personal-border)',
    categoryLabel: 'Personal'
  },
  favorites: {
    badge: '⭐ STARRED & PINNED TOOLS',
    heading: 'Starred Quick Access',
    desc: 'Your bookmarked and frequently used apps and documentation across MARKAZ.',
    badgeColor: 'var(--color-fav)',
    badgeBg: 'var(--color-fav-bg)',
    badgeBorder: 'var(--color-fav-border)',
    categoryLabel: 'Starred'
  }
};

// Application State
const state = {
  apps: [],
  favorites: new Set(),
  activeTab: 'knowledge', // 'knowledge', 'work', 'personal', 'favorites'
  searchQuery: '',
  viewMode: 'grid', // 'grid' or 'list'
  theme: 'dark'
};

// DOM Elements
const appsContainer = document.getElementById('appsContainer');
const emptyState = document.getElementById('emptyState');
const emptyTitle = document.getElementById('emptyTitle');
const emptySubtitle = document.getElementById('emptySubtitle');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const libraryNav = document.querySelector('.library-nav');
const gridViewBtn = document.getElementById('gridViewBtn');
const listViewBtn = document.getElementById('listViewBtn');
const themeToggle = document.getElementById('themeToggle');
const openAddModalBtn = document.getElementById('openAddModalBtn');
const closeAddModalBtn = document.getElementById('closeAddModalBtn');
const cancelAddBtn = document.getElementById('cancelAddBtn');
const addAppModal = document.getElementById('addAppModal');
const addAppForm = document.getElementById('addAppForm');
const resetFilterBtn = document.getElementById('resetFilterBtn');
const liveClock = document.getElementById('liveClock');
const totalAppsStat = document.getElementById('totalAppsStat');
const toastContainer = document.getElementById('toastContainer');

// Banner Elements
const bannerBadge = document.getElementById('bannerBadge');
const bannerHeading = document.getElementById('bannerHeading');
const bannerDesc = document.getElementById('bannerDesc');

// Badges
const badgeKnowledge = document.getElementById('badge-knowledge');
const badgeWork = document.getElementById('badge-work');
const badgePersonal = document.getElementById('badge-personal');
const badgeFavorites = document.getElementById('badge-favorites');

// ==========================================================================
// Initialization & LocalStorage
// ==========================================================================

function initApp() {
  loadFromStorage();
  setupLiveClock();
  setupEventListeners();
  switchTab(state.activeTab);
}

function loadFromStorage() {
  // Theme
  const savedTheme = localStorage.getItem('markaz_theme') || 'dark';
  state.theme = savedTheme;
  document.documentElement.setAttribute('data-theme', savedTheme);

  // View Mode
  const savedView = localStorage.getItem('markaz_view') || 'grid';
  state.viewMode = savedView;
  updateViewButtons();

  // Active Tab
  const savedTab = localStorage.getItem('markaz_active_tab') || 'knowledge';
  state.activeTab = SECTION_INFO[savedTab] ? savedTab : 'knowledge';

  // Favorites
  try {
    const savedFavs = JSON.parse(localStorage.getItem('markaz_favorites') || '[]');
    state.favorites = new Set(savedFavs);
  } catch (e) {
    state.favorites = new Set();
  }

  // Custom Apps
  try {
    const customApps = JSON.parse(localStorage.getItem('markaz_custom_apps') || '[]');
    state.apps = [...DEFAULT_APPS, ...customApps];
  } catch (e) {
    state.apps = [...DEFAULT_APPS];
  }
}

function saveCustomApps() {
  const customApps = state.apps.filter(app => !app.isBuiltin);
  localStorage.setItem('markaz_custom_apps', JSON.stringify(customApps));
}

function saveFavorites() {
  localStorage.setItem('markaz_favorites', JSON.stringify(Array.from(state.favorites)));
}

// ==========================================================================
// Live Clock
// ==========================================================================

function setupLiveClock() {
  function updateTime() {
    const now = new Date();
    liveClock.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  updateTime();
  setInterval(updateTime, 1000);
}

// ==========================================================================
// Tab Switching & Banner Updates
// ==========================================================================

function switchTab(tabKey) {
  if (!SECTION_INFO[tabKey]) return;
  state.activeTab = tabKey;
  localStorage.setItem('markaz_active_tab', tabKey);

  // Update Nav Buttons
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabKey);
  });

  // Update Banner UI
  const info = SECTION_INFO[tabKey];
  bannerBadge.textContent = info.badge;
  bannerBadge.style.color = info.badgeColor;
  bannerBadge.style.backgroundColor = info.badgeBg;
  bannerBadge.style.borderColor = info.badgeBorder;

  bannerHeading.textContent = info.heading;
  bannerDesc.textContent = info.desc;

  render();
}

function updateBadgeCounts() {
  const knowledgeCount = state.apps.filter(a => a.category === 'knowledge').length;
  const workCount = state.apps.filter(a => a.category === 'work').length;
  const personalCount = state.apps.filter(a => a.category === 'personal').length;
  const favCount = state.apps.filter(a => state.favorites.has(a.id)).length;

  badgeKnowledge.textContent = knowledgeCount;
  badgeWork.textContent = workCount;
  badgePersonal.textContent = personalCount;
  badgeFavorites.textContent = favCount;

  totalAppsStat.textContent = `${state.apps.length} library entries`;
}

// ==========================================================================
// Filter & Rendering
// ==========================================================================

function getTabFilteredApps() {
  return state.apps.filter(app => {
    // Strictly isolate category by active tab
    if (state.activeTab === 'favorites') {
      if (!state.favorites.has(app.id)) return false;
    } else {
      if (app.category !== state.activeTab) return false;
    }

    // Search query within this tab
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase().trim();
      const matchName = app.name.toLowerCase().includes(q);
      const matchDesc = (app.description || '').toLowerCase().includes(q);
      const matchUrl = app.url.toLowerCase().includes(q);
      const matchTags = (app.tags || []).some(t => t.toLowerCase().includes(q));
      return matchName || matchDesc || matchUrl || matchTags;
    }

    return true;
  });
}

function render() {
  updateBadgeCounts();
  const filtered = getTabFilteredApps();

  appsContainer.className = `apps-grid ${state.viewMode === 'list' ? 'list-view' : ''}`;

  if (filtered.length === 0) {
    appsContainer.innerHTML = '';
    emptyState.style.display = 'block';

    if (state.searchQuery.trim()) {
      emptyTitle.textContent = `No matching results in ${SECTION_INFO[state.activeTab].categoryLabel}`;
      emptySubtitle.textContent = `No items matched "${state.searchQuery}". Try a different keyword.`;
    } else if (state.activeTab === 'favorites') {
      emptyTitle.textContent = 'No Starred Tools Yet';
      emptySubtitle.textContent = 'Click the star icon (⭐) on any tool or document to pin it here for rapid access.';
    } else {
      emptyTitle.textContent = `No entries in ${SECTION_INFO[state.activeTab].categoryLabel}`;
      emptySubtitle.textContent = 'Use the "Add New Tool" button above to add a resource to this category.';
    }
    return;
  }

  emptyState.style.display = 'none';

  appsContainer.innerHTML = filtered.map(app => {
    const isStarred = state.favorites.has(app.id);
    const shortUrl = app.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    const catLabel = SECTION_INFO[app.category] ? SECTION_INFO[app.category].categoryLabel : 'Tool';

    return `
      <article class="app-card" data-id="${app.id}" data-cat="${app.category}">
        <!-- Top header row -->
        <div class="card-header">
          <div class="app-identity">
            <div class="app-icon" style="background: ${app.iconBg || 'var(--markaz-gradient)'}">
              ${app.iconText || app.name.slice(0, 2).toUpperCase()}
            </div>
            <div class="app-title-group">
              <h3>${escapeHtml(app.name)}</h3>
              <span class="app-category-badge">
                ${catLabel}
              </span>
            </div>
          </div>
          <div class="card-top-actions">
            <button class="star-btn ${isStarred ? 'starred' : ''}" data-action="toggle-star" data-id="${app.id}" title="${isStarred ? 'Remove from starred' : 'Add to starred'}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isStarred ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </button>
            ${!app.isBuiltin ? `
              <button class="delete-btn" data-action="delete-app" data-id="${app.id}" title="Delete entry">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Description & Links -->
        <div class="card-body">
          <p class="app-description">${escapeHtml(app.description || 'MARKAZ ecosystem application.')}</p>
          
          <a href="${app.url}" target="_blank" rel="noopener noreferrer" class="app-url-preview" title="Visit ${app.url}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
            <span>${escapeHtml(shortUrl)}</span>
          </a>

          ${app.tags && app.tags.length > 0 ? `
            <div class="app-tags">
              ${app.tags.map(t => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}
            </div>
          ` : ''}
        </div>

        <!-- Launch & Copy Action Footer -->
        <div class="card-footer">
          <a href="${app.url}" target="_blank" rel="noopener noreferrer" class="launch-btn" data-action="launch">
            <span>Launch Tool</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </a>

          <button class="copy-btn" data-action="copy-url" data-url="${app.url}" title="Copy URL">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// ==========================================================================
// Event Listeners
// ==========================================================================

function setupEventListeners() {
  // Navigation Tabs Click
  libraryNav.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('.nav-tab');
    if (!tabBtn) return;
    switchTab(tabBtn.dataset.tab);
  });

  // Search input
  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.style.display = state.searchQuery ? 'block' : 'none';
    render();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    clearSearchBtn.style.display = 'none';
    searchInput.focus();
    render();
  });

  // Reset button in empty state
  resetFilterBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    clearSearchBtn.style.display = 'none';
    render();
  });

  // View toggle
  gridViewBtn.addEventListener('click', () => {
    state.viewMode = 'grid';
    localStorage.setItem('markaz_view', 'grid');
    updateViewButtons();
    render();
  });

  listViewBtn.addEventListener('click', () => {
    state.viewMode = 'list';
    localStorage.setItem('markaz_view', 'list');
    updateViewButtons();
    render();
  });

  // Theme toggle
  themeToggle.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('markaz_theme', state.theme);
    showToast(`Switched to ${state.theme} theme`, '🌓');
  });

  // App Card Actions (Star, Copy, Delete)
  appsContainer.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    const appId = target.dataset.id;

    if (action === 'toggle-star') {
      e.preventDefault();
      if (state.favorites.has(appId)) {
        state.favorites.delete(appId);
        showToast('Removed from Starred tools', '⭐');
      } else {
        state.favorites.add(appId);
        showToast('Pinned to Starred tools', '⭐');
      }
      saveFavorites();
      render();
    } else if (action === 'copy-url') {
      e.preventDefault();
      const url = target.dataset.url;
      navigator.clipboard.writeText(url).then(() => {
        showToast('URL copied to clipboard', '📋');
      }).catch(() => {
        showToast('Failed to copy URL', '⚠️');
      });
    } else if (action === 'delete-app') {
      e.preventDefault();
      if (confirm('Delete this custom MARKAZ entry?')) {
        state.apps = state.apps.filter(a => a.id !== appId);
        state.favorites.delete(appId);
        saveCustomApps();
        saveFavorites();
        render();
        showToast('Entry removed from MARKAZ', '🗑️');
      }
    }
  });

  // Modal Open / Close
  openAddModalBtn.addEventListener('click', () => {
    addAppModal.classList.add('active');
    addAppModal.setAttribute('aria-hidden', 'false');
    if (['knowledge', 'work', 'personal'].includes(state.activeTab)) {
      document.getElementById('appCategorySelect').value = state.activeTab;
    }
    document.getElementById('appNameInput').focus();
  });

  const closeModal = () => {
    addAppModal.classList.remove('active');
    addAppModal.setAttribute('aria-hidden', 'true');
    addAppForm.reset();
  };

  closeAddModalBtn.addEventListener('click', closeModal);
  cancelAddBtn.addEventListener('click', closeModal);
  addAppModal.addEventListener('click', (e) => {
    if (e.target === addAppModal) closeModal();
  });

  // Modal Form Submit
  addAppForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('appNameInput').value.trim();
    let url = document.getElementById('appUrlInput').value.trim();
    const category = document.getElementById('appCategorySelect').value;
    const description = document.getElementById('appDescInput').value.trim();
    const tagsInput = document.getElementById('appTagsInput').value.trim();

    if (!name || !url) return;

    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }

    const tags = tagsInput ? tagsInput.split(',').map(t => t.trim()).filter(Boolean) : ['MARKAZ', 'Custom'];
    
    let iconBg = 'var(--markaz-gradient)';
    if (category === 'knowledge') iconBg = 'linear-gradient(135deg, #059669 0%, #10b981 100%)';
    if (category === 'work') iconBg = 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)';
    if (category === 'personal') iconBg = 'linear-gradient(135deg, #e11d48 0%, #f43f5e 100%)';

    const newApp = {
      id: 'custom-' + Date.now(),
      name,
      url,
      category,
      description,
      tags,
      iconBg,
      iconText: name.slice(0, 2).toUpperCase(),
      isBuiltin: false
    };

    state.apps.push(newApp);
    saveCustomApps();
    closeModal();

    switchTab(category);
    showToast(`Registered "${name}" to MARKAZ!`, '✨');
  });

  // Keyboard Navigation
  document.addEventListener('keydown', (e) => {
    const isInputActive = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);

    if (e.key === '/' && !isInputActive) {
      e.preventDefault();
      searchInput.focus();
      return;
    }

    if (e.key === 'Escape') {
      if (addAppModal.classList.contains('active')) {
        closeModal();
      } else if (isInputActive) {
        document.activeElement.blur();
      }
      return;
    }

    // Tab switcher shortcuts (1 = Knowledge, 2 = Work, 3 = Personal, 4 = Starred)
    if (!isInputActive) {
      if (e.key === '1') switchTab('knowledge');
      if (e.key === '2') switchTab('work');
      if (e.key === '3') switchTab('personal');
      if (e.key === '4') switchTab('favorites');
    }
  });
}

function updateViewButtons() {
  gridViewBtn.classList.toggle('active', state.viewMode === 'grid');
  listViewBtn.classList.toggle('active', state.viewMode === 'list');
}

function showToast(message, icon = 'ℹ️') {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span class="toast-text">${escapeHtml(message)}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', initApp);
