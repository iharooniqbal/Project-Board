document.addEventListener('DOMContentLoaded', () => {
  PB.router.register('dashboard', el => PB.modules.dashboard.render(el));
  PB.router.register('items', el => PB.modules.items.render(el));
  PB.router.register('logs', el => PB.modules.logs.render(el));
  PB.router.register('settings', el => PB.modules.settings.render(el));
  PB.app.init();
});
