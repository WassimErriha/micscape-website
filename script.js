// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.feature, .step');
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial styles for animation
document.addEventListener('DOMContentLoaded', () => {
    const features = document.querySelectorAll('.feature');
    const steps = document.querySelectorAll('.step');
    
    features.forEach(feature => {
        feature.style.opacity = '0';
        feature.style.transform = 'translateY(20px)';
        feature.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });
    
    steps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(20px)';
        step.style.transition = `opacity 0.6s ease-out ${index * 0.2}s, transform 0.6s ease-out ${index * 0.2}s`;
    });
    
    // Initial check in case elements are already in view
    setTimeout(animateOnScroll, 100);
});

// Add scroll event listener
window.addEventListener('scroll', animateOnScroll);

// Google Play Store button hover effect
const playButton = document.querySelector('.cta-button');
if (playButton) {
    playButton.addEventListener('mouseover', () => {
        playButton.style.transform = 'translateY(-2px)';
        playButton.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    });
    
    playButton.addEventListener('mouseout', () => {
        playButton.style.transform = 'translateY(0)';
        playButton.style.boxShadow = 'none';
    });
}

// Add animation to app preview on hover
const appPreview = document.querySelector('.app-preview');
if (appPreview) {
    appPreview.addEventListener('mouseenter', () => {
        appPreview.style.transform = 'perspective(1000px) rotateY(0deg)';
    });
    
    appPreview.addEventListener('mouseleave', () => {
        appPreview.style.transform = 'perspective(1000px) rotateY(-10deg)';
    });
}
