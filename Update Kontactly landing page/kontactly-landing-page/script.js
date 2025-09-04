const menuToggle = document.getElementById('mobile-menu');
const menu = document.getElementById('menu');

menuToggle.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// For animation


const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        console.log(entry);
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
        else {
            entry.target.classList.remove('.show');
        }
    });
});

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));




// For brand


$(document).ready(function () {
    $('.customer-logos').slick({
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1500,
        arrows: false,
        dots: false,
        pauseOnHover: false,
        responsive: [{
            breakpoint: 768,
            settings: {
                slidesToShow: 4
            }
        }, {
            breakpoint: 520,
            settings: {
                slidesToShow: 3
            }
        }]
    });
});


document.addEventListener("DOMContentLoaded", function () {
    const logos = document.querySelectorAll(".logo-container img");
    let index = 0; // Start with the first logo

    function showLogos() {
        // Fade out all logos
        logos.forEach((logo) => {
            logo.style.opacity = 0; // Hide all logos
        });

        // Fade in the current logo
        logos[index].style.opacity = 1; // Show current logo

        // Update index for the next logo
        index = (index + 1) % logos.length; // Loop back to the first logo
    }

    setInterval(showLogos, 4000); // Call showLogos every 2 seconds
    showLogos(); // Show the first logo immediately
});
document.addEventListener('DOMContentLoaded', function () {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.question');

        question.addEventListener('click', () => {
            // Hide all answers except the one clicked
            faqItems.forEach(i => {
                if (i !== item) {
                    i.classList.remove('active');
                }
            });

            // Toggle the current answer
            item.classList.toggle('active');
        });
    });
});
document.querySelectorAll('.question').forEach(button => {
    button.addEventListener('click', function () {
        const faqItem = this.closest('.faq-item'); // Get the closest parent .faq-item

        // Toggle the 'active' class to show/hide the answer
        faqItem.classList.toggle('active');
    });
});
