class DocsPage {
  constructor() {
    this.currentDoc = null;
    this.nav = document.getElementById('docsNav');
    this.items = [...this.nav.querySelectorAll('.nav-content')];
    this.nav.addEventListener('click', e => {
      const toggle = e.target.closest('.nav-expandable');
      if (!toggle) return;
      const expanded = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.classList.toggle('expanded', expanded);
      document.getElementById(toggle.getAttribute('aria-controls')).classList.toggle('show', expanded);
    });
    document.getElementById('searchInput').addEventListener('input', e => this.handleSearch(e.target.value));
    window.addEventListener('hashchange', () => this.loadSelected());
    this.loadSelected();
  }
  loadSelected() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { id = 'home'; }
    const selected = this.items.find(item => item.dataset.id === id) || this.items.find(item => item.dataset.id === 'home');
    this.items.forEach(item => {
      item.classList.toggle('active', item === selected);
      if (item === selected) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
    for (let parent = selected.parentElement; parent && parent !== this.nav; parent = parent.parentElement) {
      if (!parent.classList.contains('expandable-content')) continue;
      parent.classList.add('show');
      const toggle = document.querySelector('[aria-controls="' + parent.id + '"]');
      toggle.classList.add('expanded');
      toggle.setAttribute('aria-expanded', 'true');
    }
    id = selected.dataset.id;
    if (this.currentDoc === id) return;
    const iframe = document.createElement('iframe');
    iframe.src = id.split('/').map(encodeURIComponent).join('/') + '.html';
    iframe.title = selected.textContent.trim();
    document.getElementById('docsContent').replaceChildren(iframe);
    this.currentDoc = id;
  }
  handleSearch(value) {
    const query = value.trim().toLowerCase();
    this.items.forEach(item => { item.hidden = Boolean(query) && !item.textContent.toLowerCase().includes(query); });
    this.nav.querySelectorAll('.nav-group').forEach(group => {
      group.hidden = ![...group.querySelectorAll('.nav-content')].some(item => !item.hidden);
      group.querySelectorAll('.expandable-content').forEach(content => {
        const matches = [...content.querySelectorAll('.nav-content')].some(item => !item.hidden);
        const toggle = document.querySelector('[aria-controls="' + content.id + '"]');
        toggle.hidden = !matches;
        content.hidden = !matches;
        if (query && matches) {
          content.classList.add('show');
          toggle.classList.add('expanded');
          toggle.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }
}
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.docs-layout')) window.docsPage = new DocsPage();
});
