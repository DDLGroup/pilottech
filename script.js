/**
 * PILOT TECH - 3D Interactive Maintenance & Countdown Engine
 * Domain: pilottech.in
 * Phone: +91 8001100150 | Email: panelrepairsolution@gmail.com
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. 10-DAY AUTOMATED COUNTDOWN ENGINE
  // =========================================================================
  const COUNTDOWN_STORAGE_KEY = 'pilottech_countdown_target_v1';
  const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000; // 10 days in milliseconds

  // Elements
  const daysEl = document.getElementById('daysVal');
  const hoursEl = document.getElementById('hoursVal');
  const minutesEl = document.getElementById('minutesVal');
  const secondsEl = document.getElementById('secondsVal');
  const progressFill = document.getElementById('progressBarFill');
  const progressText = document.getElementById('progressPercent');
  const targetText = document.getElementById('countdownTargetText');

  // Initialize or fetch saved countdown target
  let targetTimestamp = localStorage.getItem(COUNTDOWN_STORAGE_KEY);

  if (!targetTimestamp || isNaN(targetTimestamp) || Number(targetTimestamp) <= Date.now()) {
    // Set 10 days from current moment
    targetTimestamp = Date.now() + TEN_DAYS_MS;
    localStorage.setItem(COUNTDOWN_STORAGE_KEY, targetTimestamp.toString());
  } else {
    targetTimestamp = Number(targetTimestamp);
  }

  // Format Target Date for header subtitle
  const targetDateObj = new Date(targetTimestamp);
  if (targetText) {
    const options = { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    targetText.textContent = `Target Launch: ${targetDateObj.toLocaleDateString(undefined, options)}`;
  }

  function updateCountdown() {
    const now = Date.now();
    const distance = targetTimestamp - now;

    if (distance <= 0) {
      if (daysEl) daysEl.textContent = '00';
      if (hoursEl) hoursEl.textContent = '00';
      if (minutesEl) minutesEl.textContent = '00';
      if (secondsEl) secondsEl.textContent = '00';
      if (progressFill) progressFill.style.width = '100%';
      if (progressText) progressText.textContent = '100% - Ready for Launch!';
      return;
    }

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Helper for 2 digits
    const pad = (num) => String(num).padStart(2, '0');

    if (daysEl) daysEl.textContent = pad(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minutesEl) minutesEl.textContent = pad(minutes);
    if (secondsEl) secondsEl.textContent = pad(seconds);

    // Calculate progress (Elapsed time out of 10 days)
    const elapsed = TEN_DAYS_MS - distance;
    const progressPercent = Math.min(100, Math.max(5, (elapsed / TEN_DAYS_MS) * 100));
    
    if (progressFill) {
      progressFill.style.width = `${progressPercent.toFixed(1)}%`;
    }
    if (progressText) {
      progressText.textContent = `${progressPercent.toFixed(1)}% Completed`;
    }
  }

  // Initial call and start interval
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // =========================================================================
  // 2. 3D CARD PARALLAX TILT EFFECT
  // =========================================================================
  const tiltCards = document.querySelectorAll('[data-tilt]');

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the element
      const y = e.clientY - rect.top;  // y position within the element

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const deltaX = (x - centerX) / centerX;
      const deltaY = (y - centerY) / centerY;

      const rotateX = -deltaY * 10; // degrees
      const rotateY = deltaX * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(10px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      card.style.transition = 'transform 0.5s ease';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease-out';
    });
  });

  // =========================================================================
  // 3. 3D NEON CANVAS BACKGROUND PARTICLES
  // =========================================================================
  const canvas = document.getElementById('bgCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 18000));
    const colors = ['#00f0ff', '#ff007f', '#8a2be2', '#00f59b', '#ffb703'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        alpha: Math.random() * 0.7 + 0.3
      });
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      // Draw connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = particles[i].color;
            ctx.globalAlpha = (1 - dist / 130) * 0.18;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
      }

      requestAnimationFrame(animateParticles);
    }

    animateParticles();
  }

  // =========================================================================
  // 4. TOAST NOTIFICATION UTILITY
  // =========================================================================
  window.showToast = function (message, icon = 'fa-check-circle') {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;

    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  };

  // =========================================================================
  // 5. NOTIFY FORM SUBMISSION
  // =========================================================================
  window.handleNotifySubmit = function (event) {
    event.preventDefault();
    const input = document.getElementById('notifyInput');
    const feedback = document.getElementById('notifyFeedback');
    const submitBtn = document.getElementById('submitBtn');

    if (!input || !input.value.trim()) return;

    const val = input.value.trim();

    // Basic email/phone validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9+\-\s]{8,15}$/;

    if (!emailRegex.test(val) && !phoneRegex.test(val)) {
      feedback.className = 'form-feedback feedback-error';
      feedback.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Please enter a valid email address or phone number.';
      return;
    }

    // Save lead to localStorage
    const existing = JSON.parse(localStorage.getItem('pilottech_leads') || '[]');
    existing.push({ contact: val, date: new Date().toISOString() });
    localStorage.setItem('pilottech_leads', JSON.stringify(existing));

    // UI Feedback
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Subscribed!</span> <i class="fa-solid fa-check"></i>';
    feedback.className = 'form-feedback feedback-success';
    feedback.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! We will notify you the moment pilottech.in goes live.';

    window.showToast('Notification registered successfully!', 'fa-bell');

    input.value = '';
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>Notify Me</span> <i class="fa-solid fa-paper-plane"></i>';
    }, 5000);
  };

  // =========================================================================
  // 6. COPY FULL CONTACT INFORMATION
  // =========================================================================
  window.copyContactInfo = function () {
    const contactText = `PILOT TECH (pilottech.in)\n` +
      `Proprietorship: MD IMRAN ALI MOLLA\n` +
      `GSTIN: 19FPCPM8674A1ZM\n` +
      `Phone: +91 8001100150\n` +
      `Email: panelrepairsolution@gmail.com\n` +
      `Address: Building No. 21, Shyamnagar, South 24 Parganas, West Bengal - 700135, India\n` +
      `Website: https://pilottech.in`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(contactText).then(() => {
        const copyBtnText = document.getElementById('copyBtnText');
        if (copyBtnText) copyBtnText.textContent = 'Copied to Clipboard!';
        window.showToast('Full contact & GST details copied to clipboard!', 'fa-copy');

        setTimeout(() => {
          if (copyBtnText) copyBtnText.textContent = 'Copy Full Contact Details';
        }, 3000);
      });
    } else {
      // Fallback
      const tempArea = document.createElement('textarea');
      tempArea.value = contactText;
      document.body.appendChild(tempArea);
      tempArea.select();
      document.execCommand('copy');
      document.body.removeChild(tempArea);
      window.showToast('Details copied to clipboard!', 'fa-copy');
    }
  };

  // =========================================================================
  // 7. CURRENT YEAR
  // =========================================================================
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

})();
