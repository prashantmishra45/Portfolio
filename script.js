// Global Init and DOM references
document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initTypewriter();
  initTerminal();
  initNavbar();
  initScrollReveal();
  initSkillsFilter();
  initProjectModals();
  initContactForm();
  initSystemLogs();
});

/* ==========================================================================
   1. Interactive Particle Canvas Background
   ========================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let particlesArray = [];
  const mouse = {
    x: null,
    y: null,
    radius: 120
  };

  // Adjust canvas size
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Track Mouse Move
  window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
  });

  // Track Mouse Out
  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Particle Blueprint
  class Particle {
    constructor(x, y, directionX, directionY, size, color) {
      this.x = x;
      this.y = y;
      this.directionX = directionX;
      this.directionY = directionY;
      this.size = size;
      this.color = color;
    }

    // Draw Particle
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
      ctx.fillStyle = this.color;
      ctx.fill();
    }

    // Update Particle Position
    update() {
      // Bounce check
      if (this.x > canvas.width || this.x < 0) {
        this.directionX = -this.directionX;
      }
      if (this.y > canvas.height || this.y < 0) {
        this.directionY = -this.directionY;
      }

      // Check mouse interaction (repulsion/attraction)
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          // Push particles slightly away from mouse
          const force = (mouse.radius - distance) / mouse.radius;
          this.x -= dx / distance * force * 3;
          this.y -= dy / distance * force * 3;
        }
      }

      // Move particle
      this.x += this.directionX;
      this.y += this.directionY;

      this.draw();
    }
  }

  // Populate Array
  function initParticles() {
    particlesArray = [];
    // Adjust density based on screen width
    let numberOfParticles = (canvas.width * canvas.height) / 14000;
    if (numberOfParticles > 120) numberOfParticles = 120;
    if (numberOfParticles < 30) numberOfParticles = 30;

    for (let i = 0; i < numberOfParticles; i++) {
      let size = (Math.random() * 2) + 1;
      let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
      let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
      let directionX = (Math.random() * 0.4) - 0.2;
      let directionY = (Math.random() * 0.4) - 0.2;
      // Alternate node colors between Electric Cyan and Cyber Purple
      let color = i % 2 === 0 ? 'rgba(0, 240, 255, 0.4)' : 'rgba(171, 32, 253, 0.4)';

      particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
  }

  // Draw lines connecting points
  function connectParticles() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        let dx = particlesArray[a].x - particlesArray[b].x;
        let dy = particlesArray[a].y - particlesArray[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {
          opacityValue = 1 - (distance / 100);
          ctx.strokeStyle = `rgba(0, 240, 255, ${opacityValue * 0.15})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
    }
  }

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
    }
    connectParticles();
  }

  initParticles();
  animate();

  // Reinitialize particles if screen rotated or resized
  window.addEventListener('resize', () => {
    initParticles();
  });
}

/* ==========================================================================
   2. Typing Effect (Hero Subheading)
   ========================================================================== */
