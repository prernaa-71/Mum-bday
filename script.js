/**
 * =====================================================================
 *  MOM'S BIRTHDAY STORYBOOK — INTERACTIVE SCRIPT
 * =====================================================================
 *  All customizable dates, text, photos, video, flower sticker, and
 *  music tracks live in config.js.
 */

(function () {
  "use strict";

  const config = window.BIRTHDAY_CONFIG;
  if (!config) {
    console.error("BIRTHDAY_CONFIG not found. Ensure config.js loads before script.js.");
    return;
  }

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const urlParams = new URLSearchParams(window.location.search);
  const previewMode = urlParams.get("preview"); // "countdown" | "celebration" | null

  // Cached DOM references
  const dom = {
    countdownView: document.getElementById("countdown-view"),
    celebrationView: document.getElementById("celebration-view"),
    transitionVeil: document.getElementById("transition-veil"),
    transitionVeilText: document.getElementById("transition-veil-text"),
    confettiCanvas: document.getElementById("confetti-canvas"),
    floatingPetals: document.getElementById("floating-petals"),

    // Countdown elements
    cdEyebrow: document.getElementById("countdown-eyebrow"),
    cdHeading: document.getElementById("countdown-heading"),
    cdSubtitle: document.getElementById("countdown-subtitle"),
    targetDateDisplay: document.getElementById("target-date-display"),
    cdDays: document.getElementById("cd-days"),
    cdHours: document.getElementById("cd-hours"),
    cdMinutes: document.getElementById("cd-minutes"),
    cdSeconds: document.getElementById("cd-seconds"),
    cdSrLive: document.getElementById("countdown-sr-live"),
    cdUnlockHint: document.getElementById("countdown-unlock-hint"),
    cdMusicCta: document.getElementById("countdown-music-cta"),
    cdMusicCtaLabel: document.getElementById("countdown-music-cta-label"),

    // Celebration elements
    celEyebrow: document.getElementById("celebration-eyebrow"),
    celHeading: document.getElementById("celebration-heading"),
    celIntro: document.getElementById("celebration-intro"),
    confettiBtn: document.getElementById("more-confetti-btn"),
    confettiBtnLabel: document.getElementById("confetti-btn-label"),
    photoGallery: document.getElementById("photo-gallery"),

    // Choices
    choicesEyebrow: document.getElementById("choices-eyebrow"),
    choicesHeading: document.getElementById("choices-heading"),
    choicesSubtitle: document.getElementById("choices-subtitle"),
    giftBtn: document.getElementById("choice-gift-btn"),
    giftTitle: document.getElementById("choice-gift-title"),
    giftHint: document.getElementById("choice-gift-hint"),
    messageBtn: document.getElementById("choice-message-btn"),
    messageTitle: document.getElementById("choice-message-title"),
    messageHint: document.getElementById("choice-message-hint"),
    flowersBtn: document.getElementById("choice-flowers-btn"),
    flowersTitle: document.getElementById("choice-flowers-title"),
    flowersHint: document.getElementById("choice-flowers-hint"),

    // Cake
    cakeEyebrow: document.getElementById("cake-eyebrow"),
    cakeHeading: document.getElementById("cake-heading"),
    cakeBtn: document.getElementById("cake-btn"),
    cakeWrapper: document.getElementById("cake-wrapper"),
    cakePrompt: document.getElementById("cake-prompt"),
    cakeReveal: document.getElementById("cake-message-reveal"),
    cakeRevealTitle: document.getElementById("cake-reveal-title"),
    cakeRevealMessage: document.getElementById("cake-reveal-message"),
    cakeRevealSignature: document.getElementById("cake-reveal-signature"),
    cakeResetBtn: document.getElementById("cake-reset-btn"),
    footerNote: document.getElementById("footer-love-note"),

    // Music player
    audio: document.getElementById("bg-audio"),
    musicPlayer: document.getElementById("music-player"),
    musicToggleBtn: document.getElementById("music-toggle-btn"),
    musicNextBtn: document.getElementById("music-next-btn"),
    musicMuteBtn: document.getElementById("music-mute-btn"),
    musicVolume: document.getElementById("music-volume"),
    musicTrackTitle: document.getElementById("music-track-title"),
    musicStatusText: document.getElementById("music-status-text"),
    tapToPlayBanner: document.getElementById("tap-to-play-banner"),
    tapToPlayLabel: document.getElementById("tap-to-play-label"),

    // Gift video modal
    giftModal: document.getElementById("gift-modal"),
    giftModalTitle: document.getElementById("gift-modal-title"),
    giftModalSubtitle: document.getElementById("gift-modal-subtitle"),
    giftVideo: document.getElementById("gift-video"),
    videoFallback: document.getElementById("video-fallback"),
    videoMissingTitle: document.getElementById("video-missing-title"),
    videoMissingHint: document.getElementById("video-missing-hint"),
    videoControls: document.getElementById("video-controls"),
    videoPlayPauseBtn: document.getElementById("video-play-pause-btn"),
    videoReplayBtn: document.getElementById("video-replay-btn"),
    videoTimeLabel: document.getElementById("video-time-label"),

    // Message modal
    messageModal: document.getElementById("message-modal"),
    messageModalTitle: document.getElementById("message-modal-title"),
    typedMessageBody: document.getElementById("typed-message-body"),
    srFullMessage: document.getElementById("sr-full-message"),
    paperClosingBlock: document.getElementById("paper-closing-block"),
    paperClosingLine: document.getElementById("paper-closing-line"),
    paperSignature: document.getElementById("paper-signature"),
    messageSkipBtn: document.getElementById("message-skip-btn"),
    messageReplayBtn: document.getElementById("message-replay-btn"),

    // Flowers modal
    flowersModal: document.getElementById("flowers-modal"),
    flowersModalTitle: document.getElementById("flowers-modal-title"),
    flowerRevealStage: document.getElementById("flower-reveal-stage"),
    flowerStickerImg: document.getElementById("flower-sticker-img"),
    flowerFallbackSticker: document.getElementById("flower-fallback-sticker"),
    flowerMissingHint: document.getElementById("flower-missing-hint"),
    flowersModalCaption: document.getElementById("flowers-modal-caption"),

    // Photo modal
    photoModal: document.getElementById("photo-modal"),
    photoModalStage: document.getElementById("photo-modal-stage"),
    photoModalCaption: document.getElementById("photo-modal-caption"),
  };

  /* ===================================================================
     1. TIMEZONE-ACCURATE BIRTHDAY DATE PARSING
     =================================================================== */

  function getTimeZoneOffsetMs(date, timeZone) {
    try {
      const dtf = new Intl.DateTimeFormat("en-US", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      const parts = dtf.formatToParts(date);
      const map = {};
      for (const part of parts) {
        if (part.type !== "literal") map[part.type] = Number(part.value);
      }
      const hour = map.hour === 24 ? 0 : map.hour;
      const asUtc = Date.UTC(
        map.year,
        map.month - 1,
        map.day,
        hour,
        map.minute,
        map.second
      );
      return asUtc - date.getTime();
    } catch {
      return -date.getTimezoneOffset() * 60000;
    }
  }

  function parseBirthdayTimestamp(birthdayCfg) {
    const [y, m, d] = (birthdayCfg.date || "2026-12-25").split("-").map(Number);
    const [hh, mm] = (birthdayCfg.time || "00:00").split(":").map(Number);
    const timeZone = birthdayCfg.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone;

    const naiveUtc = Date.UTC(y, (m || 1) - 1, d || 1, hh || 0, mm || 0, 0);
    // Two-pass adjustment handles DST boundaries accurately
    const firstOffset = getTimeZoneOffsetMs(new Date(naiveUtc), timeZone);
    let targetMs = naiveUtc - firstOffset;
    const secondOffset = getTimeZoneOffsetMs(new Date(targetMs), timeZone);
    targetMs = naiveUtc - secondOffset;

    let formattedLabel = `${birthdayCfg.date} · ${birthdayCfg.time} (${timeZone})`;
    try {
      formattedLabel = new Intl.DateTimeFormat("en-US", {
        timeZone,
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
      }).format(new Date(targetMs));
    } catch {
      // Keep fallback string
    }

    return { targetMs, formattedLabel };
  }

  const birthdayTarget = parseBirthdayTimestamp(config.birthday);

  /* ===================================================================
     2. POPULATE CONFIGURABLE TEXT & ASSETS
     =================================================================== */

  function populateTextContent() {
    document.title = `${config.celebration.heading} — A Little Storybook`;
    dom.transitionVeilText.textContent = config.celebration.heading;

    // Countdown
    dom.cdEyebrow.textContent = config.countdown.eyebrow;
    dom.cdHeading.textContent = config.countdown.heading;
    dom.cdSubtitle.textContent = config.countdown.subtitle;
    dom.targetDateDisplay.textContent = `${config.countdown.dateLabelPrefix} ${birthdayTarget.formattedLabel}`;
    dom.cdUnlockHint.textContent = config.countdown.unlockHint;
    dom.tapToPlayLabel.textContent = config.music.tapToPlayLabel;
    dom.cdMusicCtaLabel.textContent = config.music.tapToPlayLabel;

    // Celebration
    dom.celEyebrow.textContent = config.celebration.eyebrow;
    dom.celHeading.textContent = config.celebration.heading;
    dom.celIntro.textContent = config.celebration.intro;
    dom.confettiBtnLabel.textContent = config.celebration.confettiButtonLabel;

    // Choices
    dom.choicesEyebrow.textContent = config.choices.sectionEyebrow;
    dom.choicesHeading.textContent = config.choices.sectionHeading;
    dom.choicesSubtitle.textContent = config.choices.sectionSubtitle;

    dom.giftTitle.textContent = config.choices.gift.cardTitle;
    dom.giftHint.textContent = config.choices.gift.cardHint;
    dom.giftModalTitle.textContent = config.choices.gift.modalTitle;
    dom.giftModalSubtitle.textContent = config.choices.gift.modalSubtitle;
    dom.videoMissingTitle.textContent = config.choices.gift.missingTitle;
    dom.videoMissingHint.textContent = config.choices.gift.missingHint;

    dom.messageTitle.textContent = config.choices.message.cardTitle;
    dom.messageHint.textContent = config.choices.message.cardHint;
    dom.messageModalTitle.textContent = config.choices.message.salutation;
    dom.paperClosingLine.textContent = config.choices.message.closing;
    dom.paperSignature.textContent =
      config.choices.message.signature || config.names.from;

    dom.flowersTitle.textContent = config.choices.flowers.cardTitle;
    dom.flowersHint.textContent = config.choices.flowers.cardHint;
    dom.flowersModalTitle.textContent = config.choices.flowers.modalTitle;
    dom.flowersModalCaption.textContent = config.choices.flowers.caption;
    dom.flowerStickerImg.alt = config.choices.flowers.stickerAlt;
    dom.flowerMissingHint.textContent = config.choices.flowers.missingHint;

    // Cake
    dom.cakeEyebrow.textContent = config.cake.eyebrow;
    dom.cakeHeading.textContent = config.cake.heading;
    dom.cakePrompt.textContent = config.cake.prompt;
    dom.cakeBtn.setAttribute("aria-label", config.cake.cutButtonAria);
    dom.cakeRevealTitle.textContent = config.cake.revealTitle;
    dom.cakeRevealMessage.textContent = config.cake.revealMessage;
    dom.cakeRevealSignature.textContent = config.cake.revealSignature;
    dom.cakeResetBtn.textContent = config.cake.resetButtonLabel;
    dom.footerNote.textContent = `Made with endless love for ${config.names.mom} ♥`;
  }

  /* ===================================================================
     3. AMBIENT PETALS & CONFETTI CANVAS
     =================================================================== */

  function initFloatingPetals() {
    if (prefersReducedMotion || !dom.floatingPetals) return;
    const symbols = ["✿", "❀", "✦", "♡", "·"];
    const colors = ["#e99fb2", "#f3c677", "#9bc2a7", "#c6b2e5", "#f0a9ba"];
    const count = 14;

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "floating-petal";
      el.textContent = symbols[i % symbols.length];
      el.style.left = `${(i * 7.3 + Math.random() * 5) % 98}%`;
      el.style.color = colors[i % colors.length];
      el.style.fontSize = `${12 + Math.random() * 10}px`;
      el.style.animationDuration = `${13 + Math.random() * 12}s`;
      el.style.animationDelay = `${-Math.random() * 18}s`;
      el.style.setProperty("--drift-x", `${-40 + Math.random() * 80}px`);
      fragment.appendChild(el);
    }
    dom.floatingPetals.appendChild(fragment);
  }

  const confetti = (function createConfettiEngine() {
    const canvas = dom.confettiCanvas;
    if (!canvas) return { burst: () => {} };
    const ctx = canvas.getContext("2d");
    const particles = [];
    const palette = ["#f7c6d0", "#e58ca3", "#fde4b0", "#f3c677", "#c9dec8", "#e4d8f5", "#fff3e6"];
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener("resize", resize);
    resize();

    function spawn(originX, originY, count) {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
        const speed = 4 + Math.random() * 8.5;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          size: 5 + Math.random() * 6,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.24,
          color: palette[Math.floor(Math.random() * palette.length)],
          shape: Math.random() < 0.35 ? "circle" : Math.random() < 0.7 ? "rect" : "heart",
          gravity: 0.14 + Math.random() * 0.06,
          life: 0,
          maxLife: 110 + Math.random() * 75,
        });
      }
    }

    function drawHeart(size) {
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.55);
      ctx.bezierCurveTo(-s * 1.4, -s * 0.3, -s * 0.8, -s * 1.4, 0, -s * 0.55);
      ctx.bezierCurveTo(s * 0.8, -s * 1.4, s * 1.4, -s * 0.3, 0, s * 0.55);
      ctx.fill();
    }

    function loop() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.992;
        p.rotation += p.vRot;

        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        if (alpha <= 0 || p.y > window.innerHeight + 30) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === "heart") {
          drawHeart(p.size);
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    }

    function burst(opts = {}) {
      if (prefersReducedMotion) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const count = opts.count || 72;
      if (opts.originX !== undefined && opts.originY !== undefined) {
        spawn(opts.originX, opts.originY, count);
      } else {
        spawn(w * 0.25, h * 0.34, Math.floor(count * 0.5));
        spawn(w * 0.75, h * 0.34, Math.floor(count * 0.5));
      }
      if (!rafId) rafId = requestAnimationFrame(loop);
    }

    return { burst };
  })();

  /* ===================================================================
     4. PERSISTENT BACKGROUND MUSIC PLAYLIST
     =================================================================== */

  const musicState = {
    playlist: Array.isArray(config.music.playlist) ? config.music.playlist : [],
    index: 0,
    failedCount: 0,
    unavailable: false,
    userPaused: false,
    pausedForVideo: false,
    lastVolume: clampNumber(config.music.defaultVolume, 0, 1, 0.45),
  };

  function clampNumber(value, min, max, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function setTapToPlayVisible(visible) {
    dom.tapToPlayBanner.hidden = !visible;
    const countdownVisible = !dom.countdownView.hidden;
    dom.cdMusicCta.hidden = !(visible && countdownVisible);
  }

  function updateMusicUI(statusOverride) {
    const track = musicState.playlist[musicState.index];
    const isPlaying = !dom.audio.paused && !dom.audio.ended;
    const isMuted = dom.audio.muted || dom.audio.volume === 0;

    dom.musicPlayer.classList.toggle("is-playing", isPlaying);
    dom.musicPlayer.classList.toggle("is-muted", isMuted);

    dom.musicToggleBtn.setAttribute("aria-pressed", String(isPlaying));
    dom.musicToggleBtn.setAttribute(
      "aria-label",
      isPlaying ? "Pause background music" : "Play background music"
    );
    dom.musicMuteBtn.setAttribute("aria-pressed", String(isMuted));
    dom.musicMuteBtn.setAttribute(
      "aria-label",
      isMuted ? "Unmute background music" : "Mute background music"
    );

    if (musicState.unavailable || musicState.playlist.length === 0) {
      dom.musicTrackTitle.textContent = "Playlist ready";
      dom.musicStatusText.textContent =
        statusOverride || "Add tracks in assets/music";
      dom.musicToggleBtn.disabled = true;
      dom.musicNextBtn.disabled = true;
      setTapToPlayVisible(false);
      return;
    }

    dom.musicToggleBtn.disabled = false;
    dom.musicNextBtn.disabled = musicState.playlist.length <= 1;
    dom.musicTrackTitle.textContent = track ? track.title : "Music";

    if (statusOverride) {
      dom.musicStatusText.textContent = statusOverride;
    } else if (isPlaying) {
      dom.musicStatusText.textContent = `Playing · ${musicState.index + 1} of ${musicState.playlist.length}`;
    } else if (musicState.pausedForVideo) {
      dom.musicStatusText.textContent = "Paused for video";
    } else {
      dom.musicStatusText.textContent = "Paused";
    }
  }

  function loadTrack(index) {
    if (musicState.playlist.length === 0) {
      musicState.unavailable = true;
      updateMusicUI();
      return;
    }
    musicState.index = (index + musicState.playlist.length) % musicState.playlist.length;
    const track = musicState.playlist[musicState.index];
    dom.audio.src = track.src;
    dom.audio.load();
    updateMusicUI("Loading track…");
  }

  function attemptPlay(isAuto = false) {
    if (musicState.unavailable || musicState.playlist.length === 0) return;

    const playPromise = dom.audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          musicState.failedCount = 0;
          musicState.userPaused = false;
          setTapToPlayVisible(false);
          updateMusicUI();
        })
        .catch((err) => {
          if (err && err.name === "NotAllowedError") {
            setTapToPlayVisible(true);
            updateMusicUI(isAuto ? "Tap to start music" : "Paused");
          } else {
            // Track failed to decode/load — error listener handles skipping cleanly
            updateMusicUI("Track unavailable");
          }
        });
    }
  }

  function initMusicPlayer() {
    dom.audio.volume = musicState.lastVolume;
    dom.musicVolume.value = String(musicState.lastVolume);

    if (musicState.playlist.length === 0) {
      musicState.unavailable = true;
      updateMusicUI();
      return;
    }

    dom.audio.addEventListener("playing", () => {
      musicState.failedCount = 0;
      setTapToPlayVisible(false);
      updateMusicUI();
    });

    dom.audio.addEventListener("pause", () => {
      updateMusicUI();
    });

    dom.audio.addEventListener("ended", () => {
      musicState.failedCount = 0;
      loadTrack(musicState.index + 1);
      if (!musicState.userPaused && !musicState.pausedForVideo) {
        attemptPlay(false);
      }
    });

    dom.audio.addEventListener("error", () => {
      musicState.failedCount++;
      if (musicState.failedCount >= musicState.playlist.length) {
        musicState.unavailable = true;
        setTapToPlayVisible(false);
        updateMusicUI("Add MP3s in assets/music");
        return;
      }
      loadTrack(musicState.index + 1);
      if (!musicState.userPaused) {
        attemptPlay(true);
      }
    });

    loadTrack(0);

    dom.musicToggleBtn.addEventListener("click", () => {
      if (dom.audio.paused) {
        musicState.pausedForVideo = false;
        attemptPlay(false);
      } else {
        musicState.userPaused = true;
        dom.audio.pause();
        setTapToPlayVisible(false);
        updateMusicUI();
      }
    });

    dom.musicNextBtn.addEventListener("click", () => {
      const shouldResume = !dom.audio.paused;
      musicState.failedCount = 0;
      loadTrack(musicState.index + 1);
      if (shouldResume) {
        attemptPlay(false);
      } else {
        updateMusicUI("Ready to play");
      }
    });

    dom.musicVolume.addEventListener("input", () => {
      const val = clampNumber(dom.musicVolume.value, 0, 1, 0.45);
      dom.audio.volume = val;
      if (val > 0) {
        dom.audio.muted = false;
        musicState.lastVolume = val;
      } else {
        dom.audio.muted = true;
      }
      updateMusicUI();
    });

    dom.musicMuteBtn.addEventListener("click", () => {
      if (dom.audio.muted || dom.audio.volume === 0) {
        dom.audio.muted = false;
        const restore = musicState.lastVolume > 0 ? musicState.lastVolume : 0.45;
        dom.audio.volume = restore;
        dom.musicVolume.value = String(restore);
      } else {
        dom.audio.muted = true;
      }
      updateMusicUI();
    });

    const handleTapToPlay = () => {
      musicState.userPaused = false;
      musicState.pausedForVideo = false;
      attemptPlay(false);
    };

    dom.tapToPlayBanner.addEventListener("click", handleTapToPlay);
    dom.cdMusicCta.addEventListener("click", handleTapToPlay);

    if (config.music.autoplayAttempt) {
      attemptPlay(true);
    } else {
      setTapToPlayVisible(true);
      updateMusicUI("Tap to start music");
    }
  }

  /* ===================================================================
     5. THREE POLAROID PHOTO FRAMES + LIGHTBOX
     =================================================================== */

  function createPhotoPlaceholderMarkup(photo, index) {
    const label = photo.badge || `Memory 0${index + 1}`;
    const filename = photo.src ? photo.src.split("/").pop() : `photo-${index + 1}.jpg`;
    return `
      <div class="photo-placeholder">
        <span class="photo-placeholder-badge">${escapeHtml(label)}</span>
        <svg viewBox="0 0 88 72" width="76" height="62" fill="none" aria-hidden="true">
          <rect x="6" y="16" width="76" height="48" rx="10" fill="#fffaf4" stroke="#d99aaa" stroke-width="2.5"/>
          <path d="M27 16 L32 8 H56 L61 16" fill="#fffaf4" stroke="#d99aaa" stroke-width="2.5" stroke-linejoin="round"/>
          <circle cx="44" cy="40" r="14" fill="#fde8ec" stroke="#d99aaa" stroke-width="2.4"/>
          <path d="M44 35.8 C42.3 33.8, 39 34.8, 39 37.5 C39 40.9, 44 44.3, 44 44.3 C44 44.3, 49 40.9, 49 37.5 C49 34.8, 45.7 33.8, 44 35.8 Z" fill="#df8299"/>
          <circle cx="67" cy="27" r="3" fill="#f3c677"/>
        </svg>
        <span class="photo-placeholder-file">Drop ${escapeHtml(filename)} in assets/photos/</span>
      </div>
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildPhotoGallery() {
    dom.photoGallery.innerHTML = "";
    const photos = Array.isArray(config.photos) ? config.photos.slice(0, 3) : [];

    photos.forEach((photo, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "polaroid-card reveal-on-scroll is-visible";
      btn.setAttribute("aria-label", `View larger: ${photo.alt || photo.caption}`);

      const tape = document.createElement("span");
      tape.className = "polaroid-tape";
      tape.setAttribute("aria-hidden", "true");

      const frame = document.createElement("div");
      frame.className = "polaroid-frame";

      let hasRealImage = false;
      const img = document.createElement("img");
      img.className = "polaroid-img";
      img.alt = photo.alt || `Photo ${index + 1} with Mom`;
      img.loading = index === 0 ? "eager" : "lazy";

      img.addEventListener("load", () => {
        hasRealImage = true;
      });

      img.addEventListener("error", () => {
        hasRealImage = false;
        img.remove();
        frame.innerHTML = createPhotoPlaceholderMarkup(photo, index);
      });

      img.src = photo.src;
      frame.appendChild(img);

      const caption = document.createElement("p");
      caption.className = "polaroid-caption";
      caption.textContent = photo.caption || "";

      btn.append(tape, frame, caption);

      btn.addEventListener("click", () => {
        if (hasRealImage && img.naturalWidth > 0) {
          dom.photoModalStage.innerHTML = "";
          const large = document.createElement("img");
          large.src = photo.src;
          large.alt = img.alt;
          dom.photoModalStage.appendChild(large);
        } else {
          dom.photoModalStage.innerHTML = createPhotoPlaceholderMarkup(photo, index);
        }
        dom.photoModalCaption.textContent = photo.caption || "";
        openModal(dom.photoModal, btn);
      });

      dom.photoGallery.appendChild(btn);
    });
  }

  /* ===================================================================
     6. COUNTDOWN & SMOOTH TRANSITION TO CELEBRATION
     =================================================================== */

  let countdownInterval = null;
  let lastSeconds = null;
  let hasEnteredCelebration = false;

  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function enterCelebration(withTransition) {
    if (hasEnteredCelebration) return;
    hasEnteredCelebration = true;
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }

    const reveal = () => {
      dom.countdownView.hidden = true;
      dom.celebrationView.hidden = false;
      dom.cdMusicCta.hidden = true;
      window.scrollTo({ top: 0, behavior: "auto" });
      setupScrollReveal();
      setTimeout(() => confetti.burst({ count: 92 }), 180);
    };

    if (withTransition && !prefersReducedMotion) {
      dom.transitionVeil.classList.add("is-active");
      setTimeout(() => {
        reveal();
        setTimeout(() => {
          dom.transitionVeil.classList.remove("is-active");
        }, 650);
      }, 950);
    } else {
      reveal();
    }
  }

  function startCountdown() {
    dom.countdownView.hidden = false;
    dom.celebrationView.hidden = true;
    dom.cdMusicCta.hidden = dom.tapToPlayBanner.hidden;

    const tick = () => {
      const remainingMs = birthdayTarget.targetMs - Date.now();
      if (remainingMs <= 0 && previewMode !== "countdown") {
        dom.cdDays.textContent = "00";
        dom.cdHours.textContent = "00";
        dom.cdMinutes.textContent = "00";
        dom.cdSeconds.textContent = "00";
        dom.cdSrLive.textContent = `${config.celebration.heading} Opening your celebration!`;
        enterCelebration(true);
        return;
      }

      const safeMs = Math.max(0, remainingMs);
      const totalSeconds = Math.floor(safeMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      dom.cdDays.textContent = days >= 100 ? String(days) : pad2(days);
      dom.cdHours.textContent = pad2(hours);
      dom.cdMinutes.textContent = pad2(minutes);
      dom.cdSeconds.textContent = pad2(seconds);

      if (lastSeconds !== seconds) {
        lastSeconds = seconds;
        if (!prefersReducedMotion) {
          dom.cdSeconds.classList.remove("is-ticking");
          void dom.cdSeconds.offsetWidth;
          dom.cdSeconds.classList.add("is-ticking");
        }
      }

      // Announce kindly at minute marks for screen readers
      if (seconds === 0 && minutes % 5 === 0) {
        dom.cdSrLive.textContent = `${days} days, ${hours} hours, ${minutes} minutes remaining.`;
      }
    };

    tick();
    countdownInterval = setInterval(tick, 1000);
  }

  /* ===================================================================
     7. SCROLL REVEAL
     =================================================================== */

  function setupScrollReveal() {
    const items = document.querySelectorAll(".reveal-on-scroll");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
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
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });
  }

  /* ===================================================================
     8. ACCESSIBLE MODAL MANAGER
     =================================================================== */

  let activeModal = null;
  let lastTriggerEl = null;

  function openModal(modalEl, triggerEl) {
    if (activeModal && activeModal !== modalEl) {
      closeModal(activeModal);
    }
    lastTriggerEl = triggerEl || document.activeElement;
    activeModal = modalEl;
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";

    const closeBtn = modalEl.querySelector(".modal-close-btn");
    if (closeBtn) {
      setTimeout(() => closeBtn.focus(), 40);
    }
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.style.overflow = "";

    // Modal-specific cleanup
    if (modalEl === dom.giftModal) {
      if (!dom.giftVideo.paused) {
        dom.giftVideo.pause();
      }
      resumeMusicAfterVideo();
    } else if (modalEl === dom.messageModal) {
      stopTyping();
    }

    if (activeModal === modalEl) {
      activeModal = null;
    }

    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.getAttribute("data-close-modal"));
      closeModal(target);
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (!activeModal) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal(activeModal);
      return;
    }
    if (e.key === "Tab") {
      const focusables = activeModal.querySelectorAll(
        'button:not([disabled]):not([hidden]), input:not([disabled]), [tabindex]:not([tabindex="-1"]), video[controls]'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ===================================================================
     9. CHOICE 1: GIFT VIDEO (NEVER AUTOPLAYS)
     =================================================================== */

  let videoAvailable = true;

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function updateVideoControls() {
    const isPlaying = !dom.giftVideo.paused && !dom.giftVideo.ended;
    dom.videoPlayPauseBtn.textContent = isPlaying ? "Pause video" : "Play video";
    dom.videoTimeLabel.textContent = `${formatTime(dom.giftVideo.currentTime)} / ${formatTime(dom.giftVideo.duration)}`;
  }

  function pauseMusicForVideo() {
    if (!dom.audio.paused && !musicState.pausedForVideo) {
      musicState.pausedForVideo = true;
      dom.audio.pause();
      updateMusicUI("Paused for video");
    }
  }

  function resumeMusicAfterVideo() {
    if (musicState.pausedForVideo) {
      musicState.pausedForVideo = false;
      if (!musicState.userPaused && !musicState.unavailable) {
        attemptPlay(false);
      }
    }
  }

  function initGiftVideo() {
    const giftCfg = config.choices.gift;
    dom.giftVideo.autoplay = false;
    if (giftCfg.posterSrc) {
      dom.giftVideo.poster = giftCfg.posterSrc;
    }

    dom.giftVideo.addEventListener("loadedmetadata", () => {
      videoAvailable = true;
      dom.videoFallback.hidden = true;
      dom.videoControls.hidden = false;
      updateVideoControls();
    });

    dom.giftVideo.addEventListener("error", () => {
      videoAvailable = false;
      dom.videoFallback.hidden = false;
      dom.videoControls.hidden = true;
    });

    dom.giftVideo.addEventListener("play", () => {
      pauseMusicForVideo();
      updateVideoControls();
    });

    dom.giftVideo.addEventListener("pause", () => {
      updateVideoControls();
    });

    dom.giftVideo.addEventListener("ended", () => {
      updateVideoControls();
      resumeMusicAfterVideo();
    });

    dom.giftVideo.addEventListener("timeupdate", updateVideoControls);

    dom.giftVideo.addEventListener("click", () => {
      if (!videoAvailable) return;
      if (dom.giftVideo.paused || dom.giftVideo.ended) {
        if (dom.giftVideo.ended) dom.giftVideo.currentTime = 0;
        dom.giftVideo.play().catch(() => {});
      } else {
        dom.giftVideo.pause();
      }
    });

    dom.giftVideo.src = giftCfg.videoSrc;

    dom.videoPlayPauseBtn.addEventListener("click", () => {
      if (!videoAvailable) return;
      if (dom.giftVideo.paused || dom.giftVideo.ended) {
        if (dom.giftVideo.ended) dom.giftVideo.currentTime = 0;
        dom.giftVideo.play().catch(() => {});
      } else {
        dom.giftVideo.pause();
      }
    });

    dom.videoReplayBtn.addEventListener("click", () => {
      if (!videoAvailable) return;
      dom.giftVideo.currentTime = 0;
      dom.giftVideo.play().catch(() => {});
    });

    dom.giftBtn.addEventListener("click", () => {
      openModal(dom.giftModal, dom.giftBtn);
      updateVideoControls();
    });
  }

  /* ===================================================================
     10. CHOICE 2: TYPED BIRTHDAY CARD MESSAGE
     =================================================================== */

  let typingTimer = null;

  function stopTyping() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
  }

  function showFullMessage() {
    stopTyping();
    const paragraphs = config.choices.message.paragraphs || [];
    dom.typedMessageBody.innerHTML = "";
    paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      dom.typedMessageBody.appendChild(p);
    });
    dom.paperClosingBlock.hidden = false;
    dom.messageSkipBtn.hidden = true;
  }

  function startTypingMessage() {
    stopTyping();
    const paragraphs = config.choices.message.paragraphs || [];
    dom.srFullMessage.textContent = `${config.choices.message.salutation} ${paragraphs.join(" ")} ${config.choices.message.closing} ${config.choices.message.signature || config.names.from}`;

    if (prefersReducedMotion || paragraphs.length === 0) {
      showFullMessage();
      return;
    }

    dom.typedMessageBody.innerHTML = "";
    dom.paperClosingBlock.hidden = true;
    dom.messageSkipBtn.hidden = false;

    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    cursor.setAttribute("aria-hidden", "true");

    let pIdx = 0;
    let cIdx = 0;
    let currentP = document.createElement("p");
    dom.typedMessageBody.appendChild(currentP);
    currentP.appendChild(cursor);

    const baseDelay = clampNumber(config.choices.message.typingSpeedMs, 8, 90, 22);

    function step() {
      const text = paragraphs[pIdx];
      if (cIdx < text.length) {
        const ch = text[cIdx++];
        cursor.before(ch);
        const pause = ch === "." || ch === "!" || ch === "?" ? baseDelay * 8 : ch === "," ? baseDelay * 4 : baseDelay;
        typingTimer = setTimeout(step, pause);
      } else if (pIdx < paragraphs.length - 1) {
        pIdx++;
        cIdx = 0;
        currentP = document.createElement("p");
        dom.typedMessageBody.appendChild(currentP);
        currentP.appendChild(cursor);
        typingTimer = setTimeout(step, baseDelay * 10);
      } else {
        cursor.remove();
        dom.paperClosingBlock.hidden = false;
        dom.messageSkipBtn.hidden = true;
        typingTimer = null;
      }
    }

    typingTimer = setTimeout(step, 260);
  }

  function initMessageCard() {
    dom.messageBtn.addEventListener("click", () => {
      openModal(dom.messageModal, dom.messageBtn);
      startTypingMessage();
    });

    dom.messageSkipBtn.addEventListener("click", showFullMessage);
    dom.messageReplayBtn.addEventListener("click", startTypingMessage);
  }

  /* ===================================================================
     11. CHOICE 3: FLOWERS STICKER REVEAL
     =================================================================== */

  function initFlowersChoice() {
    const stickerSrc = config.choices.flowers.stickerSrc;

    if (stickerSrc) {
      dom.flowerStickerImg.addEventListener("load", () => {
        dom.flowerStickerImg.hidden = false;
        dom.flowerFallbackSticker.hidden = true;
      });
      dom.flowerStickerImg.addEventListener("error", () => {
        dom.flowerStickerImg.hidden = true;
        dom.flowerFallbackSticker.hidden = false;
      });
      dom.flowerStickerImg.src = stickerSrc;
    } else {
      dom.flowerStickerImg.hidden = true;
      dom.flowerFallbackSticker.hidden = false;
    }

    dom.flowersBtn.addEventListener("click", () => {
      openModal(dom.flowersModal, dom.flowersBtn);
      dom.flowerRevealStage.classList.remove("is-blooming");
      void dom.flowerRevealStage.offsetWidth;
      dom.flowerRevealStage.classList.add("is-blooming");
    });
  }

  /* ===================================================================
     12. BIRTHDAY CAKE FINALE
     =================================================================== */

  function initCakeFinale() {
    let isCut = false;

    const cutCake = () => {
      if (isCut) return;
      isCut = true;
      dom.cakeWrapper.classList.add("is-cut");
      dom.cakeBtn.classList.add("is-cut");
      dom.cakeBtn.setAttribute("aria-expanded", "true");
      dom.cakePrompt.textContent = "Yay! Wish granted ♥";
      dom.cakeReveal.hidden = false;

      const rect = dom.cakeBtn.getBoundingClientRect();
      confetti.burst({
        originX: rect.left + rect.width / 2,
        originY: rect.top + rect.height * 0.42,
        count: 85,
      });
    };

    const resetCake = () => {
      isCut = false;
      dom.cakeWrapper.classList.remove("is-cut");
      dom.cakeBtn.classList.remove("is-cut");
      dom.cakeBtn.setAttribute("aria-expanded", "false");
      dom.cakePrompt.textContent = config.cake.prompt;
      dom.cakeReveal.hidden = true;
      dom.cakeBtn.focus();
    };

    dom.cakeBtn.addEventListener("click", cutCake);
    dom.cakeResetBtn.addEventListener("click", resetCake);
  }

  /* ===================================================================
     13. INITIALIZE EVERYTHING
     =================================================================== */

  function init() {
    populateTextContent();
    initFloatingPetals();
    buildPhotoGallery();
    initGiftVideo();
    initMessageCard();
    initFlowersChoice();
    initCakeFinale();
    initMusicPlayer();

    dom.confettiBtn.addEventListener("click", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      confetti.burst({
        originX: rect.left + rect.width / 2,
        originY: rect.top,
        count: 70,
      });
    });

    const isBirthdayNow = Date.now() >= birthdayTarget.targetMs;

    if (previewMode === "celebration") {
      enterCelebration(false);
    } else if (previewMode === "countdown") {
      startCountdown();
    } else if (isBirthdayNow) {
      enterCelebration(false);
    } else {
      startCountdown();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
