// --- QUOTES DATABASE ---
const QUOTES_DATABASE = [
  // WISDOM
  {
    text: "The only true wisdom is in knowing you know nothing.",
    author: "Socrates",
    category: "wisdom"
  },
  {
    text: "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.",
    author: "Rumi",
    category: "wisdom"
  },
  {
    text: "In the depth of winter, I finally learned that within me there lay an invincible summer.",
    author: "Albert Camus",
    category: "wisdom"
  },
  {
    text: "The journey of a thousand miles begins with a single step.",
    author: "Lao Tzu",
    category: "wisdom"
  },
  {
    text: "Knowing others is intelligence; knowing yourself is true wisdom. Mastering others is strength; mastering yourself is true power.",
    author: "Lao Tzu",
    category: "wisdom"
  },
  {
    text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    author: "Aristotle",
    category: "wisdom"
  },
  {
    text: "The search for truth is more precious than its possession.",
    author: "Albert Einstein",
    category: "wisdom"
  },
  {
    text: "Quiet the mind and the soul will speak.",
    author: "Ma Jaya Sati Bhagavati",
    category: "wisdom"
  },
  {
    text: "We do not receive wisdom; we must discover it for ourselves after a journey that no one can take for us.",
    author: "Marcel Proust",
    category: "wisdom"
  },

  // LIFE
  {
    text: "Life is not a problem to be solved, but a reality to be experienced.",
    author: "Søren Kierkegaard",
    category: "life"
  },
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
    category: "life"
  },
  {
    text: "To live is the rarest thing in the world. Most people exist, that is all.",
    author: "Oscar Wilde",
    category: "life"
  },
  {
    text: "The purpose of our lives is to be happy.",
    author: "Dalai Lama",
    category: "life"
  },
  {
    text: "In three words I can sum up everything I've learned about life: it goes on.",
    author: "Robert Frost",
    category: "life"
  },
  {
    text: "Life is really simple, but we insist on making it complicated.",
    author: "Confucius",
    category: "life"
  },
  {
    text: "Live in the sunshine, swim the sea, drink the wild air.",
    author: "Ralph Waldo Emerson",
    category: "life"
  },
  {
    text: "The art of life is a constant readjustment to our surroundings.",
    author: "Kakuzo Okakura",
    category: "life"
  },
  {
    text: "Time you enjoy wasting is not wasted time.",
    author: "Marthe Troly-Curtin",
    category: "life"
  },

  // LOVE
  {
    text: "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.",
    author: "Lao Tzu",
    category: "love"
  },
  {
    text: "There is only one happiness in this life, to love and be loved.",
    author: "George Sand",
    category: "love"
  },
  {
    text: "Love all, trust a few, do wrong to none.",
    author: "William Shakespeare",
    category: "love"
  },
  {
    text: "Darkness cannot drive out darkness; only light can do that. Hate cannot drive out hate; only love can do that.",
    author: "Martin Luther King Jr.",
    category: "love"
  },
  {
    text: "We are shaped and fashioned by what we love.",
    author: "Johann Wolfgang von Goethe",
    category: "love"
  },
  {
    text: "The best thing to hold onto in life is each other.",
    author: "Audrey Hepburn",
    category: "love"
  },
  {
    text: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
    author: "Dr. Seuss",
    category: "love"
  },
  {
    text: "Love recognizes no barriers. It jumps hurdles, leaps fences, penetrates walls to arrive at its destination full of hope.",
    author: "Maya Angelou",
    category: "love"
  },

  // PHILOSOPHY
  {
    text: "He who has a why to live for can bear almost any how.",
    author: "Friedrich Nietzsche",
    category: "philosophy"
  },
  {
    text: "You have power over your mind - not outside events. Realize this, and you will find strength.",
    author: "Marcus Aurelius",
    category: "philosophy"
  },
  {
    text: "We suffer more often in imagination than in reality.",
    author: "Seneca",
    category: "philosophy"
  },
  {
    text: "Man is condemned to be free; because once thrown into the world, he is responsible for everything he does.",
    author: "Jean-Paul Sartre",
    category: "philosophy"
  },
  {
    text: "The happiness of your life depends upon the quality of your thoughts.",
    author: "Marcus Aurelius",
    category: "philosophy"
  },
  {
    text: "Difficulties strengthen the mind, as labor does the body.",
    author: "Seneca",
    category: "philosophy"
  },
  {
    text: "The unexamined life is not worth living.",
    author: "Socrates",
    category: "philosophy"
  },
  {
    text: "I think therefore I am.",
    author: "René Descartes",
    category: "philosophy"
  },
  {
    text: "We are a way for the cosmos to know itself.",
    author: "Carl Sagan",
    category: "philosophy"
  },
  {
    text: "The window of memory looks out upon the past, but the door of imagination opens to the future.",
    author: "Alan Watts",
    category: "philosophy"
  },

  // MOTIVATION
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "motivation"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    category: "motivation"
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela",
    category: "motivation"
  },
  {
    text: "Your time is limited, so don't waste it living someone else's life.",
    author: "Steve Jobs",
    category: "motivation"
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    category: "motivation"
  },
  {
    text: "Go confidently in the direction of your dreams. Live the life you have imagined.",
    author: "Henry David Thoreau",
    category: "motivation"
  },
  {
    text: "Act as if what you do makes a difference. It does.",
    author: "William James",
    category: "motivation"
  },
  {
    text: "Keep your face always toward the sunshine - and shadows will fall behind you.",
    author: "Walt Whitman",
    category: "motivation"
  },
  {
    text: "What you get by achieving your goals is not as important as what you become by achieving your goals.",
    author: "Zig Ziglar",
    category: "motivation"
  }
];

