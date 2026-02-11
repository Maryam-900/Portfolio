// Experience Page JavaScript

// Add scroll animations for timeline items
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            timelineObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
});
