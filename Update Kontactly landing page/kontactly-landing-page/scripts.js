document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        faqItem.classList.toggle('open');
        button.classList.toggle('active');

        // Toggle the arrow icon between ▼ and ^
        button.querySelector('.icon').textContent =
            button.classList.contains('active') ? '▲' : '▼';
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".kontactly-support-section");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    section.classList.add("animate"); // Add animation class
                }
            });
        },
        { threshold: 0.1 } // Trigger when 50% of the section is visible
    );

    observer.observe(section);
});
