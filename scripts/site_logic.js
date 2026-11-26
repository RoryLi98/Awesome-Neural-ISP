'use strict';

const LibraryLogic = (() => {
  const title = p => p.en || p.t;
  const publishedKey = p => p.published || `${p.y}-01-01`;
  const chronological = (a, b) => publishedKey(b).localeCompare(publishedKey(a)) || title(a).localeCompare(title(b));
  function compare(a, b, order) {
    if (order === 'az') return title(a).localeCompare(title(b));
    if (order === 'added' || order === 'updated') {
      return (b[order] || '').localeCompare(a[order] || '') || chronological(a, b);
    }
    if (order === 'ready') {
      return Number(b.hw) - Number(a.hw) || Number('WRCU'.includes(b.st)) - Number('WRCU'.includes(a.st)) || chronological(a, b);
    }
    return chronological(a, b);
  }
  function hasEvent(p, order) {
    return !['added', 'updated'].includes(order) || Boolean(p[order]);
  }
  function shareURL(base, id) {
    const url = new URL(base);
    url.search = '';
    url.hash = '';
    url.searchParams.set('paper', id);
    url.searchParams.set('density', 'reading');
    return url.href;
  }
  function citations(papers) {
    return papers.filter(p => p.bib && p.bibSource).map(p => p.bib.trim()).join('\n\n') + '\n';
  }
  return { compare, hasEvent, shareURL, citations };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = LibraryLogic;
