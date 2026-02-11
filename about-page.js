// About Page JavaScript

// Generate GitHub-style contribution graph matching exact pattern from image
function generateContributionGraph() {
    const grid = document.getElementById('contributionGrid');
    if (!grid) return;
    
    // Create exact pattern based on the image
    // 52 weeks * 7 days = 364 cells
    // Mapping: 0 = no activity, 2 = light green, 3 = medium green, 4 = dark green
    
    // Initialize all cells as level 0 (no activity)
    const pattern = new Array(364).fill(0);
    
    // Helper function to set contribution at specific week and day
    // week: 0-51, day: 0-6 (0=Mon, 2=Wed, 4=Fri, 6=Sun)
    const setContribution = (week, day, level) => {
        const index = week * 7 + day;
        if (index < 364) pattern[index] = level;
    };
    
    // Sep contributions (weeks 28-31)
    setContribution(28, 3, 2); // Wed
    setContribution(28, 4, 3); // Thu
    setContribution(28, 5, 3); // Fri
    
    // Oct contributions (weeks 32-35)
    setContribution(32, 2, 2); // Wed
    setContribution(33, 3, 3); // Thu
    setContribution(33, 4, 2); // Fri
    setContribution(34, 2, 2); // Wed
    setContribution(34, 4, 3); // Fri
    setContribution(35, 4, 2); // Fri
    
    // Nov contributions (weeks 36-39)
    setContribution(36, 3, 3); // Thu
    setContribution(37, 2, 2); // Wed
    setContribution(38, 4, 3); // Fri
    
    // Dec contributions (weeks 40-43) - Peak activity
    setContribution(40, 0, 4); // Mon - dark green
    setContribution(41, 1, 3); // Tue
    setContribution(41, 2, 4); // Wed - dark green
    setContribution(41, 3, 3); // Thu
    setContribution(42, 2, 3); // Wed
    setContribution(42, 4, 2); // Fri
    setContribution(43, 1, 3); // Tue
    
    // Jan contributions (weeks 44-47)
    setContribution(44, 0, 2); // Mon
    setContribution(44, 3, 3); // Thu
    setContribution(45, 2, 4); // Wed - dark green
    setContribution(45, 4, 3); // Fri
    setContribution(46, 1, 3); // Tue
    setContribution(46, 3, 2); // Thu
    
    // Feb contributions (weeks 48-51)
    setContribution(48, 1, 4); // Tue - dark green
    setContribution(48, 2, 4); // Wed - dark green
    
    // Create cells with the exact pattern
    pattern.forEach((level, index) => {
        const cell = document.createElement('div');
        cell.className = 'contribution-cell';
        cell.classList.add(`level-${level}`);
        
        // Add tooltip on hover
        const contributions = level === 0 ? 0 : level;
        cell.title = `${contributions} contribution${contributions !== 1 ? 's' : ''}`;
        
        grid.appendChild(cell);
    });
}

// Animate contribution cells on scroll
const contributionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const cells = entry.target.querySelectorAll('.contribution-cell');
            cells.forEach((cell, index) => {
                setTimeout(() => {
                    cell.style.opacity = '0';
                    cell.style.animation = 'fadeIn 0.3s ease forwards';
                }, index * 2);
            });
            contributionObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    generateContributionGraph();
    
    const contributionGrid = document.getElementById('contributionGrid');
    if (contributionGrid) {
        contributionObserver.observe(contributionGrid);
    }
});

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.8);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);