// --- APP STATE ---
let currentQuote = null;
let currentCategory = 'all';
let favorites = [];
let selectedTheme = 'aurora';
let speechSynth = window.speechSynthesis;
let speechUtterance = null;
let isSpeaking = false;

// --- DOM ELEMENTS ---
const quoteTextEl = document.getElementById('quote-text');
const quoteAuthorEl = document.getElementById('quote-author');
const nextBtn = document.getElementById('next-btn');
const copyBtn = document.getElementById('copy-btn');
const favoriteBtn = document.getElementById('favorite-btn');
const speechBtn = document.getElementById('speech-btn');
const shareBtn = document.getElementById('share-btn');
const openFavsBtn = document.getElementById('open-favs-btn');
const closeFavsBtn = document.getElementById('close-favs-btn');
const drawer = document.getElementById('drawer');
const backdrop = document.getElementById('backdrop');
const drawerContent = document.getElementById('drawer-content');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toast-text');
const categoryContainer = document.getElementById('category-container');

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  loadFavorites();
  loadThemeSettings();
  setupCategoryFilters();
  setupThemePickers();
  registerEvents();
  
  // Show first random quote
  displayNewQuote();
});

// --- STATE MANAGEMENT ---

// Load saved favorites
function loadFavorites() {
  const saved = localStorage.getItem('beautiful_quotes_favs');
  if (saved) {
    try {
      favorites = JSON.parse(saved);
    } catch (e) {
      favorites = [];
    }
  }
}

// Save favorites to storage
function saveFavorites() {
  localStorage.setItem('beautiful_quotes_favs', JSON.stringify(favorites));
}

// Load saved theme settings
function loadThemeSettings() {
  const savedTheme = localStorage.getItem('beautiful_quotes_theme');
  if (savedTheme) {
    selectedTheme = savedTheme;
  }
  applyTheme(selectedTheme);
}

// Apply selected gradient theme
function applyTheme(themeName) {
  document.body.className = `theme-${themeName}`;
  
  // If the theme is "ocean" or "forest", use a dark overlay mode for high text contrast
  if (themeName === 'ocean' || themeName === 'forest') {
    document.body.classList.add('dark-overlay');
  } else {
    document.body.classList.remove('dark-overlay');
  }

  // Update theme picker UI active state
  document.querySelectorAll('.theme-swatch').forEach(swatch => {
    if (swatch.dataset.theme === themeName) {
      swatch.classList.add('active');
    } else {
      swatch.classList.remove('active');
    }
  });

  localStorage.setItem('beautiful_quotes_theme', themeName);
}

// Setup Theme Picker Buttons
function setupThemePickers() {
  document.querySelectorAll('.theme-swatch').forEach(swatch => {
    swatch.addEventListener('click', () => {
      const theme = swatch.dataset.theme;
      applyTheme(theme);
    });
  });
}

// --- QUOTE LOGIC ---

