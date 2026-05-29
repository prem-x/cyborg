/* 
  =========================================
  CYBER-X 2077 - INTERACTIVE ENGINE (JS)
  =========================================
*/

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCustomCursor();
  initMouseFlashlight();
  initParticleNetwork();
  initScrollAnimations();
  initStatsCounter();
  initTechProgress();
  initContactForm();
  initScrollProgressAndBackToTop();
});

/* 
  =========================================
  1. PRELOADER & BOOT SEQUENCE
  =========================================
*/
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const consoleEl = document.getElementById('loader-console');
  const bar = document.getElementById('loader-bar');
  const percentageEl = document.getElementById('loader-percentage');
  
  const bootLogs = [
    "LOG: Initializing CYBER-X cortical engine...",
    "LOG: Establishing decentralized quantum links...",
    "LOG: Checking biometric feedback levels... OK",
    "LOG: Injecting cybernetic nanites... ACTIVE",
    "LOG: Syncing local neural receptors...",
    "LOG: Securing connection via Zero-Knowledge Grid...",
    "LOG: Boot sequence successful. Welcome to 2077."
  ];

  let progress = 0;
  let logIndex = 0;

  // Output terminal boot logs progressively
  const logInterval = setInterval(() => {
    if (logIndex < bootLogs.length) {
      consoleEl.innerHTML += bootLogs[logIndex] + "<br>";
      consoleEl.scrollTop = consoleEl.scrollHeight;
      logIndex++;
    }
  }, 350);

  // Smooth progress bar simulation
  const progressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 5) + 2;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
      clearInterval(logInterval);
      
      // Output final logs and hide screen
      consoleEl.innerHTML += "SYSTEM: Online. Transitioning HUD...<br>";
      consoleEl.scrollTop = consoleEl.scrollHeight;
      
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.transition = 'opacity 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';
        setTimeout(() => {
          preloader.style.display = 'none';
          // Trigger GSAP entrance animations
          triggerGsapEntrance();
        }, 800);
      }, 500);
    }
    bar.style.width = progress + '%';
    percentageEl.innerText = progress + '%';
  }, 80);
}

/* 
  =========================================
  2. GSAP ENTRANCE ANIMATIONS
  =========================================
*/
function triggerGsapEntrance() {
  // Initialize AOS
  AOS.init({
    duration: 1000,
    once: true,
    easing: 'ease-out-back',
    offset: 80
  });

  // GSAP animations for Hero elements
  const tl = gsap.timeline();
  
  tl.from('.navbar-cyber', {
    y: -50,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  });

  tl.from('.hero-tag', {
    opacity: 0,
    scale: 0.8,
    duration: 0.5,
    ease: 'back.out(1.7)'
  }, "-=0.3");

  // Glitch typing effect for main heading
  tl.from('#typed-headline', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: 'power3.out'
  }, "-=0.2");

  tl.from('.hero-subtitle', {
    opacity: 0,
    y: 20,
    duration: 0.6,
  }, "-=0.4");

  tl.from('.hero-buttons .btn', {
    opacity: 0,
    x: -20,
    stagger: 0.15,
    duration: 0.5,
    ease: 'power2.out'
  }, "-=0.4");

  tl.from('.hero-stat-item', {
    opacity: 0,
    y: 20,
    stagger: 0.1,
    duration: 0.5,
    ease: 'power2.out'
  }, "-=0.3");

  tl.from('.cyborg-visual-container', {
    opacity: 0,
    scale: 0.85,
    duration: 1.2,
    ease: 'elastic.out(1, 0.75)'
  }, "-=0.8");
}

/* 
  =========================================
  3. CUSTOM CURSOR
  =========================================
*/
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const cursorRing = document.getElementById('custom-cursor-ring');
  
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  // Track mouse movements
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Quick cursor dot reposition
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Linear interpolation for cursor ring lag/smoothness
  function renderCursor() {
    // Lerp calculation: position = position + (target - position) * easing
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    
    requestAnimationFrame(renderCursor);
  }
  renderCursor();

  // Hover animations on trigger components
  const hoverables = document.querySelectorAll('.hovered-trigger, a, button, .accordion-button, .form-control');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
      cursorRing.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      cursorRing.classList.remove('hovered');
    });
  });
}

/* 
  =========================================
  4. MOUSE FLASH-LIGHT SCAN EFFECT
  =========================================
*/
function initMouseFlashlight() {
  const highlight = document.getElementById('glow-highlight');
  
  window.addEventListener('mousemove', (e) => {
    highlight.style.left = e.clientX + 'px';
    highlight.style.top = e.clientY + 'px';
  });
}

