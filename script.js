// Espera a que Anime.js esté listo
    window.addEventListener('DOMContentLoaded', () => {
      const links = document.querySelectorAll('.links a');
      const menu = document.getElementById('menuLinks');
      const btn  = document.querySelector('.menu-btn');

      // Animación de entrada del menú
      anime({
        targets: links,
        translateY: [-12, 0],
        opacity: [0, 1],
        delay: anime.stagger(60, {start: 200}),
        easing: 'easeOutQuad',
        duration: 600
      });

      // Toggle menú móvil
      btn.addEventListener('click', () => {
        const open = menu.classList.toggle('open');
        btn.setAttribute('aria-expanded', open);
        if(open){
          anime({targets: '.links.open a', translateX: [-10,0], opacity:[0,1], delay: anime.stagger(70), duration: 300, easing:'easeOutSine'});
        }
      });

      // Resaltar link activo según scroll
      const sections = ['inicio','sobre-nosotros','contacto','precios'].map(id => document.getElementById(id));
      const setActive = () => {
        const y = window.scrollY + 120;
        let current = sections[0].id;
        for(const sec of sections){ if(y >= sec.offsetTop) current = sec.id; }
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
      };
      setActive();
      window.addEventListener('scroll', setActive, {passive:true});

      // IntersectionObserver para animar galería y precios cuando aparezcan
      const once = { threshold: 0.15 };
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if(entry.isIntersecting){
            if(entry.target.classList.contains('gallery')){
              const imgs = entry.target.querySelectorAll('img');
              anime({targets: imgs, opacity:[0,1], translateY:[20,0], scale:[.98,1], delay: anime.stagger(80), duration: 500, easing:'easeOutCubic'});
              io.unobserve(entry.target);
            }
            if(entry.target.classList.contains('prices')){
              // Animación de tarjetas
              anime({targets: '.price-card', opacity:[0,1], translateY:[24,0], scale:[.98,1], delay: anime.stagger(120), duration: 600, easing:'easeOutQuint'});
              // Contador de precios (formato COP)
              document.querySelectorAll('.price-value').forEach(el => {
                const target = parseInt(el.dataset.target, 10) || 0;
                anime({
                  targets: el,
                  innerHTML: [0, target],
                  round: 1,
                  easing: 'easeOutExpo',
                  duration: 1800,
                  update: (anim) => {
                    const val = anim.animations[0].currentValue;
                    el.textContent = new Intl.NumberFormat('es-CO', {style:'currency', currency:'COP', maximumFractionDigits:0}).format(val);
                  }
                });
              });
              io.unobserve(entry.target);
            }
          }
        });
      }, once);

      const gallery = document.querySelector('.gallery');
      const prices  = document.querySelector('.prices');
      if(gallery) io.observe(gallery);
      if(prices)  io.observe(prices);

      // Suave realce al hacer clic en un enlace del menú (pequeño destello en la sección)
      document.querySelectorAll('[data-link]').forEach(a => {
        a.addEventListener('click', () => {
          const id = a.getAttribute('href').slice(1);
          const el = document.getElementById(id);
          if(!el) return;
          const flash = document.createElement('span');
          flash.style.position='absolute';
          flash.style.inset='0';
          flash.style.pointerEvents='none';
          flash.style.background='radial-gradient(600px 200px at 50% 0%, rgba(138,43,226,.12), transparent 70%)';
          flash.style.opacity='0';
          el.style.position='relative';
          el.appendChild(flash);
          anime({targets: flash, opacity:[0,1], duration:250, easing:'easeOutSine', complete:()=>{
            anime({targets: flash, opacity:[1,0], duration:600, easing:'easeOutQuad', complete:()=>flash.remove()})
          }});
        });
      });
    });

    // Entrada de las tarjetas con efecto "stagger"
anime({
  targets: '.service-card',
  translateY: [100, 0],
  opacity: [0, 1],
  delay: anime.stagger(250, {start: 500}),
  easing: 'easeOutExpo',
  duration: 1200
});

// Animación de los iconos con rebote infinito
anime({
  targets: '.service-card .icon',
  scale: [
    { value: 1, duration: 500 },
    { value: 1.15, duration: 500 }
  ],
  direction: 'alternate',
  loop: true,
  easing: 'easeInOutSine',
  delay: anime.stagger(300)
});










    

     

 


