// Smooth Scroll
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});

// Skill Animation
window.addEventListener('scroll', () => {
    const skills = document.querySelectorAll('.progress-bar');
    skills.forEach(skill => {
        const position = skill.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if (position < screenPosition) {
            skill.style.width = skill.getAttribute('data-progress');
        }
    });
});