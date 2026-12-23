(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const onScroll = () => { if (header) header.classList.toggle('scrolled', window.scrollY > 40); };
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.textContent='☰';
    }));
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
  }), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const form = document.querySelector('#lead-form');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [
      'Hello APEX FREIGHT LOGISTICS, I would like to make a business enquiry.',
      `Full Name: ${data.get('name')}`,
      `Company Name: ${data.get('company') || 'Not provided'}`,
      `Phone Number: ${data.get('phone')}`,
      `Email Address: ${data.get('email') || 'Not provided'}`,
      `Service Interested In: ${data.get('service')}`,
      `Message: ${data.get('message')}`
    ];
    const url = 'https://wa.me/923054638102?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
    const notice = document.querySelector('.notice');
    if (notice) { notice.textContent = 'Your enquiry has been prepared in WhatsApp. Please review and press Send there to submit it.'; notice.classList.add('show'); }
  });
})();