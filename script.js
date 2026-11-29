// Header scroll effect
const header = document.getElementById('main-header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Simple alert for sign-in and download buttons for demonstration
document.getElementById('signin-btn').addEventListener('click', () => {
    alert('Sign in functionality would open a modal here.');
});

const downloadButtons = document.querySelectorAll('.btn-download');
downloadButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default if it was a link
        alert('Initiating premium 4K download...');
    });
});

// Call to action buttons scroll
document.getElementById('explore-btn').addEventListener('click', () => {
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('trending-btn').addEventListener('click', () => {
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
    // Also set filter to popular
    document.querySelector('.filter-btn[data-category="popular"]').click();
});

// Filtering logic
const wallpaperCards = document.querySelectorAll('.wallpaper-card');
const navLinks = document.querySelectorAll('.nav-links a');
const filterBtns = document.querySelectorAll('.filter-btn');

function filterWallpapers(category) {
    wallpaperCards.forEach(card => {
        const categories = card.dataset.category.split(' ');
        if (category === 'all' || categories.includes(category)) {
            card.style.display = 'block';
            // Add a small animation effect
            card.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
            card.style.display = 'none';
        }
    });
}

// Nav links filtering
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all
        navLinks.forEach(l => l.classList.remove('active'));
        filterBtns.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked
        link.classList.add('active');
        
        const category = link.dataset.category;
        filterWallpapers(category);
        
        // Scroll to gallery if not at top
        document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
    });
});

// Filter buttons filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all filters and navs
        filterBtns.forEach(b => b.classList.remove('active'));
        navLinks.forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked
        btn.classList.add('active');
        
        const category = btn.dataset.category;
        filterWallpapers(category);
    });
});

// Add CSS keyframes for fade in animation dynamically
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);
