// Skills Page Specific JavaScript

// Animate skill cards on scroll
const skillCards = document.querySelectorAll('.skill-card');

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 50);
            skillObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

skillCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    skillObserver.observe(card);
});

// Philosophy card animation
const philosophyCard = document.querySelector('.philosophy-card');
if (philosophyCard) {
    philosophyCard.style.opacity = '0';
    philosophyCard.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        philosophyCard.style.transition = 'all 0.8s ease';
        philosophyCard.style.opacity = '1';
        philosophyCard.style.transform = 'translateY(0)';
    }, 200);
}

// Add ripple effect on skill card click
skillCards.forEach(card => {
    card.addEventListener('click', function(e) {
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(0, 128, 128, 0.5)';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.pointerEvents = 'none';
        
        const rect = this.getBoundingClientRect();
        ripple.style.left = e.clientX - rect.left - 10 + 'px';
        ripple.style.top = e.clientY - rect.top - 10 + 'px';
        
        this.appendChild(ripple);
        
        ripple.animate([
            { transform: 'scale(0)', opacity: 1 },
            { transform: 'scale(10)', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        });
        
        setTimeout(() => ripple.remove(), 600);
    });
});