function initTypewriter() {
  const textEl = document.getElementById('typewriter-text');
  if (!textEl) return;

  const roles = [
    "Backend Developer",
    "Computer Science Engineer",
    "Spring Boot & API Designer",
    "Problem Solver"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      // Erasing
      textEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      // Typing
      textEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at full word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      // Pause before typing next
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   3. Interactive Developer Terminal Simulator
   ========================================================================== */
function initTerminal() {
  const terminalInput = document.getElementById('terminal-command-input');
  const terminalOutput = document.getElementById('terminal-output-container');
  const terminalConsole = document.getElementById('terminal-body-console');
  if (!terminalInput || !terminalOutput) return;

  // History container
  let commandHistory = [];
  let historyIndex = -1;

  // Key Event handlers
  terminalInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      const command = terminalInput.value.trim();
      if (command) {
        commandHistory.push(command);
        historyIndex = commandHistory.length;
        processCommand(command);
      }
      terminalInput.value = '';
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = '';
      }
    }
  });

  // Focus terminal input when clicking terminal panel body
  terminalConsole.addEventListener('click', () => {
    terminalInput.focus();
  });

  // Command Processing Logic
  function processCommand(rawCmd) {
    const cmd = rawCmd.toLowerCase().trim();
    
    // Create new line in output representing the entered command
    const commandLine = document.createElement('div');
    commandLine.className = 'terminal-output-line';
    commandLine.innerHTML = `<span class="terminal-prompt">prashant@mishra:~$</span> <span class="output-command">${escapeHTML(rawCmd)}</span>`;
    terminalOutput.appendChild(commandLine);

    const responseLine = document.createElement('div');
    responseLine.className = 'terminal-output-line';

    switch (cmd) {
      case 'help':
        responseLine.innerHTML = `
Available commands:
  <span class="output-success">about</span>        - Get to know Prashant and his objectives
  <span class="output-success">skills</span>       - View developer tools, languages and skill groups
  <span class="output-success">experience</span>   - View internship history detail log
  <span class="output-success">projects</span>     - List features and system deployments
  <span class="output-success">achievements</span> - Retrieve certifications & credentials log
  <span class="output-success">contact</span>      - Establish communications channels
  <span class="output-success">clear</span>        - Flush terminal console buffer
        `;
        break;

      case 'about':
        responseLine.innerHTML = `
<span class="output-success">Identity</span>: Prashant Kumar Mishra
<span class="output-success">Focus</span>: Computer Science and Engineering
<span class="output-success">Overview</span>: I build structured REST APIs, microservices, and database systems. 
Deep interest in writing modular, highly performant algorithms, and refactoring code for efficiency.
Expected B.Tech Graduation: June 2027.
        `;
        break;

      case 'skills':
        responseLine.innerHTML = `
<span class="output-success">[Languages]</span>     : Java, Python, C, JavaScript, SQL
<span class="output-success">[Backend]</span>       : Spring Boot, REST APIs, Node.js, Express, PHP
<span class="output-success">[Databases]</span>     : MySQL, PostgreSQL
<span class="output-success">[CS Fundamentals]</span>: Data Structures & Algorithms, OOP, DBMS
<span class="output-success">[Tools & Env]</span>   : Git, GitHub, IntelliJ, Android Studio, SonarQube
        `;
        break;

      case 'experience':
        responseLine.innerHTML = `
1. <span class="output-success">Web Developer Intern</span> @ Sysroot Solution Pvt. Ltd. (Apr 2026 - Present)
   - Working on School Management System dashboard.
   - Stack: React, PHP, Node.js, HTML, CSS.
2. <span class="output-success">Web Development Intern</span> @ Emancipation Edutech (Feb 2026 - May 2026)
   - Developed clean, responsive layouts, debugged web layouts.
   - Stack: HTML, CSS, Javascript.
        `;
        break;

      case 'projects':
        responseLine.innerHTML = `
1. <span class="output-success">AI-Based Travel Itinerary Generator</span> (Python, ML, Streamlit)
   - Personalized recommendations, map plots, travel constraints filters.
2. <span class="output-success">Automatic Ticket Vending Machine</span> (Core Java, OOP)
   - Route fare calculation logic, modular OOP architecture.
   - Type 'projects --detail' or scroll down for architecture specifics.
        `;
        break;

      case 'projects --detail':
      case 'project --detail':
        responseLine.innerHTML = `
* AI Itinerary Generator:
  Utilized the Jaipur tourist landmark records. Fits user travel weights 
  with dynamic Streamlit layouts and map coordinates plotting.
* Automatic Ticket Vending Machine:
  Applies zone route-based matrix fare algorithms. Employs separation 
  of concerns and strong object serialization concepts.
        `;
        break;

      case 'achievements':
        responseLine.innerHTML = `
- <span class="output-success">Winner</span>, Tech Spectrum Competition (₹5,000 Cash Prize)
- <span class="output-success">3rd Position</span>, Robo War Clash (₹2,000 Cash Prize)
- <span class="output-success">Selected Participant</span>, Smart India Hackathon (SIH)
- <span class="output-success">Certifications</span>: Android Development, Python 3, Generative AI Data Analytics
        `;
        break;

      case 'contact':
        responseLine.innerHTML = `
<span class="output-success">Email</span>  : prashantkumarmishra003@gmail.com
<span class="output-success">Phone</span>  : +91 9508180354
<span class="output-success">GitHub</span> : github.com/prashantkumarmishra003
<span class="output-success">LinkedIn</span>: linkedin.com/in/prashant-kumar-mishra-003
        `;
        break;

      case 'clear':
        terminalOutput.innerHTML = '';
        responseLine.remove();
        return;

      default:
        responseLine.innerHTML = `<span class="output-error">System Command Not Found: '${escapeHTML(rawCmd)}'. Type 'help' to review catalog.</span>`;
        break;
    }

    terminalOutput.appendChild(responseLine);
    // Scroll to bottom of terminal container
    terminalConsole.scrollTop = terminalConsole.scrollHeight;
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }
}

