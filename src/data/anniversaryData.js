/**
 * CENTRALIZED 25TH WEDDING ANNIVERSARY CONFIGURATION
 * Father's name first, Mother's name second across the entire site.
 */

export const anniversaryData = {
  parents: {
    fatherName: 'Kalwala Ramesh',
    motherName: 'Kalwala Madhavi',
    coupleTitle: 'Kalwala Ramesh & Kalwala Madhavi',
  },

  // Wedding date: December 7, 2001 (25th Anniversary: December 7, 2026)
  weddingDate: '2001-12-07T00:00:00',
  weddingYear: 2001,
  weddingMonthIndex: 11, // 0-indexed: 11 = December
  weddingDay: 7,

  assets: {
    finalPhoto: '/assets/final-photo.jpeg',
    music: '/assets/anniversary-music.mp3',
  },

  headings: {
    browserTitle: 'Happy 25th Wedding Anniversary | Kalwala Ramesh & Kalwala Madhavi',
    mainTitle: 'HAPPY WEDDING ANNIVERSARY',
    subtitle: 'Celebrating 25 Years Together',
    supportingText: 'A beautiful journey of love and family.',
  },

  intro: {
    badgeText: '25th Wedding Anniversary',
    description: 'Tap Start to begin the countdown and celebrate 25 happy years together.',
    startButton: 'Start',
    skipButton: 'Skip Intro',
    pauseButton: 'Pause',
    continueButton: 'Continue',
    replayButton: 'Replay Intro',
    nextButton: 'Continue ↓',
    heartMessage: '25 Years of Love',
  },

  garlandCeremony: {
    heading: 'The Garland Exchange',
    subtitle: 'A beautiful moment from your wedding day.',
    statusReady: 'Standing together under the wedding mandap...',
    statusGroom: 'Groom places the jasmine garland on the bride...',
    statusBride: 'Bride places her jasmine garland on the groom...',
    statusComplete: 'Garlands exchanged – a beautiful beginning filled with love!',
  },

  memoriesSection: {
    heading: 'Heart of Our Family',
    subtitle: 'Our favourite memories, all together in one heart. Click any photo to see it closer.',
    photos: [
      { id: 1, src: '/assets/image-1.jpeg', title: 'Wedding Invitation', caption: 'Where our family story began — December 7, 2001.' },
      { id: 2, src: '/assets/image-2.jpeg', title: 'Wedding Day', caption: 'A special moment from your wedding day.' },
      { id: 3, src: '/assets/image-3.jpeg', title: 'Together at Home', caption: 'Warm smiles and everyday happiness.' },
      { id: 4, src: '/assets/image-4.jpeg', title: 'Family Moments', caption: 'Growing together with love and care.' },
      { id: 5, src: '/assets/image-5.jpeg', title: 'Side by Side', caption: 'Always standing together through every season.' },
      { id: 6, src: '/assets/image-6.jpeg', title: 'Happy Times Together', caption: 'Celebrations filled with family and laughter.' },
      { id: 7, src: '/assets/image-7.jpeg', title: 'Our Family', caption: 'Blessed to share life with you both.' },
      { id: 8, src: '/assets/image-8.jpeg', title: 'Special Celebrations', caption: 'Cherished moments we will always remember.' },
      { id: 9, src: '/assets/image-9.jpeg', title: 'Joyful Gatherings', caption: 'Surrounded by smiles and affection.' },
      { id: 10, src: '/assets/image-10.jpeg', title: 'Sacred Vows', caption: 'Twenty-five years of love, faith and togetherness.' },
    ],
  },

  familyLetter: {
    heading: 'A Message from Our Family',
    openButton: 'Open Family Letter',
    closeButton: 'Close Letter',
    salutation: 'Dear Amma and Nanna,',
    paragraphs: [
      'Today is a special day, and we just want to tell you how much we love you.',
      'We have grown up watching your love, care and support for each other and for our family. You have always been there for us, through happy times and difficult times.',
      'Thank you for everything you do for us, for all the little things, and for making our home feel special.',
      'We feel lucky to have you both as our parents. We wish you many more happy and healthy years together, filled with smiles, happiness and beautiful memories.',
      'Happy 25th Wedding Anniversary, Amma and Nanna!',
    ],
    signOff: 'With lots of love ❤️',
    signature: 'Your Family',
  },

  counterSection: {
    heading: '25 Years Together',
    subtitle: 'Every moment has been a beautiful memory.',
    closingText: 'And still counting ❤️',
  },

  finalCelebration: {
    heading: 'Thank You, Amma and Nanna!',
    closingMessage:
      'Thank you for everything, Amma and Nanna. We love you both. Wishing you many more happy years together!',
    additionalLine: "Here's to many more years of happiness together.",
    replayButtonText: 'Replay',
  },

  footer: {
    message: 'Made with love for Amma and Nanna ❤️',
    subtext: 'Kalwala Ramesh & Kalwala Madhavi • 25th Wedding Anniversary',
  },

  musicConfig: {
    trackTitle: 'Anniversary Music',
    src: '/assets/anniversary-music.mp3',
    defaultVolume: 0.55,
  },
};
