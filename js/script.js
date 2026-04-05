$(document).ready(function() {
    "use strict";

    // Smooth Scroll Offset
    $('.nav-link').on('click', function(e) {
        if (this.hash !== "") {
            e.preventDefault();
            const hash = this.hash;
            const navHeight = $('.navbar').outerHeight();
            
            $('html, body').animate({
                scrollTop: $(hash).offset().top - navHeight
            }, 800);
        }
    });

    // Reveal Animations on Scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section, .card, header h1, header p').forEach(el => {
        observer.observe(el);
    });

    // Form Feedback Simulation
    $('form').on('submit', function(e) {
        e.preventDefault();
        const btn = $(this).find('button');
        const originalText = btn.html();
        
        btn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2"></span> Transmitting...');
        
        setTimeout(() => {
            btn.html('<i class="bi bi-check-circle me-2"></i> Transmission Received');
            btn.removeClass('btn-primary').addClass('btn-success');
            
            setTimeout(() => {
                btn.prop('disabled', false).html(originalText).removeClass('btn-success').addClass('btn-primary');
                this.reset();
            }, 3000);
        }, 2000);
    });

    // Navbar Scroll Effect
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 50) {
            $('.navbar').addClass('shadow-sm').css('padding', '0.5rem 0');
        } else {
            $('.navbar').removeClass('shadow-sm').css('padding', '1rem 0');
        }
    });

    // Tooltip Init
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});