// Setup category pills dynamically or statically bind them
function setupCategoryFilters() {
  const categories = ['all', 'wisdom', 'life', 'love', 'philosophy', 'motivation'];
  categoryContainer.innerHTML = ''; // Clear fallback buttons

  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `category-btn ${cat === currentCategory ? 'active' : ''}`;
    btn.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    btn.dataset.category = cat;
    
    btn.addEventListener('click', () => {
      // Toggle active states
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      currentCategory = cat;
      displayNewQuote();
    });
    
    categoryContainer.appendChild(btn);
  });
}

// Get filtered list of quotes
function getFilteredQuotes() {
  if (currentCategory === 'all') {
    return QUOTES_DATABASE;
  }
  return QUOTES_DATABASE.filter(q => q.category === currentCategory);
}

// Select a random quote (avoid showing current one immediately if multiple exist)
function selectRandomQuote() {
  const list = getFilteredQuotes();
  if (list.length === 0) return null;
  if (list.length === 1) return list[0];
  
  let selection;
  do {
    const idx = Math.floor(Math.random() * list.length);
    selection = list[idx];
  } while (selection === currentQuote);
  
  return selection;
}

// Render a quote with transitions
function displayNewQuote(quoteToDisplay = null) {
  // Stop speaking if speaking
  stopSpeaking();

  const newQuote = quoteToDisplay || selectRandomQuote();
  if (!newQuote) return;

  currentQuote = newQuote;

  // Add changing animation classes
  quoteTextEl.classList.add('changing');
  quoteAuthorEl.classList.add('changing');

  setTimeout(() => {
    // Modify text content
    quoteTextEl.textContent = `“${currentQuote.text}”`;
    quoteAuthorEl.textContent = currentQuote.author;

    // Remove animation class to fade in
    quoteTextEl.classList.remove('changing');
    quoteAuthorEl.classList.remove('changing');

    // Update favorite button state
    updateFavoriteButtonState();
  }, 300);
}

// --- INTERACTIVE ACTIONS ---

// Copy to clipboard
function copyQuote() {
  if (!currentQuote) return;
  const fullText = `"${currentQuote.text}" — ${currentQuote.author}`;
  
  navigator.clipboard.writeText(fullText).then(() => {
    showToast('Quote copied to clipboard!');
  }).catch(() => {
    // Fallback if clipboard API fails
    const textarea = document.createElement('textarea');
    textarea.value = fullText;
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast('Quote copied to clipboard!');
    } catch (err) {
      showToast('Failed to copy');
    }
    document.body.removeChild(textarea);
  });
}

// Toggle Favorite Status
function toggleFavorite() {
  if (!currentQuote) return;
  
  const index = favorites.findIndex(f => f.text === currentQuote.text && f.author === currentQuote.author);
  
  if (index === -1) {
    // Add to favorites
    favorites.push({
      text: currentQuote.text,
      author: currentQuote.author,
      category: currentQuote.category
    });
    showToast('Added to bookmarks');
  } else {
    // Remove from favorites
    favorites.splice(index, 1);
    showToast('Removed from bookmarks');
  }

  saveFavorites();
  updateFavoriteButtonState();
  renderFavoritesDrawer();
}

function updateFavoriteButtonState() {
  if (!currentQuote) return;
  const isFav = favorites.some(f => f.text === currentQuote.text && f.author === currentQuote.author);
  
  if (isFav) {
    favoriteBtn.classList.add('favorited');
    favoriteBtn.querySelector('title').textContent = 'Remove from Bookmarks';
  } else {
    favoriteBtn.classList.remove('favorited');
    favoriteBtn.querySelector('title').textContent = 'Bookmark Quote';
  }
}

// Text-to-Speech synthesis
function handleSpeech() {
  if (!currentQuote) return;

  if (!speechSynth) {
    showToast('Speech synthesis not supported in this browser');
    return;
  }

  if (isSpeaking) {
    stopSpeaking();
    return;
  }

  // Set up speech synthesizer
  speechUtterance = new SpeechSynthesisUtterance(`${currentQuote.text} by ${currentQuote.author}`);
  
  // Try to find a nice high-quality English voice
  if (speechSynth) {
    const voices = speechSynth.getVoices();
    // Prefer Google US English, Premium, or generic English voices that sound natural
    const naturalVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural')));
    if (naturalVoice) {
      speechUtterance.voice = naturalVoice;
    } else {
      const defaultEn = voices.find(v => v.lang.startsWith('en'));
      if (defaultEn) speechUtterance.voice = defaultEn;
    }
  }

  speechUtterance.rate = 0.95; // Slightly slower for better gravity/feel
  speechUtterance.pitch = 1.0;

  speechUtterance.onstart = () => {
    isSpeaking = true;
    speechBtn.classList.add('speaking');
    speechBtn.querySelector('title').textContent = 'Stop Reading';
  };

  speechUtterance.onend = () => {
    cleanupSpeechState();
  };

  speechUtterance.onerror = () => {
    cleanupSpeechState();
  };

  speechSynth.speak(speechUtterance);
}

