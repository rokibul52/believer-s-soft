document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuIcon = document.getElementById('mobile-menu-icon');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const isHidden = mobileMenu.classList.contains('hidden');
      
      // Toggle icon between hamburger and close (X)
      if (isHidden) {
        mobileMenuIcon.innerHTML = `
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        `;
      } else {
        mobileMenuIcon.innerHTML = `
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        `;
      }
    });

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuIcon.innerHTML = `
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        `;
      });
    });
  }

  // --- Smooth Scrolling ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerOffset = 80; // height of fixed navbar
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- Active Nav Link Highlight on Scroll ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link-item');

  function highlightNav() {
    let scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('text-indigo-400');
          link.classList.add('text-gray-300');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('text-indigo-400');
            link.classList.remove('text-gray-300');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', highlightNav);

  // --- Budget Slider Display ---
  const budgetSlider = document.getElementById('budget-slider');
  const budgetValueDisplay = document.getElementById('budget-value');

  if (budgetSlider && budgetValueDisplay) {
    const budgetRanges = [
      '$1,000 - $3,000',
      '$3,000 - $5,000',
      '$5,000 - $10,000',
      '$10,000 - $20,000',
      '$20,000 - $50,000',
      '$50,000+'
    ];

    budgetSlider.addEventListener('input', (e) => {
      const index = parseInt(e.target.value);
      budgetValueDisplay.textContent = budgetRanges[index];
    });
  }

  // --- Form Handling & Reusable Modals ---
  const orderForm = document.getElementById('order-form');
  const contactForm = document.getElementById('contact-form');
  const modalOverlay = document.getElementById('success-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  // Service selection in Order Form
  const serviceCards = document.querySelectorAll('.service-select-card');
  const serviceInput = document.getElementById('selected-service');

  if (serviceCards.length > 0 && serviceInput) {
    serviceCards.forEach(card => {
      card.addEventListener('click', () => {
        // Deselect others
        serviceCards.forEach(c => {
          c.classList.remove('border-indigo-500', 'bg-indigo-950/40');
          c.classList.add('border-slate-800', 'bg-slate-900/50');
        });
        // Select this one
        card.classList.remove('border-slate-800', 'bg-slate-900/50');
        card.classList.add('border-indigo-500', 'bg-indigo-950/40');
        
        // Update hidden input
        serviceInput.value = card.getAttribute('data-service');
      });
    });
  }

  // Helper to show modal
  function showSuccessModal(title, htmlContent) {
    if (modalOverlay && modalTitle && modalBody) {
      modalTitle.textContent = title;
      modalBody.innerHTML = htmlContent;
      modalOverlay.classList.remove('hidden');
      modalOverlay.classList.add('flex');
      document.body.style.overflow = 'hidden'; // Disable background scrolling
    }
  }

  // Helper to hide modal
  if (modalCloseBtn && modalOverlay) {
    modalCloseBtn.addEventListener('click', () => {
      modalOverlay.classList.add('hidden');
      modalOverlay.classList.remove('flex');
      document.body.style.overflow = ''; // Re-enable scrolling
    });

    // Close on clicking outside the modal content
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.add('hidden');
        modalOverlay.classList.remove('flex');
        document.body.style.overflow = '';
      }
    });
  }

  // Helper to handle local file:// protocol CORS limitations
  function handleFileProtocol(form, submitBtn, originalBtnText) {
    const warningHTML = `
      <div class="text-left space-y-4 text-slate-300">
        <p class="text-amber-400 font-semibold text-lg">⚠️ Browser Security Restriction</p>
        <p class="text-sm">You are viewing this site directly as a local file (<code>file://</code>). Modern browsers block secure API requests (CORS) from local files.</p>
        
        <div class="bg-slate-950/80 border border-slate-800 p-4 rounded-xl space-y-2 text-xs">
          <p class="font-bold text-white">To get the seamless no-redirect experience:</p>
          <ul class="list-disc pl-4 space-y-1 text-slate-400">
            <li>Use a local server (e.g. VS Code <strong>Live Server</strong> extension).</li>
            <li>Run <code>npx serve</code> or <code>python -m http.server</code> in the project folder.</li>
            <li>Host the website online (GitHub Pages, Netlify, Vercel).</li>
          </ul>
        </div>
        
        <div class="flex flex-col sm:flex-row gap-3 pt-2">
          <button onclick="document.getElementById('success-modal').classList.add('hidden'); document.body.style.overflow = '';" class="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold rounded-xl transition-all cursor-pointer">
            Close & Setup Server
          </button>
          <button id="bypass-submit-btn" class="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-all cursor-pointer">
            Submit Anyway (Redirects)
          </button>
        </div>
      </div>
    `;
    showSuccessModal('Local File Detected', warningHTML);
    
    const bypassBtn = document.getElementById('bypass-submit-btn');
    if (bypassBtn) {
      bypassBtn.addEventListener('click', () => {
        document.getElementById('success-modal').classList.add('hidden');
        document.body.style.overflow = '';
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        form.submit(); // Bypasses the submit event listener and submits normally
      });
    }
  }

  // Handle Order Form Submit
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = orderForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      // Get form values for success modal display
      const clientName = document.getElementById('order-name').value;
      const clientEmail = document.getElementById('order-email').value;
      const serviceType = serviceInput ? serviceInput.value : 'Custom Software';
      const budget = budgetValueDisplay ? budgetValueDisplay.textContent : '$5,000 - $10,000';
      const requirements = document.getElementById('order-requirements').value;

      // Check if running via file:// protocol
      if (window.location.protocol === 'file:') {
        handleFileProtocol(orderForm, submitBtn, originalBtnText);
        return;
      }

      // Show loading state on button
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Processing Order...
      `;

      // Get form data
      const formData = new FormData(orderForm);
      const accessKey = formData.get('access_key');

      const handleSuccess = () => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Show success modal
        const successHTML = `
          <div class="text-left space-y-3 text-slate-300">
            <p class="text-emerald-400 font-semibold text-lg mb-2">🎉 Thank you, ${clientName}! Your project inquiry has been received.</p>
            <p>Here is a summary of your inquiry:</p>
            <div class="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2 text-sm font-mono">
              <div><span class="text-indigo-400">Service:</span> ${serviceType}</div>
              <div><span class="text-indigo-400">Budget Range:</span> ${budget}</div>
              <div><span class="text-indigo-400">Email:</span> ${clientEmail}</div>
              <div><span class="text-indigo-400">Requirements:</span> "${requirements.substring(0, 150)}${requirements.length > 150 ? '...' : ''}"</div>
            </div>
            <p class="text-sm text-slate-400 mt-4">One of our technical experts will review your details and reach out to you at <span class="text-white">${clientEmail}</span> within 24 hours to schedule a detailed discovery call.</p>
          </div>
        `;
        showSuccessModal('Order Inquiry Submitted!', successHTML);
        
        // Reset form
        orderForm.reset();
        // Reset service selection cards
        if (serviceCards.length > 0) {
          serviceCards.forEach((c, idx) => {
            if (idx === 0) { // Select the first one by default
              c.classList.remove('border-slate-800', 'bg-slate-900/50');
              c.classList.add('border-indigo-500', 'bg-indigo-950/40');
              if (serviceInput) serviceInput.value = c.getAttribute('data-service');
            } else {
              c.classList.remove('border-indigo-500', 'bg-indigo-950/40');
              c.classList.add('border-slate-800', 'bg-slate-900/50');
            }
          });
        }
        // Reset budget display
        if (budgetSlider && budgetValueDisplay) {
          budgetSlider.value = 2;
          budgetValueDisplay.textContent = budgetRanges[2];
        }
      };

      const handleFailure = (message, err) => {
        if (err) console.error("Web3Forms Error:", err);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        showSuccessModal('Submission Failed', `
          <div class="text-left space-y-3 text-slate-300">
            <p class="text-rose-400 font-semibold text-lg mb-2">❌ Error Submitting Inquiry</p>
            <p>${message || 'Something went wrong. Please check your configuration and try again.'}</p>
            <p class="text-xs text-slate-400">This can happen if an adblocker, firewall, or extension is blocking the API request.</p>
            <div class="pt-2">
              <button id="fallback-order-btn" class="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-all cursor-pointer">
                Submit via Redirect (Bypass Block)
              </button>
            </div>
          </div>
        `);

        const fallbackBtn = document.getElementById('fallback-order-btn');
        if (fallbackBtn) {
          fallbackBtn.addEventListener('click', () => {
            document.getElementById('success-modal').classList.add('hidden');
            document.body.style.overflow = '';
            orderForm.submit();
          });
        }
      };

      // Fallback to simulation if placeholder key is used
      if (accessKey === 'YOUR_ACCESS_KEY_HERE') {
        setTimeout(handleSuccess, 1500);
        return;
      }

      // Real Web3Forms Fetch Call
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      .then(async (response) => {
        const result = await response.json();
        if (response.status === 200) {
          handleSuccess();
        } else {
          handleFailure(result.message);
        }
      })
      .catch(error => {
        handleFailure('Could not connect to the Web3Forms server.', error);
      });
    });
  }

  // Handle Contact Form Submit
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;

      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value;

      // Check if running via file:// protocol
      if (window.location.protocol === 'file:') {
        handleFileProtocol(contactForm, submitBtn, originalBtnText);
        return;
      }

      // Show loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Sending Message...
      `;

      // Get form data
      const formData = new FormData(contactForm);
      const accessKey = formData.get('access_key');

      const handleSuccess = () => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Show success modal
        const successHTML = `
          <div class="text-left space-y-3 text-slate-300">
            <p class="text-emerald-400 font-semibold text-lg mb-2">🎉 Message Sent Successfully, ${name}!</p>
            <p>Thank you for reaching out. We have received your message regarding: <strong>"${subject}"</strong>.</p>
            <p class="text-sm text-slate-400">We will respond to your inquiry at <span class="text-white">${email}</span> shortly. Have a wonderful day!</p>
          </div>
        `;
        showSuccessModal('Message Sent!', successHTML);

        // Reset form
        contactForm.reset();
      };

      const handleFailure = (message, err) => {
        if (err) console.error("Web3Forms Error:", err);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        showSuccessModal('Submission Failed', `
          <div class="text-left space-y-3 text-slate-300">
            <p class="text-rose-400 font-semibold text-lg mb-2">❌ Error Sending Message</p>
            <p>${message || 'Something went wrong. Please check your configuration and try again.'}</p>
            <p class="text-xs text-slate-400">This can happen if an adblocker, firewall, or extension is blocking the API request.</p>
            <div class="pt-2">
              <button id="fallback-contact-btn" class="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-all cursor-pointer">
                Submit via Redirect (Bypass Block)
              </button>
            </div>
          </div>
        `);

        const fallbackBtn = document.getElementById('fallback-contact-btn');
        if (fallbackBtn) {
          fallbackBtn.addEventListener('click', () => {
            document.getElementById('success-modal').classList.add('hidden');
            document.body.style.overflow = '';
            contactForm.submit();
          });
        }
      };

      // Fallback to simulation if placeholder key is used
      if (accessKey === 'YOUR_ACCESS_KEY_HERE') {
        setTimeout(handleSuccess, 1200);
        return;
      }

      // Real Web3Forms Fetch Call
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      .then(async (response) => {
        const result = await response.json();
        if (response.status === 200) {
          handleSuccess();
        } else {
          handleFailure(result.message);
        }
      })
      .catch(error => {
        handleFailure('Could not connect to the Web3Forms server.', error);
      });
    });
  }
});
