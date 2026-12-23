/**
 * =====================================================================
 *  MOM'S BIRTHDAY STORYBOOK — EASY SETUP & CONFIGURATION
 * =====================================================================
 *  Edit this ONE file to customize dates, words, photos, video,
 *  flower sticker, and background music.
 *
 *  Tip: To preview either view at any time without changing the date,
 *  open the site with:
 *    - ?preview=countdown
 *    - ?preview=celebration
 * =====================================================================
 */

window.BIRTHDAY_CONFIG = {
  // -------------------------------------------------------------------
  // 1. EXACT BIRTHDAY DATE, TIME & TIME ZONE
  // -------------------------------------------------------------------
  birthday: {
    // Format: YYYY-MM-DD (example: "2027-01-15")
    date: "2026-12-25",
    // Format: HH:MM in 24-hour clock ("00:00" = midnight start of birthday)
    time: "00:00",
    // IANA time zone name, e.g. "Asia/Kolkata", "America/New_York",
    // "Europe/London", "America/Los_Angeles", "Australia/Sydney"
    timeZone: "Asia/Kolkata",
  },

  // -------------------------------------------------------------------
  // 2. MOM'S NAME & TEXT (EDITABLE PLACEHOLDERS)
  // -------------------------------------------------------------------
  names: {
    mom: "Mom", // e.g. "Mom", "Mumma", "Amma", "Mama"
    from: "With all my love, Mama", // Replace with your name
  },

  countdown: {
    eyebrow: "A little storybook made just for you",
    heading: "Counting down to your special day",
    subtitle:
      "Every second brings us closer to celebrating the warmest, kindest heart in our lives.",
    unlockHint:
      "Something magical unlocks here the moment the timer reaches zero.",
    dateLabelPrefix: "Waiting for",
  },

  celebration: {
    eyebrow: "It's finally here",
    heading: "Happyyy Birthdayyyy, MUMMYYYYY!",
    // Short affectionate intro shown under the headline.
    // EDIT THIS to make it personal!
    intro:
      "Thank you for filling our home with laughter, patience, warm hugs, and the softest kind of magic. Today is all about celebrating the wonderful woman you are.",
    confettiButtonLabel: "Sprinkle more sparkles",
  },

  // -------------------------------------------------------------------
  // 3. THREE PROMINENT PHOTOS
  //    Drop your images into assets/photos/ and update filenames here.
  //    If a file is missing, a cute storybook placeholder frame appears.
  // -------------------------------------------------------------------
  photos: [
    {
      src: "assets/photos/photo1.jpeg",
      alt: "Favorite memory with Mom — photo 1",
      caption: "My favorite smile in the whole world",
      badge: "Memory 01",
    },
    {
      src: "assets/photos/photo2.jpeg",
      alt: "Favorite memory with Mom — photo 2",
      caption: "Sunshine, laughter, and you",
      badge: "Memory 02",
    },
    {
      src: "assets/photos/photo3.jpeg",
      alt: "Favorite memory with Mom — photo 3",
      caption: "Always my safe place to land",
      badge: "Memory 03",
    },
  ],

  // -------------------------------------------------------------------
  // 4. THREE INTERACTIVE CHOICES
  // -------------------------------------------------------------------
  choices: {
    sectionEyebrow: "Three little surprises",
    sectionHeading: "Pick one to open",
    sectionSubtitle:
      "Tap any keepsake below — there is a gift, a note, and something blooming just for you.",

    // CHOICE 1: GIFT (VIDEO)
    gift: {
      cardTitle: "Gift",
      cardHint: "Made with love",
      modalTitle: "A Little Video Gift for You",
      modalSubtitle: "Press play whenever you're ready  .",
      // Put your video file in assets/video/birthday-video.mp4
      videoSrc: "assets/video/birthday-video.mp4",
      // Optional preview image shown before play (leave "" if unused)
      posterSrc: "",
      missingTitle: "Your birthday video goes right here",
      missingHint:
        "Save your video as assets/video/birthday-video.mp4 (or update choices.gift.videoSrc in config.js).",
    },

    // CHOICE 2: MESSAGE (TYPED BIRTHDAY CARD)
    message: {
      cardTitle: "Message",
      cardHint: "A Letter...",
      salutation: "Dearest Mummaa,",
      // Each string becomes a paragraph typed out like a little letter.
      // Replace these placeholder paragraphs with your own heartfelt words!
      paragraphs: [
        "Happy Birthday to the person who turns ordinary days into beautiful memories and always knows just how to make everything feel lighter.",
        "Thank you for every bedtime story, every warm meal, every quiet sacrifice, and every time you believed in me even before I believed in myself. Your kindness is stitched into everything good in my life.",
        "May this new year bring you slow sunny mornings, joyful surprises, good health, and endless reasons to smile — because you deserve the softest, happiest world.",
      ],
      closing: "Forever grateful to be yours,",
      // signature automatically defaults to names.from if left blank
      signature: "",
      // Milliseconds per character for the typing effect (lower = faster)
      typingSpeedMs: 25,
    },

    // CHOICE 3: FLOWERS (STICKER)
    flowers: {
      cardTitle: "Flowers",
      cardHint: "A tiny bouquet that never wilts",
      modalTitle: "Fresh Flowers Just for You",
      caption:
        "Sending you a bouquet full of warmth, sunshine, and hugs that last all year long.",
      // Put your sticker image (PNG/WebP/SVG with transparent background looks best!)
      // in assets/images/flower-sticker.png
      stickerSrc: "assets/images/flower-sticker.png",
      stickerAlt: "A cute bouquet of flowers for Mom",
      missingHint:
        "Showing a storybook bouquet until you add assets/images/flower-sticker.png.",
    },
  },

  // -------------------------------------------------------------------
  // 5. BIRTHDAY CAKE FINALE
  // -------------------------------------------------------------------
  cake: {
    eyebrow: "One last wish",
    heading: "Make a wish, Mom",
    prompt: "Tap the cake to cut it!",
    cutButtonAria: "Tap the cake to cut it!",
    resetButtonLabel: "Put the cake back together",
    revealTitle: "Make the sweetest wish!",
    // EDIT THIS finale message!
    revealMessage:
      "Close your eyes, blow out every candle, and wish for something wonderful.\n I hope this year brings you peace, laughter, glowing health, and every happiness your heart has been waiting for. Happy Birthday, Mom!",
    revealSignature: "Sending you the biggest hug & slice of cake",
  },

  // -------------------------------------------------------------------
  // 6. BACKGROUND MUSIC PLAYLIST
  //    Put your MP3/M4A/OGG files inside assets/music/ and list them here.
  //    Tracks automatically play one after another and loop gently.
  // -------------------------------------------------------------------
  music: {
    defaultVolume: 0.45, // 0.0 (mute) to 1.0 (full volume)
    autoplayAttempt: true,
    tapToPlayLabel: "Tap to play music",
    playlist: [
      {
        title: "Soft Morning Melody",
        artist: "Track 1",
        src: "assets/music/track-1.mp3",
      },
      {
        title: "Warm Tea & Sunlight",
        artist: "Track 2",
        src: "assets/music/track-2.mp3",
      },
      {
        title: "Storybook Lullaby",
        artist: "Track 3",
        src: "assets/music/track-3.mp3",
      },
    ],
  },
};
