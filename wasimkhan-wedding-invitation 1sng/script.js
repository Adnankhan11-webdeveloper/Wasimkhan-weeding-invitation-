/* ==========================================================================
   WEDDING DATA CONFIGURATION
   Edit any value below to update the entire invitation without touching HTML.
   ========================================================================== */
const weddingData = {
  openingLine1: "IN THE NAME OF ALLAH",
  openingLine2: "THE MOST BENEFICENT AND MERCIFUL",

  eldersLine: "Late Mr. & Mrs. Abdul Majid Khan",
  invitationLine:
    "Take pleasure in inviting you to celebrate the \u2018RECEPTION\u2019 of their beloved Grandson",

  brideName: "Bakhtawar Ali Chishty",
  brideParents: "D/o Mr. Zahid Ali Chishty, Bilaspur (C.G.)",
  brideParentLine: "D/o Mr. Zahid Ali Chishty",
  brideCity: "Bilaspur (C.G.)",

  groomName: "Wasim Khan",
  groomParents: "S/o Mr. Abdul Latif Khan, Varanasi (U.P.)",
  groomParentLine: "S/o Mr. Abdul Latif Khan",
  groomCity: "Varanasi (U.P.)",

  eventName: "Reception",
  date: "13 January 2027",
  dateShort: "13 JAN 2027",
  day: "Wednesday",
  time: "After Namaz-e-Isha (7:00 PM) Onwards",
  timePrimary: "After Namaz-e-Isha",
  timeSecondary: "7:00 PM Onwards",
  countdownTargetISO: "2027-01-13T19:00:00+05:30",

  venueName: "Vill. Bankat Newada",
  venueAddress: "Post Mangalpur, Lohta, Distt. Varanasi (U.P.)",
  venueAddressLine1: "Post Mangalpur, Lohta",
  venueAddressLine2: "Distt. Varanasi (U.P.)",

  closingLine1: "Your Gracious Presence and DUAS",
  closingLine2: "Would Honour Our Joyous Occasion",

  // Add the exact Google Maps link here when ready (e.g. "https://maps.google.com/?q=...")
  mapUrl: "",

  // Audio track path (plays automatically with smooth fade-in when gate opens)
  musicSrc: "assets/audio/nasheed.mp3"
};

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
(function initInvitation() {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Silky Smooth Scroll with Velocity-Synced Motion Blur
  ------------------------------------------------------------------------ */
  let activeScrollRaf = null;

  function smoothScrollTo(targetEl, durationMs) {
    if (!targetEl) return;
    if (prefersReducedMotion) {
      targetEl.scrollIntoView({ behavior: "auto", block: "start" });
      return;
    }

    if (activeScrollRaf) {
      cancelAnimationFrame(activeScrollRaf);
      activeScrollRaf = null;
    }

    const suite = document.getElementById("invitation-suite");
    const startY = window.scrollY || window.pageYOffset;
    const rect = targetEl.getBoundingClientRect();
    const targetY = Math.max(0, startY + rect.top);
    const distance = targetY - startY;
    const duration = durationMs || 1150;
    let startTime = null;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);
      window.scrollTo(0, startY + distance * eased);

      // Subtle cinematic motion blur peaks at midpoint velocity and clears cleanly
      if (suite) {
        const velocityBell = Math.sin(progress * Math.PI);
        if (velocityBell > 0.25 && Math.abs(distance) > 120) {
          suite.classList.add("is-motion-gliding");
        } else {
          suite.classList.remove("is-motion-gliding");
        }
      }

      if (progress < 1) {
        activeScrollRaf = requestAnimationFrame(step);
      } else {
        if (suite) suite.classList.remove("is-motion-gliding");
        activeScrollRaf = null;
      }
    }

    activeScrollRaf = requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     Spawn Mini Cherry Blossom Petal Burst on Tap/Click
  ------------------------------------------------------------------------ */
  function spawnPetalBurst(clientX, clientY, count) {
    if (prefersReducedMotion) return;
    const total = count || 6;
    for (let i = 0; i < total; i++) {
      const petal = document.createElement("span");
      petal.className = "burst-petal";
      const angle = (Math.PI * 2 * i) / total + (Math.random() * 0.6 - 0.3);
      const dist = 42 + Math.random() * 54;
      const bx = Math.cos(angle) * dist;
      const by = Math.sin(angle) * dist - 14;
      const br = Math.round(Math.random() * 260 - 130) + "deg";
      petal.style.left = clientX + "px";
      petal.style.top = clientY + "px";
      petal.style.setProperty("--bx", bx.toFixed(1) + "px");
      petal.style.setProperty("--by", by.toFixed(1) + "px");
      petal.style.setProperty("--br", br);
      document.body.appendChild(petal);
      setTimeout(() => {
        if (petal.parentNode) petal.parentNode.removeChild(petal);
      }, 900);
    }
  }

  /* ------------------------------------------------------------------------
     3D Inward-Swinging Royal Double-Door Entrance
  ------------------------------------------------------------------------ */

  /* ------------------------------------------------------------------------
     Automatic Nasheed Audio Playback (starts smoothly when gate opens)
  ------------------------------------------------------------------------ */
  let musicPlaying = false;

  function fadeAudioIn(audioEl, targetVol, durationMs) {
    audioEl.volume = 0.05;
    const steps = 20;
    const stepTime = (durationMs || 1400) / steps;
    const volStep = (targetVol - 0.05) / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      audioEl.volume = Math.min(targetVol, 0.05 + volStep * current);
      if (current >= steps || audioEl.paused) {
        clearInterval(timer);
      }
    }, stepTime);
  }

  function startGateMusic() {
    const audioEl = document.getElementById("bg-nasheed");
    const toggleBtn = document.getElementById("music-toggle-btn");
    const toggleLabel = document.getElementById("music-toggle-label");
    if (!audioEl) return;

    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          fadeAudioIn(audioEl, 0.85, 1400);
          musicPlaying = true;
          if (toggleBtn) toggleBtn.hidden = false;
          if (toggleLabel) toggleLabel.textContent = "MUSIC ON";
        })
        .catch(() => {
          musicPlaying = false;
          if (toggleBtn) toggleBtn.hidden = false;
          if (toggleLabel) toggleLabel.textContent = "PLAY MUSIC";
        });
    } else {
      fadeAudioIn(audioEl, 0.85, 1400);
      musicPlaying = true;
      if (toggleBtn) toggleBtn.hidden = false;
      if (toggleLabel) toggleLabel.textContent = "MUSIC ON";
    }
  }

  function initMusicToggle() {
    const audioEl = document.getElementById("bg-nasheed");
    const toggleBtn = document.getElementById("music-toggle-btn");
    const toggleLabel = document.getElementById("music-toggle-label");
    if (!toggleBtn || !audioEl) return;

    toggleBtn.addEventListener("click", () => {
      if (audioEl.paused) {
        audioEl.volume = 0.85;
        audioEl.play().catch(() => {});
        musicPlaying = true;
        if (toggleLabel) toggleLabel.textContent = "MUSIC ON";
        toggleBtn.setAttribute("aria-label", "Pause background music");
      } else {
        audioEl.pause();
        musicPlaying = false;
        if (toggleLabel) toggleLabel.textContent = "MUSIC PAUSED";
        toggleBtn.setAttribute("aria-label", "Resume background music");
      }
    });
  }

  function initDoorEntrance() {
    const overlay = document.getElementById("door-overlay");
    const openBtn = document.getElementById("open-door-btn");
    const suite = document.getElementById("invitation-suite");
    if (!overlay || !openBtn) return;

    let entered = false;

    function openDoors(event) {
      if (entered) return;
      entered = true;

      const cx = event && event.clientX ? event.clientX : window.innerWidth / 2;
      const cy = event && event.clientY ? event.clientY : window.innerHeight / 2;
      spawnPetalBurst(cx, cy, 12);

      // Start YouTube music synchronously on tap gesture (no permission prompt)
      startGateMusic();

      // Step 1: Real wooden gates swing INWARD in 3D while camera glides forward
      overlay.classList.add("is-opening");

      // Step 2: Suite behind the doors smoothly zooms into crisp focus
      setTimeout(() => {
        if (suite) suite.classList.remove("suite--behind-doors");
      }, 320);

      // Step 3: Unlock scroll and fade out doorway cleanly once inside
      setTimeout(() => {
        overlay.classList.add("is-entered");
        document.body.classList.remove("doors-locked");
      }, 1320);
    }

    openBtn.addEventListener("click", openDoors);

    // Allow tapping anywhere on the closed door medallion/overlay too
    overlay.addEventListener("click", (e) => {
      if (e.target !== openBtn && !openBtn.contains(e.target)) {
        openDoors(e);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bind weddingData to DOM
  ------------------------------------------------------------------------ */
  function bindWeddingData() {
    const fieldMap = {
      openingLine1: weddingData.openingLine1,
      openingLine2: weddingData.openingLine2,
      eldersLine: weddingData.eldersLine,
      invitationLine: weddingData.invitationLine,
      groomName: weddingData.groomName,
      groomParentLine: weddingData.groomParentLine,
      groomCity: weddingData.groomCity,
      brideName: weddingData.brideName,
      brideParentLine: weddingData.brideParentLine,
      brideCity: weddingData.brideCity,
      eventNameUpper: weddingData.eventName.toUpperCase(),
      dateBanner: `${weddingData.dateShort} \u2014 ${weddingData.day.toUpperCase()}`,
      fullDateWithDay: `${weddingData.date}, ${weddingData.day}`,
      timeShort: `${weddingData.timePrimary} \u00B7 ${weddingData.timeSecondary}`,
      timePrimary: weddingData.timePrimary.toUpperCase(),
      timeSecondary: weddingData.timeSecondary.toUpperCase(),
      timePrimaryTitle: weddingData.timePrimary,
      timeSecondaryTitle: "(7:00 PM) Onwards",
      venueName: weddingData.venueName,
      venueAddressLine1: weddingData.venueAddressLine1,
      venueAddressLine2: weddingData.venueAddressLine2,
      closingLine1: weddingData.closingLine1,
      closingLine2: weddingData.closingLine2
    };

    document.querySelectorAll("[data-field]").forEach((el) => {
      const key = el.getAttribute("data-field");
      if (key && Object.prototype.hasOwnProperty.call(fieldMap, key)) {
        el.textContent = fieldMap[key];
      }
    });
  }

  /* ------------------------------------------------------------------------
     Opening Screen: Smooth Tap & Swipe-Up Transition
  ------------------------------------------------------------------------ */
  function initScrollCue() {
    const btn = document.getElementById("scroll-to-intro");
    const opening = document.getElementById("opening");
    const target = document.getElementById("introduction");
    if (!target) return;

    if (btn) {
      btn.addEventListener("click", () => {
        smoothScrollTo(target, 1150);
      });
    }

    if (opening) {
      let touchStartY = null;
      opening.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches && e.touches.length === 1) {
            touchStartY = e.touches[0].clientY;
          }
        },
        { passive: true }
      );

      opening.addEventListener(
        "touchend",
        (e) => {
          if (touchStartY === null || !e.changedTouches || !e.changedTouches.length) return;
          const deltaY = touchStartY - e.changedTouches[0].clientY;
          touchStartY = null;
          if (deltaY > 42 && window.scrollY < 40) {
            smoothScrollTo(target, 1100);
          }
        },
        { passive: true }
      );
    }
  }

  /* ------------------------------------------------------------------------
     Scroll-Driven Motion-Blur Staggered Reveal
  ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
  }

  /* ------------------------------------------------------------------------
     Realistic Physical Interactive Envelope Sequence
  ------------------------------------------------------------------------ */
  function initEnvelopeInteraction() {
    const envelope = document.getElementById("wedding-envelope");
    const stage = document.getElementById("envelope-stage");
    const instruction = document.getElementById("envelope-instruction");
    const toggleBtn = document.getElementById("envelope-toggle-btn");
    const replayBtn = document.getElementById("envelope-replay-btn");
    const btnLabel = document.getElementById("envelope-btn-label");
    const detailsSection = document.getElementById("reception-details");

    if (!envelope || !stage) return;

    let isOpen = false;
    let isAnimating = false;
    let timers = [];

    function clearTimers() {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
    }

    function openEnvelope() {
      if (isOpen || isAnimating) return;
      isAnimating = true;
      clearTimers();

      envelope.classList.add("is-pressing");
      stage.classList.add("is-pressing-stage");

      timers.push(
        setTimeout(() => {
          envelope.classList.remove("is-pressing");
          stage.classList.remove("is-pressing-stage");
          envelope.classList.add("is-unsealing");
        }, 170)
      );

      timers.push(
        setTimeout(() => {
          envelope.classList.add("is-seal-broken", "is-flap-open");
          stage.classList.add("is-opened");
        }, 620)
      );

      timers.push(
        setTimeout(() => {
          envelope.classList.add("is-card-pulling");
        }, 1160)
      );

      timers.push(
        setTimeout(() => {
          envelope.classList.remove("is-card-pulling");
          envelope.classList.add("is-card-settled");
          envelope.setAttribute("aria-expanded", "true");
          if (instruction) {
            instruction.textContent = "Your reception invitation is open";
          }
          if (btnLabel) {
            btnLabel.textContent = "VIEW RECEPTION DETAILS";
          }
          if (replayBtn) {
            replayBtn.hidden = false;
          }
          isOpen = true;
          isAnimating = false;
        }, 1780)
      );

      timers.push(
        setTimeout(() => {
          if (detailsSection) {
            smoothScrollTo(detailsSection, 1250);
          }
        }, 2850)
      );
    }

    function closeEnvelope() {
      if (!isOpen || isAnimating) return;
      isAnimating = true;
      clearTimers();

      envelope.classList.remove("is-card-settled");
      envelope.classList.add("is-card-pulling");

      timers.push(
        setTimeout(() => {
          envelope.classList.remove("is-card-pulling");
        }, 420)
      );

      timers.push(
        setTimeout(() => {
          envelope.classList.remove("is-flap-open");
          stage.classList.remove("is-opened");
        }, 980)
      );

      timers.push(
        setTimeout(() => {
          envelope.classList.remove("is-seal-broken", "is-unsealing");
          envelope.setAttribute("aria-expanded", "false");
          if (instruction) {
            instruction.textContent = "Tap or swipe up on the wax seal to open your invitation";
          }
          if (btnLabel) {
            btnLabel.textContent = "OPEN INVITATION";
          }
          if (replayBtn) {
            replayBtn.hidden = true;
          }
          isOpen = false;
          isAnimating = false;
        }, 1520)
      );
    }

    function handlePrimaryTrigger() {
      if (!isOpen) {
        openEnvelope();
      } else if (detailsSection) {
        smoothScrollTo(detailsSection, 1150);
      }
    }

    envelope.addEventListener("click", handlePrimaryTrigger);
    envelope.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handlePrimaryTrigger();
      }
    });

    let envTouchStartY = null;
    envelope.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches && e.touches.length === 1) {
          envTouchStartY = e.touches[0].clientY;
        }
      },
      { passive: true }
    );

    envelope.addEventListener(
      "touchend",
      (e) => {
        if (envTouchStartY === null || !e.changedTouches || !e.changedTouches.length) return;
        const deltaY = envTouchStartY - e.changedTouches[0].clientY;
        envTouchStartY = null;
        if (deltaY > 28) {
          handlePrimaryTrigger();
        }
      },
      { passive: true }
    );

    if (toggleBtn) {
      toggleBtn.addEventListener("click", handlePrimaryTrigger);
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", closeEnvelope);
    }
  }

  /* ------------------------------------------------------------------------
     Live Countdown Timer -> 13 January 2027, 7:00 PM IST
  ------------------------------------------------------------------------ */
  let countdownIntervalId = null;

  function initCountdown() {
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minutesEl = document.getElementById("cd-minutes");
    const secondsEl = document.getElementById("cd-seconds");
    const headingEl = document.getElementById("countdown-heading");

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const targetTime = new Date(weddingData.countdownTargetISO).getTime();

    function pad(num) {
      return String(Math.max(0, num)).padStart(2, "0");
    }

    function update() {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        if (headingEl) {
          headingEl.textContent = "THE RECEPTION CELEBRATION HAS BEGUN";
        }
        if (countdownIntervalId) {
          clearInterval(countdownIntervalId);
          countdownIntervalId = null;
        }
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      daysEl.textContent = String(days).padStart(2, "0");
      hoursEl.textContent = pad(hours);
      minutesEl.textContent = pad(minutes);
      secondsEl.textContent = pad(seconds);
    }

    if (countdownIntervalId) clearInterval(countdownIntervalId);
    update();
    countdownIntervalId = setInterval(update, 1000);
  }

  /* ------------------------------------------------------------------------
     Venue Location Button (Configurable weddingData.mapUrl)
  ------------------------------------------------------------------------ */
  function initLocationButton() {
    const locationBtn = document.getElementById("view-location-btn");
    const notice = document.getElementById("location-notice");
    const noticeText = document.getElementById("location-notice-text");
    const copyBtn = document.getElementById("copy-address-btn");

    if (!locationBtn) return;

    const fullAddress = `${weddingData.venueName}, ${weddingData.venueAddress}`;

    locationBtn.addEventListener("click", () => {
      const configuredUrl = (weddingData.mapUrl || "").trim();
      if (configuredUrl) {
        window.open(configuredUrl, "_blank", "noopener,noreferrer");
        return;
      }

      if (notice && noticeText) {
        noticeText.textContent =
          `Map link can be configured via weddingData.mapUrl in script.js. Venue: ${fullAddress}`;
        notice.hidden = false;
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const markCopied = () => {
          copyBtn.textContent = "ADDRESS COPIED";
          setTimeout(() => {
            copyBtn.textContent = "COPY ADDRESS";
          }, 2200);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(fullAddress)
            .then(markCopied)
            .catch(() => fallbackCopy(fullAddress, markCopied));
        } else {
          fallbackCopy(fullAddress, markCopied);
        }
      });
    }
  }

  function fallbackCopy(text, onDone) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (_err) {
      // Ignore if clipboard access is blocked
    }
    document.body.removeChild(textarea);
  }

  /* ------------------------------------------------------------------------
     Rich Button Animations: Pop-Up Spring + Tap Ripple + Petal Burst
  ------------------------------------------------------------------------ */
  function initButtonAnimations() {
    document.querySelectorAll(".peach-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        btn.classList.remove("is-popping");
        void btn.offsetWidth;
        btn.classList.add("is-popping");

        // Expanding orchid-pink ripple at tap point
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "btn-ripple";
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = size + "px";
        ripple.style.height = size + "px";
        ripple.style.left = ((e.clientX || rect.left + rect.width / 2) - rect.left) + "px";
        ripple.style.top = ((e.clientY || rect.top + rect.height / 2) - rect.top) + "px";
        btn.appendChild(ripple);
        setTimeout(() => {
          if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
        }, 700);

        // Delicate cherry blossom petal flutter outward
        const cx = e.clientX || rect.left + rect.width / 2;
        const cy = e.clientY || rect.top + rect.height / 2;
        spawnPetalBurst(cx, cy, 5);
      });

      btn.addEventListener("animationend", () => {
        btn.classList.remove("is-popping");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindWeddingData();
    initDoorEntrance();
    initScrollCue();
    initScrollReveals();
    initEnvelopeInteraction();
    initCountdown();
    initLocationButton();
    initButtonAnimations();
    initMusicToggle();
  });
})();
