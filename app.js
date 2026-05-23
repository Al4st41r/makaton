// Makaton Translator Application Controller
import { dictionary, translatePhrase } from './dictionary.js';

// Application State
let currentTranslationWords = [];
let activeStepIndex = 0;
let playbackTimer = null;
let isPlaying = false;
let playbackSpeed = 2000; // default 2 seconds

// DOM Elements
let phraseInput, translateForm, resultsGrid, playbackCard, playbackTimeline, playBtn, speedRange, speedLabel, dictionaryGrid;

document.addEventListener('DOMContentLoaded', () => {
  // Initialize elements
  phraseInput = document.getElementById('phraseInput');
  translateForm = document.getElementById('translateForm');
  resultsGrid = document.getElementById('resultsGrid');
  playbackCard = document.getElementById('playbackCard');
  playbackTimeline = document.getElementById('playbackTimeline');
  playBtn = document.getElementById('playBtn');
  speedRange = document.getElementById('speedRange');
  speedLabel = document.getElementById('speedLabel');
  dictionaryGrid = document.getElementById('dictionaryGrid');

  // Event Listeners
  translateForm.addEventListener('submit', (e) => {
    e.preventDefault();
    performTranslation();
  });

  // Load standard vocabulary into explorer
  renderDictionary('all');

  // Auto-translate if URL contains query parameter (useful for links)
  const params = new URLSearchParams(window.location.search);
  const query = params.get('q');
  if (query) {
    phraseInput.value = query;
    performTranslation();
  }
});

// Perform translation based on input
function performTranslation() {
  const phrase = phraseInput.value;
  stopPlayback();
  
  const words = translatePhrase(phrase);
  currentTranslationWords = words;
  activeStepIndex = 0;

  if (words.length === 0) {
    resultsGrid.innerHTML = `
      <div class="info-box info-box-danger" style="width: 100%; border-width: 2px;">
        <h3>No signs matches found</h3>
        <p>We could not match any words in your phrase. Try using simpler terms like 'hello', 'thank you', or 'feeling better'.</p>
      </div>
    `;
    playbackCard.style.display = 'none';
    return;
  }

  // Render cards
  renderResultCards(words);

  // Set up playback console if multiple words are present
  if (words.length > 1) {
    playbackCard.style.display = 'flex';
    renderTimeline(words);
    highlightActiveStep(false);
  } else {
    playbackCard.style.display = 'none';
  }
}

// Render the results cards in the output panel
function renderResultCards(words) {
  resultsGrid.innerHTML = '';
  
  words.forEach((wordKey, index) => {
    const data = dictionary[wordKey];
    if (!data) return;

    const card = document.createElement('div');
    card.className = `translation-card`;
    card.id = `card-${index}`;
    card.innerHTML = `
      <div class="translation-card-header">
        <span class="translation-word">${data.word}</span>
        <span class="translation-category">${data.category}</span>
      </div>
      <div class="translation-visuals">
        <div class="visual-panel">
          <span class="visual-panel-title">Makaton Symbol</span>
          ${data.symbol}
        </div>
        <div class="visual-panel">
          <span class="visual-panel-title">Hand Sign</span>
          ${data.sign}
        </div>
      </div>
      <div class="translation-description">
        <strong>How to sign:</strong> ${data.description}
      </div>
    `;
    resultsGrid.appendChild(card);
  });
}

// Generate the steps in the playback timeline
function renderTimeline(words) {
  playbackTimeline.innerHTML = '';
  words.forEach((word, index) => {
    const step = document.createElement('button');
    step.className = `timeline-step ${index === 0 ? 'active' : ''}`;
    step.textContent = word;
    step.onclick = () => selectStep(index);
    playbackTimeline.appendChild(step);
  });
}

// Highlight the active playing card
function highlightActiveStep(shouldScroll = true) {
  // Reset all cards and timeline steps
  document.querySelectorAll('.translation-card').forEach(c => c.classList.remove('active-play'));
  document.querySelectorAll('.timeline-step').forEach(s => s.classList.remove('active'));

  // Highlight active card
  const activeCard = document.getElementById(`card-${activeStepIndex}`);
  if (activeCard) {
    activeCard.classList.add('active-play');
    if (shouldScroll) {
      // Scroll active card into view smoothly
      activeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // Highlight timeline step
  const steps = playbackTimeline.children;
  if (steps && steps[activeStepIndex]) {
    steps[activeStepIndex].classList.add('active');
  }
}

// Playback Controls logic
function togglePlay() {
  if (isPlaying) {
    stopPlayback();
  } else {
    startPlayback();
  }
}

function startPlayback() {
  isPlaying = true;
  playBtn.textContent = 'Pause';
  playBtn.classList.remove('btn-primary');
  playBtn.classList.add('btn-warning');
  
  playbackTimer = setInterval(() => {
    activeStepIndex++;
    if (activeStepIndex >= currentTranslationWords.length) {
      activeStepIndex = 0; // loop back
    }
    highlightActiveStep();
  }, playbackSpeed);
}

function stopPlayback() {
  isPlaying = false;
  playBtn.textContent = 'Play';
  playBtn.classList.remove('btn-warning');
  playBtn.classList.add('btn-primary');
  
  if (playbackTimer) {
    clearInterval(playbackTimer);
    playbackTimer = null;
  }
}

function nextStep() {
  stopPlayback();
  if (currentTranslationWords.length === 0) return;
  activeStepIndex = (activeStepIndex + 1) % currentTranslationWords.length;
  highlightActiveStep();
}

function prevStep() {
  stopPlayback();
  if (currentTranslationWords.length === 0) return;
  activeStepIndex = (activeStepIndex - 1 + currentTranslationWords.length) % currentTranslationWords.length;
  highlightActiveStep();
}

function selectStep(index) {
  stopPlayback();
  activeStepIndex = index;
  highlightActiveStep();
}

function updateSpeed() {
  playbackSpeed = parseInt(speedRange.value);
  speedLabel.textContent = `${(playbackSpeed / 1000).toFixed(1)}s`;
  if (isPlaying) {
    stopPlayback();
    startPlayback();
  }
}

// Dictionary Explorer rendering
function renderDictionary(categoryFilter = 'all') {
  dictionaryGrid.innerHTML = '';
  
  Object.keys(dictionary).forEach(wordKey => {
    const data = dictionary[wordKey];
    if (categoryFilter !== 'all' && data.category !== categoryFilter) return;

    const itemCard = document.createElement('div');
    itemCard.className = 'dictionary-item-card';
    itemCard.textContent = data.word;
    itemCard.onclick = () => {
      phraseInput.value = data.word;
      performTranslation();
      // Scroll up to translator input
      document.getElementById('translator').scrollIntoView({ behavior: 'smooth' });
    };
    
    dictionaryGrid.appendChild(itemCard);
  });
}

function switchCategory(event, category) {
  // Update active tab styling
  document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  
  renderDictionary(category);
}

// Suggestion helpers
function useSuggestion(phrase) {
  phraseInput.value = phrase;
  performTranslation();
}

// Expose utility functions to the global window scope for HTML inline handlers
window.useSuggestion = useSuggestion;
window.switchCategory = switchCategory;
window.nextStep = nextStep;
window.prevStep = prevStep;
window.togglePlay = togglePlay;
window.selectStep = selectStep;
window.updateSpeed = updateSpeed;
