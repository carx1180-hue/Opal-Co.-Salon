// Menu toggle
    const menuBtn = document.getElementById('menuBtn');
    const navsheet = document.getElementById('navsheet');
    menuBtn.addEventListener('click', ()=>{
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      if(navsheet.style.display === 'block'){navsheet.style.display='none';navsheet.setAttribute('aria-hidden','true')}else{navsheet.style.display='block';navsheet.setAttribute('aria-hidden','false')}
    });

    // Offers manual carousel (non-animated)
    const slides = Array.from(document.querySelectorAll('.offer-slide'));
    let current = 0;
    function show(idx){
      slides.forEach(s=>s.classList.remove('active'));
      slides[idx].classList.add('active');
    }
    document.getElementById('prevOffer').addEventListener('click', ()=>{current = (current-1+slides.length)%slides.length; show(current)});
    document.getElementById('nextOffer').addEventListener('click', ()=>{current = (current+1)%slides.length; show(current)});

    // Simple accessibility: close nav on outside click
    document.addEventListener('click', (e)=>{
      if(!navsheet.contains(e.target) && !menuBtn.contains(e.target) && navsheet.style.display === 'block'){
        navsheet.style.display='none';navsheet.setAttribute('aria-hidden','true');menuBtn.setAttribute('aria-expanded','false')
      }
    });