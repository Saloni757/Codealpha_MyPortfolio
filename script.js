// Dark Mode Toggle
const toggleBtn = document.getElementById('darkModeToggle');

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if(document.body.classList.contains('dark-mode')) {
    toggleBtn.textContent = '☀ Light Mode';
  } else {
    toggleBtn.textContent = '🌙 Dark Mode';
  }
});

// Smooth scroll with sticky navbar offset
const navLinks = document.querySelectorAll('nav a');
const header = document.querySelector('header');
const headerHeight = header.offsetHeight;

navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    const sectionPosition = targetSection.offsetTop - headerHeight;

    window.scrollTo({
      top: sectionPosition,
      behavior: 'smooth'
    });
  });
});

// Fade-in Scroll Animations
const faders = document.querySelectorAll('.fade-in');
const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');

      // Optional: Unobserve after first reveal
      observer.unobserve(entry.target);
    }
  });
}, appearOptions);

// Observe all fade-in elements
faders.forEach(fader => appearOnScroll.observe(fader));

// Staggered animation for project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.2}s`; // 0.2s interval
});