/* ==========================================================================
   4. Navbar adjustments and responsive menus
   ========================================================================== */
function initNavbar() {
  const header = document.getElementById('main-header');
  const menuToggle = document.getElementById('menu-toggle-btn');
  const navMenu = document.getElementById('nav-menu-list');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!header || !menuToggle || !navMenu) return;

  // Toggle mobile menu
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Scroll background swap
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    highlightNavOnScroll();
  });

  // Close mobile menu when clicking nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
      
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Track active menu highlight on scroll
  function highlightNavOnScroll() {
    const sections = document.querySelectorAll('section');
    let scrollPos = window.scrollY + 200; // Offset

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        const currentId = section.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
}

/* ==========================================================================
   5. Scroll Reveal animations via IntersectionObserver
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Reveal once
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add('active'));
  }
}

/* ==========================================================================
   6. Core Capabilities Filter Grid
   ========================================================================== */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.btn-filter');
  const skillCards = document.querySelectorAll('.skills-grid .skill-card');

  if (filterBtns.length === 0 || skillCards.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        const cardCategory = card.getAttribute('data-category');

        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================================================
   7. Projects Details Modal Controllers
   ========================================================================== */
function initProjectModals() {
  const openButtons = document.querySelectorAll('.open-modal');
  const closeButtons = document.querySelectorAll('.modal-close');
  const modals = document.querySelectorAll('.modal');

  if (openButtons.length === 0) return;

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetModalId = btn.getAttribute('data-modal');
      const targetModal = document.getElementById(targetModalId);
      
      if (targetModal) {
        targetModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
      }
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      modals.forEach(modal => modal.classList.remove('active'));
      document.body.style.overflow = 'auto'; // Restore scroll
    });
  });

  // Close when clicking backdrop
  window.addEventListener('click', (e) => {
    modals.forEach(modal => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  });
}

/* ==========================================================================
   8. Contact Transmission Form Simulator
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-console-form');
  const statusLog = document.getElementById('form-status-log');
  if (!form || !statusLog) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const senderName = document.getElementById('form-name').value;
    const senderEmail = document.getElementById('form-email').value;
    const senderMessage = document.getElementById('form-message').value;

    statusLog.style.display = 'block';
    statusLog.innerHTML = `<span class="output-success">Initializing handshake...</span>`;
    
    // Simulate secure transmit steps
    let steps = [
      "Establishing link with SMTP channel...",
      "Validating transmission parameters...",
      `Serializing message payload of size ${senderMessage.length} bytes...`,
      "Transmitting encrypted data package...",
      `<span class="output-success">Transmission Successful! System Response: 200 OK. Thanks ${senderName}!</span>`
    ];

    let currentStep = 0;
    const submitBtn = document.getElementById('btn-submit-transmission');
    submitBtn.disabled = true;
    submitBtn.innerText = "Transmitting...";

    function logStep() {
      if (currentStep < steps.length) {
        const newLine = document.createElement('div');
        newLine.innerHTML = `<span class="output-system">[SECURE_LOG]</span> ${steps[currentStep]}`;
        statusLog.appendChild(newLine);
        currentStep++;
        setTimeout(logStep, 600);
      } else {
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerText = "Transmit Data";
      }
    }

    setTimeout(logStep, 400);
  });
}

/* ==========================================================================
   9. Footer Diagnostic Systems Logs
   ========================================================================== */
function initSystemLogs() {
  const diagnosticEl = document.getElementById('footer-sys-logs');
  if (!diagnosticEl) return;

  function updateSystemMetrics() {
    const timeNow = new Date().toLocaleTimeString();
    const mockLatency = Math.floor(Math.random() * 15) + 5;
    diagnosticEl.textContent = `SYS_STATUS: ONLINE | LOCAL_TIME: ${timeNow} | PORT_LATENCY: ${mockLatency}ms | STACK: J2EE_REACT`;
  }

  setInterval(updateSystemMetrics, 3000);
  updateSystemMetrics();
}
