// ─── Scroll Reveal ───
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ─── Category Pills ───
document.querySelectorAll('.cat-pill').forEach(pill => {
  pill.addEventListener('click', (e) => {
    // Only toggle active class if it's not a real link
    if (pill.getAttribute('href') === '#' || !pill.getAttribute('href')) {
      e.preventDefault();
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    }
  });
});

// ─── Mobile Menu Toggle ───
const toggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// ─── Parallax Blobs (homepage only) ───
const blob1 = document.querySelector('.blob-1');
const blob2 = document.querySelector('.blob-2');
if (blob1 && blob2) {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    blob1.style.transform = `translate(${x}px, ${y}px)`;
    blob2.style.transform = `translate(${-x}px, ${-y}px)`;
  });
}
