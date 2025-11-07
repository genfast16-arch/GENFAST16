// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Transparent Navbar Scroll Logic ---
    
    const nav = document.getElementById('main-nav');
    
    // Function to add/remove 'scrolled' class
    const handleScroll = () => {
        // If user scrolls more than 50px down
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);


    // --- 2. Mobile Hamburger Menu Logic ---
    
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            // Toggle the 'active' class on the nav-menu
            navMenu.classList.toggle('active');
            
            // Optional: Toggle icon (from bars to an 'X' and back)
            const icon = menuToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

});