// Initialize Lucide Icons
lucide.createIcons();

// Theme Toggler
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    body.setAttribute('data-theme', newTheme);

    // Update Icon
    if (newTheme === 'light') {
        themeToggle.innerHTML = '<i data-lucide="sun"></i>';
    } else {
        themeToggle.innerHTML = '<i data-lucide="moon"></i>';
    }
    lucide.createIcons();
});

// Scroll Reveal Observer
const observerOptions = {
    threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Typing Effect
const textElement = document.getElementById('typing-text');
const originalText = textElement.innerText;
textElement.innerText = '';

let i = 0;
function typeWriter() {
    if (i < originalText.length) {
        textElement.innerHTML += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

// Start typing after a short delay
setTimeout(typeWriter, 800);

// Mouse Parallax for Hero
document.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 768) return;

    const hero = document.querySelector('.hero-content');
    const x = (window.innerWidth - e.pageX * 2) / 100;
    const y = (window.innerHeight - e.pageY * 2) / 100;

    hero.style.transform = `translateX(${x}px) translateY(${y}px)`;
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
