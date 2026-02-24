/**
 * HomaDropi Theme - JavaScript Principal
 */

document.addEventListener('DOMContentLoaded', function() {
  
  // ========================================
  // Mobile Menu Toggle
  // ========================================
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const headerNav = document.querySelector('.header-nav');
  
  if (mobileMenuToggle && headerNav) {
    mobileMenuToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      headerNav.classList.toggle('active');
      
      // Animate hamburger
      const spans = this.querySelectorAll('span');
      if (this.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }
  
  // ========================================
  // Header Scroll Effect
  // ========================================
  const header = document.querySelector('.site-header');
  
  if (header) {
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
      } else {
        header.style.boxShadow = '';
      }
      
      lastScroll = currentScroll;
    });
  }
  
  // ========================================
  // Smooth Scroll for Anchor Links
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
  
  // ========================================
  // Cart Functionality (AJAX)
  // ========================================
  const addToCartForms = document.querySelectorAll('form[action="/cart/add"]');
  
  addToCartForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = new FormData(this);
      const submitBtn = form.querySelector('[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      // Loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Agregando...</span>';
      
      fetch('/cart/add.js', {
        method: 'POST',
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        // Update cart count
        updateCartCount();
        
        // Success state
        submitBtn.innerHTML = '<span>¡Agregado!</span>';
        submitBtn.style.background = '#48BB78';
        
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
        }, 2000);
      })
      .catch(error => {
        console.error('Error:', error);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        alert('Hubo un error al agregar el producto. Por favor intenta nuevamente.');
      });
    });
  });
  
  // Update cart count
  function updateCartCount() {
    fetch('/cart.js')
      .then(response => response.json())
      .then(cart => {
        const cartCounts = document.querySelectorAll('[data-cart-count]');
        cartCounts.forEach(el => {
          el.textContent = cart.item_count;
          el.style.display = cart.item_count > 0 ? 'flex' : 'none';
        });
      });
  }
  
  // ========================================
  // Quantity Selector
  // ========================================
  const quantitySelectors = document.querySelectorAll('.quantity-selector');
  
  quantitySelectors.forEach(selector => {
    const input = selector.querySelector('input[type="number"]');
    const minusBtn = selector.querySelector('.qty-minus');
    const plusBtn = selector.querySelector('.qty-plus');
    
    if (minusBtn && input) {
      minusBtn.addEventListener('click', () => {
        let value = parseInt(input.value) || 1;
        if (value > 1) {
          input.value = value - 1;
          input.dispatchEvent(new Event('change'));
        }
      });
    }
    
    if (plusBtn && input) {
      plusBtn.addEventListener('click', () => {
        let value = parseInt(input.value) || 1;
        const max = parseInt(input.max) || 99;
        if (value < max) {
          input.value = value + 1;
          input.dispatchEvent(new Event('change'));
        }
      });
    }
  });
  
  // ========================================
  // Product Tabs
  // ========================================
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const tabId = this.dataset.tab;
      
      // Remove active from all
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      
      // Add active to clicked
      this.classList.add('active');
      const panel = document.getElementById(tabId);
      if (panel) {
        panel.classList.add('active');
      }
    });
  });
  
  // ========================================
  // Product Gallery
  // ========================================
  const thumbBtns = document.querySelectorAll('.thumb-btn');
  const mainImage = document.getElementById('main-image');
  
  thumbBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active from all thumbs
      thumbBtns.forEach(b => b.classList.remove('active'));
      
      // Add active to clicked
      this.classList.add('active');
      
      // Update main image
      if (mainImage) {
        const newImage = this.dataset.image;
        if (newImage) {
          mainImage.style.opacity = '0.5';
          setTimeout(() => {
            mainImage.src = newImage;
            mainImage.style.opacity = '1';
          }, 150);
        }
      }
    });
  });
  
  // ========================================
  // Popup Guia
  // ========================================
  window.openGuiaPopup = function() {
    const popup = document.getElementById('popup-guia');
    if (popup) {
      popup.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  };
  
  window.closeGuiaPopup = function() {
    const popup = document.getElementById('popup-guia');
    if (popup) {
      popup.style.display = 'none';
      document.body.style.overflow = '';
    }
  };
  
  const popupClose = document.querySelector('.popup-close');
  const popupOverlay = document.getElementById('popup-guia');
  
  if (popupClose) {
    popupClose.addEventListener('click', window.closeGuiaPopup);
  }
  
  if (popupOverlay) {
    popupOverlay.addEventListener('click', function(e) {
      if (e.target === this) {
        window.closeGuiaPopup();
      }
    });
  }
  
  // Close popup with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      window.closeGuiaPopup();
    }
  });
  
  // Guia Form
  const guiaForm = document.getElementById('guia-form');
  
  if (guiaForm) {
    guiaForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const nombre = this.querySelector('#nombre').value;
      const email = this.querySelector('#email').value;
      
      // Here you would typically send to your email service
      // For now, we'll just show a success message
      alert('¡Gracias ' + nombre + '! Te enviaremos la guía a ' + email + ' en breve.');
      
      window.closeGuiaPopup();
      this.reset();
    });
  }
  
  // ========================================
  // Scroll Animations
  // ========================================
  const animateOnScroll = function() {
    const elements = document.querySelectorAll('.benefit-card, .testimonial-card, .spec-card');
    
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight - 100;
      
      if (isVisible) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  };
  
  // Initialize animation styles
  const animatedElements = document.querySelectorAll('.benefit-card, .testimonial-card, .spec-card');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
  
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // Run once on load
  
  // ========================================
  // Lazy Loading Images
  // ========================================
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          observer.unobserve(img);
        }
      });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
  
  // ========================================
  // Announcement Bar Close
  // ========================================
  const announcementClose = document.querySelector('.announcement-close');
  const announcementBar = document.querySelector('.announcement-bar');
  
  if (announcementClose && announcementBar) {
    announcementClose.addEventListener('click', function() {
      announcementBar.style.display = 'none';
      localStorage.setItem('announcementClosed', 'true');
    });
    
    // Check if previously closed
    if (localStorage.getItem('announcementClosed') === 'true') {
      announcementBar.style.display = 'none';
    }
  }
  
});

// ========================================
// Utility Functions
// ========================================

// Format money
function formatMoney(cents) {
  return '$' + (cents / 100).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Debounce function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