/* 
  =========================================
  5. CANVAS NEURAL NETWORK PARTICLES
  =========================================
*/
function initParticleNetwork() {
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  let particles = [];
  const particleCount = 80;
  const connectionDistance = 110;
  
  let mouse = { x: null, y: null, radius: 150 };
  
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  
  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.6;
      this.vy = (Math.random() - 0.5) * 0.6;
      this.radius = Math.random() * 2 + 1;
      this.color = 'rgba(0, 245, 255, 0.6)'; // Neon Cyan
    }
    
    update() {
      // Float movement
      this.x += this.vx;
      this.y += this.vy;
      
      // Collision with canvas edges
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
      
      // Mouse gravity attraction
      if (mouse.x !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= dx * force * 0.03;
          this.y -= dy * force * 0.03;
        }
      }
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowColor = '#00F5FF';
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowBlur = 0; // Reset shadow for line drawing efficiency
    }
  }

  // Populate particles array
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    // Update and draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    // Draw connecting network lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        let dx = particles[i].x - particles[j].x;
        let dy = particles[i].y - particles[j].y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < connectionDistance) {
          // Opacity fades as distance increases
          let alpha = (1 - (dist / connectionDistance)) * 0.25;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          
          // Color shift between cyan and purple
          ctx.strokeStyle = `rgba(0, 245, 255, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

/* 
  =========================================
  6. ACTIVE NAVBAR LINK HIGHLIGHTING
  =========================================
*/
function initScrollAnimations() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navbar = document.querySelector('.navbar-cyber');

  window.addEventListener('scroll', () => {
    // 1. Sticky Navbar transparency change
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }

    // 2. Active item highlighting on scroll position
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* 
  =========================================
  7. LIVE STATISTICS COUNTER UP
  =========================================
*/
function initStatsCounter() {
  const statsSection = document.getElementById('statistics');
  const counters = document.querySelectorAll('.counter-number');
  let activated = false;

  const countUp = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000; // 2 seconds
      const stepTime = 20;
      const totalSteps = duration / stepTime;
      const increment = target / totalSteps;
      let currentCount = 0;

      const updateCounter = () => {
        currentCount += increment;
        if (currentCount >= target) {
          if (target === 10000000) {
            counter.innerText = "10M+";
          } else if (target === 500) {
            counter.innerText = "500+";
          } else if (target === 150) {
            counter.innerText = "150+";
          } else if (target === 99) {
            counter.innerText = "99.9%";
          } else {
            counter.innerText = target;
          }
        } else {
          // Format integers nicely during progress
          if (target === 10000000) {
            counter.innerText = Math.floor(currentCount / 1000000) + "M+";
          } else {
            counter.innerText = Math.floor(currentCount);
          }
          setTimeout(updateCounter, stepTime);
        }
      };

      updateCounter();
    });
  };

  // IntersectionObserver to start counters only when scrolled in
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !activated) {
      activated = true;
      countUp();
    }
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}

/* 
  =========================================
  8. TECHNOLOGY SHOWCASE PROGRESS BARS
  =========================================
*/
function initTechProgress() {
  const techSection = document.getElementById('technology');
  const progressBars = document.querySelectorAll('.tech-progress-bar');
  let animated = false;

  const showProgress = () => {
    progressBars.forEach(bar => {
      const targetVal = bar.getAttribute('data-progress');
      bar.style.width = targetVal;
    });
  };

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      showProgress();
    }
  }, { threshold: 0.2 });

  observer.observe(techSection);
}

/* 
  =========================================
  9. CONTACT FORM VALIDATION & CAPTCHA
  =========================================
*/
function initContactForm() {
  const form = document.getElementById('cyberContactForm');
  const captchaQuestion = document.getElementById('captcha-question');
  const captchaAnswer = document.getElementById('captcha-answer');
  const toast = document.getElementById('neon-toast');
  const toastTitle = document.getElementById('toast-title');
  const toastBody = document.getElementById('toast-body');

  let num1 = 0;
  let num2 = 0;
  let correctAnswer = 0;

  // Generate dynamic cryptographic captcha challenge
  function generateCaptcha() {
    num1 = Math.floor(Math.random() * 12) + 3;
    num2 = Math.floor(Math.random() * 8) + 2;
    correctAnswer = num1 + num2;
    captchaQuestion.innerText = `${num1} + ${num2}`;
    captchaAnswer.value = '';
  }
  generateCaptcha();

  // Form submission handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const msg = document.getElementById('contactMessage').value.trim();
    const userAnswer = parseInt(captchaAnswer.value.trim());

    // Basic Validation Check
    if (!name || !email || !msg) {
      showToast("VALIDATION FAILURE", "All neural coordinates must be input before transmission.", true);
      return;
    }

    if (isNaN(userAnswer) || userAnswer !== correctAnswer) {
      showToast("CHECKSUM MISMATCH", "Neural verification code is incorrect. Human authenticity unverified.", true);
      captchaAnswer.classList.add('is-invalid');
      generateCaptcha();
      return;
    }

    // Success Sequence
    captchaAnswer.classList.remove('is-invalid');
    showToast("TRANSMISSION DEPLOYED", "Your quantum coordinates have successfully registered in Sector 7.", false);
    
    // Reset Form
    form.reset();
    generateCaptcha();
  });

  // Display glowing custom toast
  function showToast(title, message, isError) {
    toastTitle.innerText = title;
    toastBody.innerText = message;
    
    if (isError) {
      toast.style.borderColor = 'var(--accent-pink)';
      toast.style.boxShadow = 'var(--glow-pink)';
      toast.querySelector('.toast-icon').innerHTML = '<i class="fas fa-triangle-exclamation" style="color: var(--accent-pink);"></i>';
    } else {
      toast.style.borderColor = 'var(--accent-cyan)';
      toast.style.boxShadow = 'var(--glow-cyan)';
      toast.querySelector('.toast-icon').innerHTML = '<i class="fas fa-circle-check" style="color: var(--accent-cyan);"></i>';
    }

    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }
}

/* 
  =========================================
  10. SCROLL PROGRESS BAR & BACK TO TOP
  =========================================
*/
function initScrollProgressAndBackToTop() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    // 1. Calculate scroll completion percentage
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';

    // 2. Control visibility of back to top indicator
    if (winScroll > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  // Smooth scroll back to top grid
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
