
    /* ── NAV SCROLL ── */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    /* ── TYPEWRITER ── */
    const lines = [
      'Full-Stack Developer (MERN)',
      'AI & Robotics Student',
      'Data Science Enthusiast',
      'Smart India Hackathon — Team Lead',
    ];
    let li = 0, ci = 0, deleting = false;
    const el = document.getElementById('typewriter');

    function type() {
      const cur = lines[li];
      if (!deleting) {
        el.textContent = cur.slice(0, ++ci);
        if (ci === cur.length) { deleting = true; return setTimeout(type, 1800); }
      } else {
        el.textContent = cur.slice(0, --ci);
        if (ci === 0) { deleting = false; li = (li + 1) % lines.length; }
      }
      setTimeout(type, deleting ? 45 : 70);
    }
    type();

    /* ── FADE IN ON SCROLL ── */
    const faders = document.querySelectorAll('.fade-in');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = (i % 3) * 0.1 + 's';
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    faders.forEach(f => obs.observe(f));

    /* ── COPY EMAIL ── */
    function copyEmail(el) {
      navigator.clipboard.writeText('ypratapsingh167@gmail.com').then(() => {
        const msg = document.getElementById('copy-msg');
        msg.style.opacity = '1';
        setTimeout(() => msg.style.opacity = '0', 2000);
      });
    }
  