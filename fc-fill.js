(function(){
  var C = window.FC || {};
  function fill(){
    document.querySelectorAll('[data-fc]').forEach(function(el){
      var k = el.getAttribute('data-fc'), v = C[k];
      if (k === 'emailLink') {
        if (C.email) { el.innerHTML = '<a href="mailto:'+C.email+'">'+C.email+'</a>'; return; }
        el.innerHTML = '<a href="'+C.contactForm+'" target="_blank" rel="noopener">contact form</a>'; return;
      }
      if (v) { el.textContent = v; el.classList.remove('fc-missing'); }
      else { el.textContent = '[TO COMPLETE / À COMPLÉTER]'; el.classList.add('fc-missing'); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
})();
