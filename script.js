// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close menu when link is clicked
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth scroll to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {
            nombre: document.querySelector('input[placeholder="Tu nombre"]').value,
            email: document.querySelector('input[placeholder="Tu email"]').value,
            telefono: document.querySelector('input[placeholder="Teléfono (opcional)"]').value,
            mensaje: document.querySelector('textarea[placeholder="Tu mensaje"]').value
        };
        
        // Show success message
        alert('¡Gracias por tu mensaje! Nos pondremos en contacto pronto.');
        
        // Reset form
        contactForm.reset();
    });
}

// Add active class to navigation items on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active-nav');
        if (item.getAttribute('href').slice(1) === current) {
            item.classList.add('active-nav');
        }
    });
});

// Add styles for active nav items
const style = document.createElement('style');
style.innerHTML = `
    .nav-links a.active-nav {
        color: var(--primary-color) !important;
        border-bottom: 2px solid var(--primary-color);
        padding-bottom: 0.5rem;
    }
`;
document.head.appendChild(style);