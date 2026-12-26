const PB = window.PB || {};
PB.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    PB.router.init();
  },
  applyTheme() {
    let t = PB.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = PB.storage.getSettings(); s.theme = theme; PB.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    PB.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for ProjectBoard' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    PB.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    PB.utils.toast('Sample data loaded', 'success');
    PB.router.navigate('dashboard');
  }
};
window.PB = PB;
