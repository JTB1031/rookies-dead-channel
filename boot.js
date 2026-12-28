/* Boot screen: plays on the first page you land on, then stays out of the way
   for the rest of the session. Uses sessionStorage so a reader isn't forced
   through the animation every time they click a link. */

(function(){
  var boot = document.getElementById('boot');
  if(!boot) return;

  var dismissed = false;

  function dismiss(){
    if(dismissed) return;
    dismissed = true;
    boot.classList.add('done');
    try { sessionStorage.setItem('rdc_booted','1'); } catch(e) {}
  }

  var seen = false;
  try { seen = sessionStorage.getItem('rdc_booted') === '1'; } catch(e) {}

  if(seen){
    boot.classList.add('done');
    return;
  }

  var timer = setTimeout(dismiss, 3600);
  boot.addEventListener('click', function(){ clearTimeout(timer); dismiss(); });
  boot.addEventListener('keydown', function(e){
    if(e.key === 'Enter' || e.key === ' ' || e.key === 'Escape'){
      clearTimeout(timer);
      dismiss();
    }
  });
})();
