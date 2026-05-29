import { initParticleCanvas } from './particles.js';
import { initTypewriter, initScrollReveal } from './animations.js';
import { initTerminal } from './terminal.js';
import { initNavbar } from './navigation.js';

// DOM Bootstrapping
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
   1. Core Capabilities Filter Grid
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
   2. Projects Details Modal Controllers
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
   3. Contact Transmission Form Simulator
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
   4. Footer Diagnostic Systems Logs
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
