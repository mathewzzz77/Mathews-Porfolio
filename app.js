document.addEventListener('DOMContentLoaded', () => {


  /* ==========================================================================
     2. MAGNETIC BUTTONS EFFECT
     ========================================================================== */
  const magneticBtns = document.querySelectorAll('.btn-magnetic');
  
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      // Calculate mouse position relative to center of button
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Pull button towards cursor (max 15px displacement)
      btn.style.transform = `translate3d(${x * 0.35}px, ${y * 0.35}px, 0)`;
      
      // Pull inner text/content slightly less for parallax look (if we want, here we apply it to the whole button)
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate3d(0px, 0px, 0)';
    });
  });

  /* ==========================================================================
     3. HEADER SCROLL STATE
     ========================================================================== */
  const header = document.querySelector('.header');
  
  function checkHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  
  window.addEventListener('scroll', checkHeaderScroll);
  checkHeaderScroll(); // Run once in case user loads page scrolled down

  /* ==========================================================================
     4. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const menuToggle = document.getElementById('menu-toggle-btn');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      mainNav.classList.toggle('active');
      document.body.classList.toggle('no-scroll');
    });
    
    // Close nav drawer on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('active');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  /* ==========================================================================
     5. PORTFOLIO FILTERING SYSTEM
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workItems = document.querySelectorAll('.work-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Set active state on buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      workItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (filterValue === 'all' || itemCategory === filterValue) {
          // Temporarily set display block if hidden, then fade in
          item.style.display = 'block';
          // Ensure display is active first before transitioning scale/opacity
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1) translateY(0)';
            item.style.pointerEvents = 'auto';
          }, 50);
        } else {
          // Fade out and shrink
          item.style.opacity = '0';
          item.style.transform = 'scale(0.92) translateY(10px)';
          item.style.pointerEvents = 'none';
          
          setTimeout(() => {
            item.style.display = 'none';
          }, 400); // Must match transition speed
        }
      });
    });
  });

  /* ==========================================================================
     6. PORTFOLIO LIGHTBOX MODAL
     ========================================================================== */
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxIframe = document.getElementById('lightbox-iframe');
  const lightboxCat = document.getElementById('lightbox-cat');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxClose = document.getElementById('lightbox-close-btn');
  const workCards = document.querySelectorAll('.work-card');

  if (lightbox && lightboxImg) {
    workCards.forEach(card => {
      card.addEventListener('click', () => {
        const img = card.querySelector('.work-img');
        const cat = card.querySelector('.work-cat');
        const title = card.querySelector('.work-item-title');
        const iframeUrl = card.getAttribute('data-iframe-url');
        
        if (iframeUrl) {
          // Hide image, show iframe
          lightbox.classList.add('iframe-active');
          lightboxImg.style.display = 'none';
          if (lightboxIframe) {
            lightboxIframe.style.display = 'block';
            lightboxIframe.src = iframeUrl;
          }
        } else {
          // Show image, hide iframe
          lightbox.classList.remove('iframe-active');
          if (lightboxIframe) lightboxIframe.style.display = 'none';
          lightboxImg.style.display = 'block';
          if (img) {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
          }
        }
        
        if (cat) lightboxCat.textContent = cat.textContent;
        if (title) lightboxTitle.textContent = title.textContent;
        
        lightbox.classList.add('active');
        document.body.classList.add('no-scroll');
      });
    });
    
    // Close function
    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.classList.remove('no-scroll');
      // Clear sources after animation to avoid visual flash next time
      setTimeout(() => {
        lightboxImg.src = '';
        if (lightboxIframe) lightboxIframe.src = '';
        lightbox.classList.remove('iframe-active');
      }, 500);
    };
    
    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close on overlay backdrop click
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
    
    // Escape key press to close lightbox
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  /* ==========================================================================
     7. SCROLL REVEAL INTERSECTION OBSERVER
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-text, .reveal-fade');
  
  const revealOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animates once
      }
    });
  }, revealOptions);
  
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  /* ==========================================================================
     8. CLIENT-SIDE CONTACT FORM VALIDATION & EMAIL SUBMISSION
     ========================================================================== */
  const contactForm      = document.getElementById('contact-form');
  const successContainer = document.getElementById('form-success');
  const resetFormBtn     = document.getElementById('reset-form-btn');
  const submitBtn        = document.getElementById('submit-btn');

  if (contactForm && successContainer) {

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // --- Validation ---
      let isFormValid = true;
      const inputs = contactForm.querySelectorAll('.form-input');

      inputs.forEach(input => {
        const formGroup = input.parentElement;
        if (input.hasAttribute('required')) {
          let isValid = true;
          if (input.tagName === 'SELECT') {
            isValid = input.value !== '';
          } else if (input.type === 'email') {
            isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
          } else {
            isValid = input.value.trim() !== '';
          }
          if (!isValid) {
            formGroup.classList.add('has-error');
            isFormValid = false;
          } else {
            formGroup.classList.remove('has-error');
          }
        }
      });

      if (!isFormValid) return;

      // --- Loading state ---
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span>Sending</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
          stroke-linecap="round" stroke-linejoin="round" style="animation:spin 0.8s linear infinite">
          <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
        </svg>`;

      // --- Send via Formsubmit AJAX ---
      const formData = new FormData(contactForm);

      try {
        const response = await fetch('https://formsubmit.co/ajax/mathewsgintoe@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name:           formData.get('name'),
            email:          formData.get('email'),
            'project-type': formData.get('project-type'),
            message:        formData.get('message'),
            _subject:       'New Project Inquiry — Posteva Portfolio',
            _template:      'table',
            _captcha:       'false'
          })
        });

        const result = await response.json();
        console.log('Formsubmit response:', result); // Debug — remove after testing

        if (response.ok && (result.success === 'true' || result.success === true)) {
          // Success → show animated success screen
          contactForm.style.opacity = '0';
          contactForm.style.pointerEvents = 'none';
          setTimeout(() => {
            contactForm.style.display = 'none';
            successContainer.classList.add('active');
          }, 500);
        } else {
          throw new Error(result.message || 'Server error');
        }

      } catch (err) {
        console.error('Form submission error:', err); // Debug — remove after testing

        // Restore button and show inline error
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;

        let errMsg = contactForm.querySelector('.form-send-error');
        if (!errMsg) {
          errMsg = document.createElement('p');
          errMsg.className = 'form-send-error';
          errMsg.style.cssText = 'color:#E05C7A;font-size:13px;text-align:center;margin-top:-10px;';
          contactForm.appendChild(errMsg);
        }
        errMsg.textContent = 'Something went wrong. Please try again or email directly.';
        setTimeout(() => errMsg && errMsg.remove(), 5000);
      }
    });

    // --- Reset form after success ---
    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        contactForm.reset();
        contactForm.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));
        successContainer.classList.remove('active');
        setTimeout(() => {
          contactForm.style.display = 'flex';
          submitBtn.disabled = false;
          setTimeout(() => {
            contactForm.style.opacity = '1';
            contactForm.style.pointerEvents = 'auto';
          }, 50);
        }, 300);
      });
    }

    // --- Clear errors on input ---
    contactForm.querySelectorAll('.form-input').forEach(input => {
      input.addEventListener('input', () => input.parentElement.classList.remove('has-error'));
      if (input.tagName === 'SELECT') {
        input.addEventListener('change', () => input.parentElement.classList.remove('has-error'));
      }
    });
  }
});
