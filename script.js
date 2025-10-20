// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('nav ul');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Back to top button
    const backToTopButton = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    backToTopButton.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({top: 0, behavior: 'smooth'});
    });

    // Fee calculator functionality
    const calculateBtn = document.getElementById('calculate-btn');
    const feeSummary = document.getElementById('fee-summary');
    const feeItems = document.getElementById('fee-items');
    const totalFee = document.getElementById('total-fee');
    
    if (calculateBtn) {
        calculateBtn.addEventListener('click', function() {
            const selectedCourses = document.querySelectorAll('input[name="courses"]:checked');
            
            if (selectedCourses.length === 0) {
                alert('Please select at least one course.');
                return;
            }
            
            let subtotal = 0;
            let feeItemsHTML = '';
            
            selectedCourses.forEach(course => {
                const courseFee = parseInt(course.value);
                const courseName = course.getAttribute('data-name');
                subtotal += courseFee;
                
                feeItemsHTML += `
                    <div class="fee-item">
                        <span>${courseName}</span>
                        <span>R${courseFee.toFixed(2)}</span>
                    </div>
                `;
            });
            
            // Apply discount for multiple courses
            let discount = 0;
            if (selectedCourses.length >= 2) {
                discount = subtotal * 0.1; // 10% discount for 2 or more courses
            }
            
            const vat = (subtotal - discount) * 0.15; // 15% VAT
            const finalTotal = subtotal - discount + vat;
            
            feeItemsHTML += `
                <div class="fee-item">
                    <span>Subtotal</span>
                    <span>R${subtotal.toFixed(2)}</span>
                </div>
            `;
            
            if (discount > 0) {
                feeItemsHTML += `
                    <div class="fee-item">
                        <span>Discount (10%)</span>
                        <span>-R${discount.toFixed(2)}</span>
                    </div>
                `;
            }
            
            feeItemsHTML += `
                <div class="fee-item">
                    <span>VAT (15%)</span>
                    <span>R${vat.toFixed(2)}</span>
                </div>
            `;
            
            feeItems.innerHTML = feeItemsHTML;
            totalFee.textContent = finalTotal.toFixed(2);
            feeSummary.classList.add('active');
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Form validation
    const contactForm = document.getElementById('fee-calculator');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            
            if (!name || !phone || !email) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Simple email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // If everything is valid, show success message
            alert('Thank you for your inquiry! A consultant will contact you shortly.');
            contactForm.reset();
            feeSummary.classList.remove('active');
        });
    }
});