function stopSpeaking() {
  if (speechSynth && speechSynth.speaking) {
    speechSynth.cancel();
  }
  cleanupSpeechState();
}

function cleanupSpeechState() {
  isSpeaking = false;
  speechBtn.classList.remove('speaking');
  speechBtn.querySelector('title').textContent = 'Read Aloud';
}

// Share logic
function shareQuote() {
  if (!currentQuote) return;
  const shareText = `"${currentQuote.text}" — ${currentQuote.author}`;
  
  if (navigator.share) {
    navigator.share({
      title: 'Beautiful Quote',
      text: shareText,
      url: window.location.href
    }).then(() => {
      showToast('Shared successfully!');
    }).catch((err) => {
      if (err.name !== 'AbortError') {
        fallbackShare(shareText);
      }
    });
  } else {
    fallbackShare(shareText);
  }
}

function fallbackShare(text) {
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(twitterUrl, '_blank', 'width=600,height=400');
  showToast('Opening sharing dialog...');
}

// --- FAVORITES DRAWER DRAWING ---

function renderFavoritesDrawer() {
  drawerContent.innerHTML = '';
  
  if (favorites.length === 0) {
    drawerContent.innerHTML = `
      <div class="fav-empty-state">
        <svg viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <p>No favorited quotes yet. Tap the heart icon on quotes you love to bookmark them here!</p>
      </div>
    `;
    return;
  }

  favorites.forEach((fav, index) => {
    const item = document.createElement('div');
    item.className = 'fav-item';
    
    item.innerHTML = `
      <div class="fav-text">“${fav.text}”</div>
      <div class="fav-author">${fav.author}</div>
      <div class="fav-actions">
        <button class="fav-btn-action load-btn" data-index="${index}">
          <svg viewBox="0 0 24 24"><path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm-6 8c0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3c-3.31 0-6-2.69-6-6z"/></svg>
          Show
        </button>
        <button class="fav-btn-action delete delete-btn" data-index="${index}">
          <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          Remove
        </button>
      </div>
    `;

    // Interaction inside drawer: loading a quote to card
    item.querySelector('.load-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      displayNewQuote(fav);
      closeDrawer();
      showToast('Loaded quote to dashboard');
    });

    // Interaction inside drawer: deleting quote from list
    item.querySelector('.delete-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      favorites.splice(index, 1);
      saveFavorites();
      updateFavoriteButtonState();
      renderFavoritesDrawer();
      showToast('Removed bookmark');
    });

    drawerContent.appendChild(item);
  });
}

function openDrawer() {
  renderFavoritesDrawer();
  drawer.classList.add('open');
  backdrop.classList.add('show');
  stopSpeaking(); // Prevent reading background quote if open favorites
}

function closeDrawer() {
  drawer.classList.remove('open');
  backdrop.classList.remove('show');
}

// --- TOAST NOTIFICATIONS ---
let toastTimeout;
function showToast(message) {
  toastText.textContent = message;
  toast.classList.add('show');
  
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// --- EVENT REGISTER ---
function registerEvents() {
  nextBtn.addEventListener('click', () => displayNewQuote());
  copyBtn.addEventListener('click', copyQuote);
  favoriteBtn.addEventListener('click', toggleFavorite);
  speechBtn.addEventListener('click', handleSpeech);
  shareBtn.addEventListener('click', shareQuote);
  
  openFavsBtn.addEventListener('click', openDrawer);
  closeFavsBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  // Chrome requires user interaction first before getting speech voices, so we prefetch voices
  if (speechSynth && speechSynth.onvoiceschanged !== undefined) {
    speechSynth.onvoiceschanged = () => {};
  }
}
