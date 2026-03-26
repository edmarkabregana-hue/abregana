// ===== Navigation Menu Toggle =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== Sticky Navigation =====
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===== Scroll Animation =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// ===== Skill Bars Animation =====
const skillBars = document.querySelectorAll('.skill-progress');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.style.width;
            entry.target.style.width = '0';
            setTimeout(() => {
                entry.target.style.width = width;
            }, 200);
            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

// ===== Contact Form Submission =====
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;
    
    // Simple validation
    if (name && email && message) {
        // Show success message
        alert('Thank you for your message! I will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    } else {
        alert('Please fill in all fields.');
    }
});

// ===== Smooth Scroll Enhancement =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Typing Effect for Home Section =====
const subtitle = document.querySelector('.subtitle');
const text = subtitle.textContent;
subtitle.textContent = '';

let i = 0;
function typeWriter() {
    if (i < text.length) {
        subtitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

// Start typing effect after page loads
window.addEventListener('load', () => {
    setTimeout(typeWriter, 500);
});

// ===== Project Cards Hover Effect =====
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// ===== Add Active Class to Current Section =====
const navLinksArray = Array.from(navLinks);

function setActiveLink() {
    const fromTop = window.scrollY + 100;

    navLinksArray.forEach(link => {
        const section = document.querySelector(link.hash);

        if (
            section.offsetTop <= fromTop &&
            section.offsetTop + section.offsetHeight > fromTop
        ) {
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = 'var(--text-color)';
        }
    });
}

window.addEventListener('scroll', setActiveLink);

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to all sections
    sections.forEach((section, index) => {
        section.style.animationDelay = `${index * 0.1}s`;
    });
    
    console.log('Portfolio website loaded successfully!');
});

// ===== CV Download with jsPDF =====
const downloadCVBtn = document.getElementById('downloadCVBtn');

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-family: 'Poppins', sans-serif;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

downloadCVBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    
    // Show loading notification
    showNotification('Preparing your CV... ⏳');
    
    // Use jsPDF library to create PDF
    if (typeof window.jspdf === 'undefined') {
        // Load jsPDF library
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
        document.head.appendChild(script);
        
        script.onload = () => {
            generatePDF();
        };
    } else {
        generatePDF();
    }
});

function generatePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    let yPos = 20;
    
    // Add profile image
    const img = new Image();
    img.src = 'pic/sarge.jpg';
    img.onload = function() {
        // Draw rounded square background
        doc.setFillColor(240, 240, 240);
        doc.roundedRect(155, 15, 35, 35, 3, 3, 'F');
        
        // Add image
        doc.addImage(img, 'JPEG', 157, 17, 31, 31, '', 'FAST');
        
        // Draw border
        doc.setDrawColor(37, 99, 235);
        doc.setLineWidth(1.5);
        doc.roundedRect(155, 15, 35, 35, 3, 3, 'S');
        
        // Continue with rest of PDF
        continuePDF();
    };
    
    function continuePDF() {
        // Header
        doc.setFontSize(28);
        doc.setTextColor(37, 99, 235);
        doc.text('EDMARK ABREGANA', 20, yPos);
        
        yPos += 8;
        doc.setLineWidth(0.5);
        doc.setDrawColor(37, 99, 235);
        doc.line(20, yPos, 140, yPos);
        
        yPos += 10;
        
        // Contact Info
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text('Age: 22 years old', 20, yPos);
        yPos += 6;
        doc.text('Email: abreganaedmark@gmail.com', 20, yPos);
        yPos += 6;
        doc.text('Location: Mabunga, Bansalan, Davao del Sur', 20, yPos);
        
        yPos += 12;
        
        // Objective
        doc.setFontSize(14);
        doc.setTextColor(37, 99, 235);
        doc.text('OBJECTIVE', 20, yPos);
        yPos += 2;
        doc.setLineWidth(0.3);
        doc.setDrawColor(37, 99, 235);
        doc.line(20, yPos, 60, yPos);
        yPos += 6;
        
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        const objectiveText = 'Diploma in Information Technology student passionate about crafting creative and functional websites that bring ideas to life. Motivated to grow my career as a front-end developer while continuously learning modern web technologies.';
        const objectiveLines = doc.splitTextToSize(objectiveText, 170);
        doc.text(objectiveLines, 20, yPos);
        yPos += objectiveLines.length * 5 + 8;
        
        // Education
        doc.setFontSize(14);
        doc.setTextColor(37, 99, 235);
        doc.text('EDUCATION', 20, yPos);
        yPos += 2;
        doc.line(20, yPos, 60, yPos);
        yPos += 6;
        
        // First Education Entry - College
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'bold');
        doc.text('Davao del Sur State College', 20, yPos);
        yPos += 6;
        doc.setFont(undefined, 'normal');
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text('Diploma in Information Technology', 20, yPos);
        yPos += 5;
        doc.text('2025 - Present', 20, yPos);
        yPos += 6;
        const collegeText = 'Currently pursuing a diploma in Information Technology, expanding knowledge in advanced web development, database management, and software engineering principles.';
        const collegeLines = doc.splitTextToSize(collegeText, 170);
        doc.text(collegeLines, 20, yPos);
        yPos += collegeLines.length * 5 + 10;
        
        // Second Education Entry - Senior High School
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'bold');
        doc.text('Mabuhay National High School', 20, yPos);
        yPos += 6;
        doc.setFont(undefined, 'normal');
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text('ICT - Information and Communications Technology', 20, yPos);
        yPos += 5;
        doc.text('2024 - Present', 20, yPos);
        yPos += 6;
        const eduText = 'Completed senior high education focused on technology and web development fundamentals. Gained practical skills in HTML, CSS, JavaScript, and design.';
        const eduLines = doc.splitTextToSize(eduText, 170);
        doc.text(eduLines, 20, yPos);
        yPos += eduLines.length * 5 + 8;
        
        // Technical Skills
        doc.setFontSize(14);
        doc.setTextColor(37, 99, 235);
        doc.text('TECHNICAL SKILLS', 20, yPos);
        yPos += 2;
        doc.line(20, yPos, 70, yPos);
        yPos += 8;
        
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        const skills = [
            ['HTML5 - 90%', 'MySQL - 72%'],
            ['CSS3 - 85%', 'Responsive Design - 85%'],
            ['JavaScript - 70%', 'Graphic Design - 80%'],
            ['PHP - 75%', '']
        ];
        
        skills.forEach(skillPair => {
            doc.text('• ' + skillPair[0], 25, yPos);
            if (skillPair[1]) doc.text('• ' + skillPair[1], 110, yPos);
            yPos += 6;
        });
        
        yPos += 6;
        
        // Experience
        doc.setFontSize(14);
        doc.setTextColor(37, 99, 235);
        doc.text('EXPERIENCE', 20, yPos);
        yPos += 2;
        doc.line(20, yPos, 60, yPos);
        yPos += 6;
        
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'bold');
        doc.text('ICT Student Projects', 20, yPos);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text('(2023 - Present)', 70, yPos);
        yPos += 6;
        
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text('• Created school projects involving HTML, CSS, and JavaScript', 25, yPos);
        yPos += 5;
        doc.text('• Designed basic websites and database systems', 25, yPos);
        yPos += 8;
        
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'bold');
        doc.text('Personal Learning Experience', 20, yPos);
        doc.setFont(undefined, 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text('(Ongoing)', 80, yPos);
        yPos += 6;
        
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text('• Self-taught coding, experimenting with layouts and design patterns', 25, yPos);
        yPos += 5;
        doc.text('• Building small applications and web projects for portfolio', 25, yPos);
        
        // Save the PDF
        doc.save('Edmark_Abregana_CV.pdf');
        
        // Show success notification
        showNotification('CV downloaded successfully! ✅');
    }
}