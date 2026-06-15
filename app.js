// JavaScript for ห.จ.ก. ก้าวหน้า คอนกรีต

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navigation Header
    const header = document.querySelector('header');
    
    const toggleStickyHeader = () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    };
    
    window.addEventListener('scroll', toggleStickyHeader);
    toggleStickyHeader(); // Run on init in case page is refreshed while scrolled down

    // 2. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-links a');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger animation effect (optional visual touch)
            mobileToggle.classList.toggle('open');
        });
        
        // Close mobile menu when clicking a link
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('open');
            });
        });
    }

    // 3. Scroll Spy (Highlight active nav link depending on scroll position)
    const sections = document.querySelectorAll('section[id]');
    
    const scrollSpy = () => {
        const scrollPosition = window.scrollY + 120; // offset to match header height & feel right
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
            
            if (navLink) {
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navItems.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', scrollSpy);
    scrollSpy();

    // 4. Contact Form Submission Notification
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    const showToast = (message) => {
        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 4000); // Display toast for 4 seconds
        }
    };

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop standard form submission
            
            // Gather input values (could be sent to backend later)
            const name = document.getElementById('formName').value;
            const phone = document.getElementById('formPhone').value;
            const product = document.getElementById('formProduct').value;
            
            // Clear inputs
            contactForm.reset();
            
            // Show premium success feedback
            showToast(`ขอบคุณครับ คุณ ${name}! ห.จ.ก. ก้าวหน้า คอนกรีต ได้รับข้อมูลเรียบร้อยแล้ว เจ้าหน้าที่ฝ่ายขายจะติดต่อกลับที่เบอร์ ${phone} โดยเร็วที่สุด`);
        });
    }
});
