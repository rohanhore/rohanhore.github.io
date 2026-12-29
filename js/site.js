// Keep the individual index.html files usable when the site is opened from disk.
// On a web server, use the same short paths as the original website.
if (/^https?:$/.test(location.protocol)) {
  for (const link of document.querySelectorAll('a[data-page]')) {
    link.href = link.href.replace(/index\.html$/, '');
  }
}

// Without JavaScript the full publication list is still available.
const filters = document.querySelector('.filters');
if (filters) {
  const controls = [...filters.querySelectorAll('button')];
  const papers = document.querySelectorAll('.paper');
  const sections = document.querySelectorAll('.research');
  const status = document.querySelector('#results');

  function selectTopic() {
    const topic = location.hash.slice(1);
    const current = controls.find(b => b.dataset.topic === topic) || controls[0];
    const selection = current.dataset.topic;
    for (const button of controls) {
      button.setAttribute('aria-pressed', String(button === current));
    }
    let count = 0;
    for (const row of papers) {
      row.hidden = selection !== 'all' && !row.dataset.topics.split(' ').includes(selection);
      if (!row.hidden) count++;
    }
    for (const section of sections) {
      section.hidden = !section.querySelector('.paper:not([hidden])');
    }
    status.textContent = count + (count === 1 ? ' paper' : ' papers') + ' · ' + current.textContent;
  }

  for (const button of controls) {
    button.addEventListener('click', () => {
      const topic = button.dataset.topic;
      if (topic === 'all') {
        if (location.hash) history.pushState(null, '', location.href.split('#')[0]);
        selectTopic();
      } else {
        location.hash = topic;
      }
    });
  }
  window.addEventListener('hashchange', selectTopic);
  window.addEventListener('pageshow', selectTopic);
  selectTopic();
  filters.hidden = false;
}
