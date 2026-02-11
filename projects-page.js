// Projects Page JavaScript

// Add scroll animations for project cards
const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            projectObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        projectObserver.observe(card);
    });
});
