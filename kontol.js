// script.js - ARSENA LUCIENDRA

// ==================== CUSTOM CURSOR ====================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    cursorFollower.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
});

// Hover effect on interactive elements
document.querySelectorAll('a, button, .contact-detail, .hamburger-btn, .rating-stars i').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2)';
        cursorFollower.style.transform = 'scale(1.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
    });
});

// ==================== HAMBURGER MENU ====================
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburgerBtn.contains(e.target) && !navMenu.contains(e.target)) {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Close menu when clicking a link
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==================== REAL-TIME DATE & TIME ====================
function updateDateTime() {
    const now = new Date();
    
    // Time
    const timeOptions = { 
        timeZone: 'Asia/Jakarta', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false 
    };
    const time = now.toLocaleTimeString('id-ID', timeOptions);
    
    // Date
    const dateOptions = { 
        timeZone: 'Asia/Jakarta',
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    };
    const date = now.toLocaleDateString('id-ID', dateOptions);
    
    document.getElementById('time').innerHTML = `${time} WIB`;
    document.getElementById('date').innerHTML = date;
}

updateDateTime();
setInterval(updateDateTime, 1000);

// ==================== STAR RATING SYSTEM ====================
const ratingStars = document.querySelectorAll('#ratingStars i');
const ratingInput = document.getElementById('ratingValue');
let currentRating = 5;

function updateStars(rating) {
    ratingStars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('far');
            star.classList.add('fas', 'active');
        } else {
            star.classList.remove('fas', 'active');
            star.classList.add('far');
        }
    });
}

ratingStars.forEach(star => {
    star.addEventListener('mouseenter', () => {
        const rating = parseInt(star.getAttribute('data-rating'));
        updateStars(rating);
    });
    
    star.addEventListener('mouseleave', () => {
        updateStars(currentRating);
    });
    
    star.addEventListener('click', () => {
        currentRating = parseInt(star.getAttribute('data-rating'));
        ratingInput.value = currentRating;
        updateStars(currentRating);
    });
});

// Initialize stars
updateStars(5);

// ==================== TESTIMONIALS SYSTEM ====================
const testimonialsGrid = document.getElementById('testimonialsGrid');
const testimonialForm = document.getElementById('testimonialForm');

// Load testimonials from localStorage
function loadTestimonials() {
    const testimonials = JSON.parse(localStorage.getItem('testimonials')) || [];
    
    if (testimonials.length === 0) {
        testimonialsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px; background: #121214; border-radius: 30px; border: 1px solid #27272a;">
                <i class="fas fa-comment-slash" style="font-size: 50px; color: #3b82f6; margin-bottom: 20px;"></i>
                <h3 style="color: #fafafa; margin-bottom: 10px;">Belum Ada Komentar</h3>
                <p style="color: #a1a1aa;">Jadilah yang pertama memberikan testimonial!</p>
            </div>
        `;
    } else {
        testimonialsGrid.innerHTML = testimonials.map(t => `
            <div class="testimonial-card">
                <div class="testimonial-header">
                    <div class="testimonial-name">${t.name}</div>
                    <div class="testimonial-rating">
                        ${Array(5).fill().map((_, i) => 
                            `<i class="${i < t.rating ? 'fas' : 'far'} fa-star"></i>`
                        ).join('')}
                    </div>
                </div>
                <div class="testimonial-text">"${t.comment}"</div>
                <div class="testimonial-date">${t.date}</div>
            </div>
        `).join('');
    }
}

// Add new testimonial
testimonialForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('reviewerName').value;
    const rating = parseInt(document.getElementById('ratingValue').value);
    const comment = document.getElementById('reviewerComment').value;
    
    if (!name || !comment) {
        alert('Harap isi semua field!');
        return;
    }
    
    const newTestimonial = {
        name: name,
        rating: rating,
        comment: comment,
        date: new Date().toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        })
    };
    
    // Get existing testimonials
    const testimonials = JSON.parse(localStorage.getItem('testimonials')) || [];
    
    // Add new testimonial
    testimonials.unshift(newTestimonial);
    
    // Save to localStorage
    localStorage.setItem('testimonials', JSON.stringify(testimonials));
    
    // Refresh display
    loadTestimonials();
    
    // Reset form
    testimonialForm.reset();
    currentRating = 5;
    ratingInput.value = 5;
    updateStars(5);
    
    // Show success message
    alert('Komentar berhasil ditambahkan! Terima kasih atas feedback Anda.');
});

// Load testimonials on page load
loadTestimonials();

// ==================== NAVBAR SCROLL EFFECT ====================
window.addEventListener('scroll', () => {
    const topBar = document.querySelector('.top-bar');
    
    if (window.scrollY > 50) {
        topBar.style.background = 'rgba(18, 18, 20, 0.95)';
    } else {
        topBar.style.background = 'rgba(18, 18, 20, 0.8)';
    }
});

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate__animated', 'animate__fadeInUp');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .project-card, .contact-info').forEach(el => {
    observer.observe(el);
});