/* 808chat post-image-swap.js (design review P0, Dec 29 2026).
 * Three steward posts hotlinked thumb.wikimedia.org images. Those thumbnails are
 * replaced at display time with self-hosted CC0 / public-domain copies in /assets/posts/.
 * Stored posts are not changed. Room-specific file. */
(function (root) {
  'use strict';
  var MAP = [
    { match: '2020_Hawaii_State_Capitol_01.jpg', src: '/assets/posts/hawaii-state-capitol-father-damien-960.jpg',
      alt: 'Father Damien statue in front of the Hawaii State Capitol, Honolulu. Public domain.' },
    { match: 'Palm_Beach_Qld_Surf_Life_Saving_Club', src: '/assets/posts/banzai-beach-960.jpg',
      alt: 'Banzai Beach on the North Shore of Oahu, with surf rolling in. CC0.' },
    { match: 'Diamond_Head_Volcanic_Cone', src: '/assets/posts/diamond-head-point-panic-960.jpg',
      alt: 'Diamond Head seen from Point Panic on the South Shore of Oahu. CC0.' }
  ];
  function swap(img) {
    if (!img || img.nodeName !== 'IMG') return;
    var src = img.getAttribute('src') || '';
    if (src.indexOf('wikimedia.org') === -1) return;
    for (var i = 0; i < MAP.length; i++) {
      if (src.indexOf(MAP[i].match) !== -1) {
        /* factory-featured.js removes post images whose src is not an absolute URL.
           On https this is https://808chat.com/assets/posts/... */
        img.setAttribute('src', root.location.origin + MAP[i].src);
        img.setAttribute('alt', MAP[i].alt);
        if (img.hasAttribute('srcset')) img.removeAttribute('srcset');
        return;
      }
    }
  }
  function scan(node) {
    if (!node) return;
    if (node.nodeName === 'IMG') { swap(node); return; }
    if (node.querySelectorAll) {
      var imgs = node.querySelectorAll('img');
      for (var i = 0; i < imgs.length; i++) swap(imgs[i]);
    }
  }
  if (root.MutationObserver) {
    new root.MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === 'attributes') swap(r.target);
        for (var k = 0; k < r.addedNodes.length; k++) scan(r.addedNodes[k]);
      }
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  }
  function run() { scan(document); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})(typeof window !== 'undefined' ? window : this);
