// ---------- intro ----------
const intro = document.getElementById('intro');
const skip = document.getElementById('skipIntro');

function closeIntro() {
  if (!intro || intro.classList.contains('done')) return;
  intro.classList.add('done');
  try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
  document.body.style.overflow = '';
}

if (intro) {
  let seen = false;
  try { seen = sessionStorage.getItem('introSeen') === '1'; } catch (e) {}
  if (location.search.indexOf('nointro') > -1) seen = true;
  if (seen) {
    intro.classList.add('done');
  } else {
    document.body.style.overflow = 'hidden';
    setTimeout(closeIntro, 2500);
    skip.addEventListener('click', closeIntro);
  }
}

// ---------- reveal on scroll ----------
const revealables = document.querySelectorAll(
  '.project, .timeline li, .about-cols p, .about-lead, .numbers, .stack-col, .stack-title, .contact h2, .contact-sub, .contact-grid, .more-builds'
);
revealables.forEach((el) => el.classList.add('reveal'));

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  },
  { rootMargin: '0px 0px -10% 0px', threshold: 0.06 }
);
revealables.forEach((el) => io.observe(el));

// ---------- topbar: dark sections + active link ----------
const topbar = document.getElementById('topbar');
const darkZones = document.querySelectorAll('.stack, .divider, .contact, footer');

function paintTopbar() {
  const x = window.innerWidth / 2;
  const stack = document.elementsFromPoint(x, 34) || [];
  const overDark = stack.some(
    (el) => el !== topbar && !topbar.contains(el) && el.closest && el.closest('.dark, .divider, footer')
  );
  topbar.classList.toggle('on-dark', overDark);
}
window.addEventListener('scroll', paintTopbar, { passive: true });
paintTopbar();

const navLinks = [...document.querySelectorAll('.topbar nav a')];
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

const navIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    });
  },
  { rootMargin: '-45% 0px -45% 0px' }
);
sections.forEach((s) => navIO.observe(s));

// ---------- gentle parallax on the portrait ----------
const orb = document.querySelector('.orb');
if (orb && window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener(
    'mousemove',
    (e) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * 18;
      const dy = (e.clientY / window.innerHeight - 0.5) * 18;
      orb.style.transform = `translate(${dx}px, ${dy}px)`;
    },
    { passive: true }
  );
}

// ---------- footer year ----------
const year = new Date().getFullYear();
document.querySelectorAll('footer p').forEach((el) => {
  el.textContent = el.textContent.replace(/\b2026\b/, year);
});
