// Makaton Translator Dictionary Data
// UK English spelling and WTA standard terms applied.

export const dictionary = {
  "hello": {
    word: "hello",
    category: "Greetings",
    description: "Move your dominant hand, palm facing forward, side to side in a waving motion.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <circle cx="50" cy="45" r="30" fill="none" stroke="black" stroke-width="3"/>
        <circle cx="40" cy="40" r="3" fill="black"/>
        <circle cx="60" cy="40" r="3" fill="black"/>
        <path d="M35 55 Q50 70 65 55" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
        <path d="M15 45 Q5 35 15 25" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" class="animate-pulse-slow"/>
        <path d="M85 45 Q95 35 85 25" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" class="animate-pulse-slow"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-wave origin-bottom">
          <!-- Wrist -->
          <path d="M40 85 L42 70 L58 70 L60 85 Z" fill="#E3B69F" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <!-- Palm -->
          <path d="M35 70 C35 55 40 45 50 45 C60 45 65 55 65 70 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <!-- Fingers -->
          <path d="M36 50 V25 C36 22 39 22 39 25 V45" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <path d="M43 45 V18 C43 15 46 15 46 18 V45" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <path d="M50 45 V15 C50 12 53 12 53 15 V45" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <path d="M57 45 V20 C57 17 60 17 60 20 V48" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <!-- Thumb -->
          <path d="M35 60 C25 58 25 52 30 50 C33 49 35 52 35 55" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  "please": {
    word: "please",
    category: "Everyday",
    description: "Place your flat dominant hand on your chest and move it downwards once.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M50 15 C50 15 25 35 25 55 C25 70 35 80 50 80 C65 80 75 70 75 55 C75 35 50 15 50 15 Z" fill="none" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        <path d="M50 30 V65 M40 55 L50 65 L60 55" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="animate-slide-down-arrow"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Chest outline -->
        <path d="M10 90 Q50 60 90 90" fill="none" stroke="#858690" stroke-width="2" stroke-dasharray="4 4"/>
        <g class="animate-chest-stroke">
          <!-- Flat hand moving down -->
          <path d="M35 30 L65 30 L65 50 C65 56 60 60 50 60 C40 60 35 56 35 50 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <!-- Finger lines -->
          <line x1="42" y1="30" x2="42" y2="48" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <line x1="50" y1="30" x2="50" y2="52" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <line x1="58" y1="30" x2="58" y2="48" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <!-- Thumb -->
          <path d="M35 40 C30 40 28 35 32 33 C35 31 37 34 37 37" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  "thank you": {
    word: "thank you",
    category: "Everyday",
    description: "Touch your chin with the fingertips of your flat dominant hand, then move your hand down and forward.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <!-- Double arches representing appreciation -->
        <path d="M25 60 C35 35 65 35 75 60" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
        <path d="M35 70 C43 50 57 50 65 70" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
        <!-- Forward arrow -->
        <path d="M40 30 H65 M55 20 L65 30 L55 40" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="animate-slide-right-arrow"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Chin profile -->
        <path d="M20 15 Q40 15 45 35 Q40 50 20 50" fill="none" stroke="#858690" stroke-width="2" stroke-linecap="round"/>
        <g class="animate-chin-to-forward">
          <!-- Hand touching chin, then moving forward -->
          <path d="M42 35 C42 30 50 26 58 30 L80 45 C84 48 82 54 76 54 L52 50 C46 49 42 43 42 35 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <line x1="52" y1="33" x2="70" y2="44" stroke="black" stroke-width="3"/>
          <line x1="55" y1="38" x2="73" y2="49" stroke="black" stroke-width="3"/>
          <!-- Thumb tucked in -->
          <path d="M44 43 Q48 46 50 43" fill="none" stroke="black" stroke-width="3"/>
        </g>
      </svg>
    `
  },
  "feeling": {
    word: "feeling",
    category: "Feelings",
    description: "Brush the palm of your dominant hand upwards on your chest twice.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M50 20 C60 10 90 20 90 50 C90 75 50 90 50 90 C50 90 10 75 10 50 C10 20 40 10 50 20 Z" fill="none" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        <path d="M50 75 V40 M42 50 L50 40 L58 50" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="animate-slide-up-arrow"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Chest outline -->
        <path d="M10 90 Q50 65 90 90" fill="none" stroke="#858690" stroke-width="2" stroke-dasharray="4 4"/>
        <g class="animate-chest-brush-up">
          <!-- Hand brushing up -->
          <path d="M35 50 L65 45 L60 65 C58 72 50 75 42 72 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <line x1="42" y1="52" x2="52" y2="68" stroke="black" stroke-width="3"/>
          <line x1="48" y1="50" x2="57" y2="66" stroke="black" stroke-width="3"/>
          <!-- Extended middle finger concept -->
          <path d="M33 45 C30 42 34 38 37 41 L42 46" fill="#F9C7D5" stroke="black" stroke-width="3"/>
        </g>
      </svg>
    `
  },
  "better": {
    word: "better",
    category: "Feelings",
    description: "Form a thumbs-up gesture with your dominant hand, then lift it upwards to indicate improvement.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M30 75 H70 M50 75 V25 M40 40 L50 25 L60 40" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="50" cy="75" r="8" fill="black"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-thumbs-up-rise">
          <!-- Fist -->
          <rect x="35" y="45" width="30" height="30" rx="5" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <!-- Folded fingers details -->
          <line x1="35" y1="53" x2="55" y2="53" stroke="black" stroke-width="3"/>
          <line x1="35" y1="61" x2="55" y2="61" stroke="black" stroke-width="3"/>
          <line x1="35" y1="69" x2="55" y2="69" stroke="black" stroke-width="3"/>
          <!-- Thumb up -->
          <path d="M55 45 C55 35 60 25 67 25 C72 25 73 33 67 40 L60 45 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  "happy": {
    word: "happy",
    category: "Feelings",
    description: "Clap your hands together twice, moving them in a circular motion.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <circle cx="50" cy="50" r="35" fill="none" stroke="black" stroke-width="3"/>
        <circle cx="38" cy="42" r="4" fill="black"/>
        <circle cx="62" cy="42" r="4" fill="black"/>
        <path d="M28 55 Q50 85 72 55" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Two hands clapping circles -->
        <g class="animate-clap-left">
          <path d="M20 55 C20 40 30 35 40 45 L52 55 L35 70 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
        <g class="animate-clap-right">
          <path d="M80 55 C80 40 70 35 60 45 L48 55 L65 70 Z" fill="#E3B69F" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  "sad": {
    word: "sad",
    category: "Feelings",
    description: "Move your dominant hand slowly down in front of your face with fingers pointing down.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <circle cx="50" cy="50" r="35" fill="none" stroke="black" stroke-width="3"/>
        <circle cx="38" cy="42" r="4" fill="black"/>
        <circle cx="62" cy="42" r="4" fill="black"/>
        <path d="M32 68 Q50 50 68 68" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
        <!-- Tear -->
        <path d="M38 52 C38 52 35 58 38 60 C41 60 38 52 38 52" fill="#8cc4d1" stroke="#8cc4d1" stroke-width="1"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Face profile outline -->
        <path d="M30 20 Q55 20 55 45 Q55 70 30 70" fill="none" stroke="#858690" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 4"/>
        <g class="animate-sad-hand-down">
          <!-- Curved fingers pointing down moving slowly down -->
          <path d="M50 35 C50 35 53 15 57 18 C61 21 57 38 57 38" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <path d="M56 37 C56 37 60 17 64 20 C68 23 63 40 63 40" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <path d="M62 39 C62 39 67 20 71 23 C75 26 69 42 69 42" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <!-- Hand base -->
          <path d="M48 38 C48 38 48 50 58 52 C68 54 72 41 72 41" fill="none" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  "yes": {
    word: "yes",
    category: "Everyday",
    description: "Form a fist and tilt it up and down from the wrist like a nodding head.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M25 50 L45 70 L75 30" fill="none" stroke="black" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="animate-draw-check"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-nod-fist origin-bottom">
          <!-- Wrist -->
          <path d="M42 85 L44 70 L56 70 L58 85 Z" fill="#E3B69F" stroke="black" stroke-width="3"/>
          <!-- Fist -->
          <circle cx="50" cy="55" r="18" fill="#F9C7D5" stroke="black" stroke-width="3"/>
          <!-- Inner finger wraps -->
          <path d="M40 45 Q50 53 60 45" fill="none" stroke="black" stroke-width="3"/>
          <path d="M38 52 Q50 60 60 52" fill="none" stroke="black" stroke-width="3"/>
          <path d="M40 60 Q50 68 58 60" fill="none" stroke="black" stroke-width="3"/>
          <!-- Thumb overlay -->
          <path d="M32 58 Q48 58 48 48" fill="none" stroke="black" stroke-width="3"/>
        </g>
      </svg>
    `
  },
  "no": {
    word: "no",
    category: "Everyday",
    description: "Extend your index and middle fingers, then snap them down to touch your thumb twice.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M25 25 L75 75 M75 25 L25 75" fill="none" stroke="black" stroke-width="5" stroke-linecap="round" class="animate-draw-cross"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-no-snap">
          <!-- Wrist -->
          <path d="M40 85 L42 70 L58 70 L60 85 Z" fill="#E3B69F" stroke="black" stroke-width="3"/>
          <!-- Hand base -->
          <path d="M35 70 C35 58 42 55 50 55 C58 55 65 58 65 70 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <!-- Thumb -->
          <path d="M35 62 Q25 60 28 52 Q30 48 35 54" fill="#F9C7D5" stroke="black" stroke-width="3"/>
          <!-- Index and middle fingers extended/snapping -->
          <g class="animate-fingers-snap origin-bottom">
            <path d="M42 55 V30 C42 27 47 27 47 30 V55" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
            <path d="M50 55 V28 C50 25 55 25 55 28 V55" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          </g>
          <!-- Ring and pinky curled in -->
          <path d="M58 58 Q64 61 58 64" fill="none" stroke="black" stroke-width="3"/>
          <path d="M57 65 Q62 67 57 69" fill="none" stroke="black" stroke-width="3"/>
        </g>
      </svg>
    `
  },
  "more": {
    word: "more",
    category: "Everyday",
    description: "Place your non-dominant hand flat, palm down, and tap your dominant hand (as a fist) on top of it twice.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <!-- Multi-bar or addition concept -->
        <rect x="20" y="45" width="60" height="10" fill="black" rx="2"/>
        <rect x="45" y="20" width="10" height="60" fill="black" rx="2" class="animate-pulse-slow"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Non-dominant flat hand (bottom) -->
        <g>
          <path d="M20 70 L60 70 L60 82 C60 85 55 85 50 85 L20 85 Z" fill="#E3B69F" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <line x1="28" y1="70" x2="28" y2="85" stroke="black" stroke-width="2"/>
          <line x1="36" y1="70" x2="36" y2="85" stroke="black" stroke-width="2"/>
          <line x1="44" y1="70" x2="44" y2="85" stroke="black" stroke-width="2"/>
        </g>
        <!-- Dominant fist tapping on top (top) -->
        <g class="animate-tap-top">
          <circle cx="50" cy="40" r="15" fill="#F9C7D5" stroke="black" stroke-width="3"/>
          <path d="M42 32 Q50 38 58 32" fill="none" stroke="black" stroke-width="3"/>
          <path d="M40 38 Q50 44 58 38" fill="none" stroke="black" stroke-width="3"/>
          <!-- Thumb -->
          <path d="M35 43 Q48 43 48 35" fill="none" stroke="black" stroke-width="3"/>
        </g>
      </svg>
    `
  },
  "help": {
    word: "help",
    category: "Everyday",
    description: "Place your flat non-dominant hand palm up, place your dominant hand as a thumbs-up on top of it, and lift both together.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <!-- Supporting hands symbol -->
        <path d="M20 50 Q50 20 80 50" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
        <path d="M20 65 Q50 85 80 65" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
        <path d="M50 35 V65 M40 45 L50 35 L60 45" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="animate-bounce-slow"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-support-lift">
          <!-- Flat supporting hand (bottom) -->
          <path d="M25 70 H75 L70 82 H30 Z" fill="#E3B69F" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <!-- Active thumbs up hand (on top) -->
          <rect x="40" y="45" width="22" height="22" rx="3" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <line x1="40" y1="52" x2="55" y2="52" stroke="black" stroke-width="2"/>
          <line x1="40" y1="59" x2="55" y2="59" stroke="black" stroke-width="2"/>
          <!-- Thumb -->
          <path d="M56 45 C56 35 60 28 65 28 C68 28 69 34 65 40 L58 45" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  "good morning": {
    word: "good morning",
    category: "Greetings",
    description: "Form a thumbs-up for 'good', then move your flat dominant hand from your opposite shoulder down/across to represent the rising sun.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <!-- Sun rising over horizon -->
        <path d="M15 75 H85" stroke="black" stroke-width="3" stroke-linecap="round"/>
        <path d="M30 75 C30 50 70 50 70 75" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
        <path d="M50 45 V25 M32 50 L18 40 M68 50 L82 40 M50 75" stroke="black" stroke-width="3" stroke-linecap="round" class="animate-pulse-slow"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Horizon and rising motion path -->
        <path d="M20 70 C35 50 65 50 80 70" fill="none" stroke="#858690" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 4"/>
        <g class="animate-morning-sweep">
          <!-- Flat hand sweeping up and out -->
          <path d="M30 40 L55 35 L60 52 C60 57 55 60 48 60 L32 55 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <line x1="38" y1="41" x2="44" y2="55" stroke="black" stroke-width="2"/>
          <line x1="43" y1="39" x2="49" y2="53" stroke="black" stroke-width="2"/>
          <!-- Sunray details overlay inside the hand group -->
          <circle cx="50" cy="30" r="8" fill="#fcd860" stroke="black" stroke-width="2" class="animate-bounce-slow"/>
        </g>
      </svg>
    `
  },
  "home": {
    word: "home",
    category: "Everyday",
    description: "Touch the fingertips of both flat hands together to form a triangular roof shape in front of your chest.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M15 50 L50 20 L85 50 V80 H15 Z" fill="none" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        <rect x="42" y="55" width="16" height="25" fill="none" stroke="black" stroke-width="3"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-support-lift">
          <path d="M15 70 L48 35 C49 34 51 34 52 35 L85 70" fill="none" stroke="black" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M22 75 L48 45 L78 75" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  "food": {
    word: "food",
    category: "Everyday",
    description: "Touch the fingertips of your dominant hand (bunched together) to your lips twice.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M30 75 L38 45 M30 45 C30 35 46 35 46 45 C46 55 30 55 30 45" fill="none" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        <path d="M70 75 L62 45 M54 30 V45 H70 V30 M58 30 V45 M66 30 V45" fill="none" stroke="black" stroke-width="3" stroke-linejoin="round"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <path d="M25 50 Q50 35 75 50 Q50 65 25 50" fill="none" stroke="#858690" stroke-width="2" stroke-dasharray="4 4"/>
        <g class="animate-tap-top">
          <path d="M40 75 C45 60 52 48 58 48 C63 48 68 55 60 70 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="58" cy="48" r="4" fill="#F9C7D5" stroke="black" stroke-width="2"/>
          <circle cx="53" cy="52" r="4" fill="#F9C7D5" stroke="black" stroke-width="2"/>
        </g>
      </svg>
    `
  },
  "drink": {
    word: "drink",
    category: "Everyday",
    description: "Mimic holding a cup with your dominant hand and tipping it to your mouth.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <rect x="25" y="30" width="40" height="50" rx="5" fill="none" stroke="black" stroke-width="3"/>
        <path d="M65 40 H75 C80 40 80 60 75 60 H65" fill="none" stroke="black" stroke-width="3"/>
        <path d="M30 45 Q50 50 60 45" fill="none" stroke="black" stroke-width="2"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-nod-fist origin-bottom">
          <path d="M30 35 H60 V65 H30 Z" fill="none" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <path d="M60 42 H70 C75 42 75 58 70 58 H60" fill="none" stroke="black" stroke-width="3"/>
          <path d="M25 38 H40 M25 46 H40 M25 54 H40 M25 62 H40" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <path d="M42 35 C42 35 46 25 52 28 C55 30 52 35 52 35" fill="#F9C7D5" stroke="black" stroke-width="2"/>
        </g>
      </svg>
    `
  },
  "sleep": {
    word: "sleep",
    category: "Everyday",
    description: "Tilt your head to the side and rest it on the palms of your flat hands pressed together.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M70 30 C50 30 40 45 40 60 C40 75 55 85 70 85 C55 85 45 75 45 60 C45 45 55 30 70 30 Z" fill="none" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        <path d="M20 30 L30 35 M22 45 L32 42" stroke="black" stroke-width="3" stroke-linecap="round" class="animate-pulse-slow"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g transform="rotate(15, 50, 50)">
          <circle cx="50" cy="35" r="20" fill="none" stroke="#858690" stroke-width="2" stroke-dasharray="4 4"/>
          <path d="M42 38 Q50 45 58 38" fill="none" stroke="#858690" stroke-width="2" stroke-linecap="round"/>
          <g class="animate-support-lift">
            <path d="M30 65 L60 55 L65 72 C65 77 60 80 50 80 L35 78 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
            <line x1="38" y1="62" x2="48" y2="76" stroke="black" stroke-width="2"/>
            <line x1="44" y1="60" x2="54" y2="74" stroke="black" stroke-width="2"/>
          </g>
        </g>
      </svg>
    `
  },
  "friend": {
    word: "friend",
    category: "People",
    description: "Clasp both of your hands together in front of your chest, with fingers interlocked.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <circle cx="40" cy="50" r="22" fill="none" stroke="black" stroke-width="3"/>
        <circle cx="60" cy="50" r="22" fill="none" stroke="black" stroke-width="3"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-pulse-slow">
          <path d="M30 55 C30 40 45 35 50 48 C55 35 70 40 70 55 C70 70 50 82 50 82 C50 82 30 70 30 55 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <path d="M40 50 Q50 62 60 50" fill="none" stroke="black" stroke-width="3"/>
          <path d="M38 58 Q50 70 62 58" fill="none" stroke="black" stroke-width="3"/>
          <path d="M42 66 Q50 76 58 66" fill="none" stroke="black" stroke-width="3"/>
        </g>
      </svg>
    `
  },
  "stop": {
    word: "stop",
    category: "Everyday",
    description: "Push your flat dominant hand straight forward with your palm facing outwards.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M35 15 H65 L85 35 V65 L65 85 H35 L15 65 V35 Z" fill="none" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        <path d="M28 50 H72" fill="none" stroke="black" stroke-width="4" stroke-linecap="round"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-chin-to-forward">
          <path d="M35 60 C35 40 40 32 50 32 C60 32 65 40 65 60 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <path d="M36 40 V15 C36 12 39 12 39 15 V35" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <path d="M43 35 V10 C43 7 46 7 46 10 V35" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <path d="M50 35 V8 C50 5 53 5 53 8 V35" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <path d="M57 35 V12 C57 9 60 9 60 12 V38" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <path d="M35 50 C25 48 25 42 30 40 C33 39 35 42 35 45" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  "go": {
    word: "go",
    category: "Actions",
    description: "Point your dominant index finger in the direction you want to go.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M20 50 H80 M60 30 L80 50 L60 70" fill="none" stroke="black" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="animate-slide-right-arrow"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-chin-to-forward">
          <path d="M20 40 L20 60 L35 58 L35 42 Z" fill="#E3B69F" stroke="black" stroke-width="3"/>
          <rect x="35" y="38" width="25" height="24" rx="3" fill="#F9C7D5" stroke="black" stroke-width="3"/>
          <path d="M60 43 H85 C88 43 88 49 85 49 H60" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <line x1="45" y1="44" x2="55" y2="44" stroke="black" stroke-width="2"/>
          <line x1="45" y1="50" x2="55" y2="50" stroke="black" stroke-width="2"/>
          <line x1="45" y1="56" x2="55" y2="56" stroke="black" stroke-width="2"/>
        </g>
      </svg>
    `
  },
  "play": {
    word: "play",
    category: "Actions",
    description: "Circle both flat hands in front of your body twice, palms facing towards you.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <circle cx="35" cy="50" r="10" fill="black" class="animate-pulse-slow"/>
        <circle cx="65" cy="50" r="10" fill="black" class="animate-pulse-slow" style="animation-delay: 0.5s;"/>
        <path d="M25 70 Q50 85 75 70" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-morning-sweep">
          <path d="M15 50 C15 40 25 35 32 45 L42 55 L28 65 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
        <g class="animate-morning-sweep" style="animation-delay: 0.5s;">
          <path d="M85 50 C85 40 75 35 68 45 L58 55 L72 65 Z" fill="#E3B69F" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  "love": {
    word: "love",
    category: "Feelings",
    description: "Cross your arms over your chest, palms facing inwards.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M50 80 C50 80 15 55 15 35 C15 18 35 12 50 30 C65 12 85 18 85 35 C85 55 50 80 50 80 Z" fill="none" stroke="red" stroke-width="4" stroke-linejoin="round" class="animate-pulse-slow"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-pulse-slow">
          <!-- Crossed arms -->
          <path d="M30 85 L45 55 L75 85" fill="none" stroke="black" stroke-width="4" stroke-linecap="round"/>
          <path d="M70 85 L55 55 L25 85" fill="none" stroke="black" stroke-width="4" stroke-linecap="round"/>
          <!-- Hands on shoulders/chest -->
          <circle cx="45" cy="55" r="7" fill="#F9C7D5" stroke="black" stroke-width="3"/>
          <circle cx="55" cy="55" r="7" fill="#E3B69F" stroke="black" stroke-width="3"/>
        </g>
      </svg>
    `
  },
  "wash": {
    word: "wash",
    category: "Everyday",
    description: "Rub your hands together twice in a circular washing motion.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <circle cx="35" cy="40" r="10" fill="none" stroke="black" stroke-width="3"/>
        <circle cx="65" cy="40" r="10" fill="none" stroke="black" stroke-width="3"/>
        <!-- Water droplets -->
        <path d="M50 15 Q50 25 45 25 Q40 25 40 20 Q40 15 50 15 Z" fill="#8cc4d1" class="animate-pulse-slow"/>
        <path d="M60 20 Q60 28 56 28 Q52 28 52 24 Q52 20 60 20 Z" fill="#8cc4d1" class="animate-pulse-slow" style="animation-delay: 0.5s;"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-morning-sweep">
          <!-- Rubbing hands -->
          <path d="M32 60 C32 45 42 42 50 50 C58 42 68 45 68 60 C68 70 50 80 50 80 C50 80 32 70 32 60 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
          <path d="M42 58 Q50 66 58 58" fill="none" stroke="black" stroke-width="2"/>
          <path d="M40 64 Q50 72 60 64" fill="none" stroke="black" stroke-width="2"/>
        </g>
      </svg>
    `
  },
  "work": {
    word: "work",
    category: "Everyday",
    description: "Tap the edge of your flat dominant hand onto the back of your non-dominant hand twice.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <!-- Hammer -->
        <path d="M25 75 L45 55 M38 48 L48 58 L58 48 L48 38 Z" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        <!-- Spanner -->
        <path d="M75 25 L55 45 M65 25 L75 35 M50 50 L45 55" stroke="black" stroke-width="3" stroke-linejoin="round"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Bottom non-dominant hand -->
        <path d="M25 65 H65 L60 75 H30 Z" fill="#E3B69F" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        <g class="animate-tap-top">
          <!-- Top tapping flat hand edge -->
          <path d="M40 35 L45 55 L35 60 L30 40 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  "walk": {
    word: "walk",
    category: "Actions",
    description: "Move the index and middle finger of your dominant hand forward in a walking motion.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <circle cx="50" cy="25" r="10" fill="none" stroke="black" stroke-width="3"/>
        <path d="M50 35 V60 L38 80 M50 60 L62 80 M35 48 H65" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Ground line -->
        <line x1="15" y1="85" x2="85" y2="85" stroke="#858690" stroke-width="2" stroke-dasharray="4 4"/>
        <g class="animate-nod-fist origin-bottom">
          <!-- Fingers acting as walking legs -->
          <path d="M42 40 C42 40 40 25 50 25 C60 25 58 40 58 40" fill="none" stroke="black" stroke-width="3"/>
          <g class="animate-fingers-snap">
            <!-- Left leg -->
            <path d="M44 40 V75" fill="none" stroke="black" stroke-width="4" stroke-linecap="round"/>
            <!-- Right leg -->
            <path d="M56 40 V70" fill="none" stroke="black" stroke-width="4" stroke-linecap="round"/>
          </g>
        </g>
      </svg>
    `
  },
  "run": {
    word: "run",
    category: "Actions",
    description: "Hook your index fingers together and move both hands forward quickly.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <circle cx="55" cy="22" r="8" fill="none" stroke="black" stroke-width="3"/>
        <path d="M42 35 H60 L48 55 L65 78 M35 48 L48 35 M48 55 L32 60" fill="none" stroke="black" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <g class="animate-pulse-slow">
          <!-- Two index fingers hooked -->
          <path d="M30 45 Q50 45 48 35 M70 55 Q50 55 52 65" stroke="black" stroke-width="4" stroke-linecap="round" fill="none"/>
          <circle cx="48" cy="35" r="3" fill="black"/>
          <circle cx="52" cy="65" r="3" fill="black"/>
        </g>
      </svg>
    `
  },
  "mother": {
    word: "mother",
    category: "People",
    description: "Tap your dominant index finger onto the palm of your non-dominant hand twice.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <circle cx="35" cy="35" r="12" fill="none" stroke="black" stroke-width="3"/>
        <path d="M20 75 Q35 60 50 75" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
        <circle cx="65" cy="45" r="8" fill="none" stroke="black" stroke-width="3"/>
        <path d="M55 75 Q65 65 75 75" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Non-dominant flat hand palm up -->
        <path d="M25 60 H75 L70 72 H30 Z" fill="#E3B69F" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        <g class="animate-tap-top">
          <!-- Dominant index finger tapping -->
          <path d="M48 25 V48" stroke="black" stroke-width="4" stroke-linecap="round"/>
          <path d="M42 22 C42 22 45 15 50 15 C55 15 58 22 58 22" stroke="black" stroke-width="3" fill="#F9C7D5"/>
        </g>
      </svg>
    `
  },
  "father": {
    word: "father",
    category: "People",
    description: "Tap your dominant index and middle fingers together onto the palm of your non-dominant hand twice.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <circle cx="50" cy="30" r="14" fill="none" stroke="black" stroke-width="3"/>
        <path d="M30 80 Q50 60 70 80" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Non-dominant flat hand palm up -->
        <path d="M25 60 H75 L70 72 H30 Z" fill="#E3B69F" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        <g class="animate-tap-top">
          <!-- Dominant index and middle finger tapping -->
          <path d="M46 25 V48 M54 25 V48" stroke="black" stroke-width="4" stroke-linecap="round"/>
          <path d="M40 22 C40 22 47 14 55 14 C63 14 60 22 60 22" stroke="black" stroke-width="3" fill="#F9C7D5" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  "school": {
    word: "school",
    category: "Everyday",
    description: "Tap flat hands palm-to-palm twice like closing pages of a book.",
    symbol: `
      <svg viewBox="0 0 100 100" class="makaton-symbol-svg">
        <path d="M15 40 L50 25 L85 40 M50 25 V75 M15 70 L50 85 L85 70 M15 40 V70 M85 40 V70" fill="none" stroke="black" stroke-width="3" stroke-linejoin="round"/>
      </svg>
    `,
    sign: `
      <svg viewBox="0 0 100 100" class="makaton-sign-svg">
        <!-- Left flat hand -->
        <g class="animate-clap-left">
          <path d="M20 50 C20 40 32 35 42 45 L50 55 L35 68 Z" fill="#F9C7D5" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
        <!-- Right flat hand -->
        <g class="animate-clap-right">
          <path d="M80 50 C80 40 68 35 58 45 L50 55 L65 68 Z" fill="#E3B69F" stroke="black" stroke-width="3" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  }
};

// Map of common phrases/sentences to dictionary words for tokenisation
export const phraseMap = {
  "feeling better": ["feeling", "better"],
  "feel better": ["feeling", "better"],
  "good morning": ["good morning"],
  "thank you": ["thank you"],
  "yes please": ["yes", "please"],
  "no thank you": ["no", "thank you"],
  "more help": ["more", "help"],
  "go home": ["go", "home"],
  "eat food": ["food"],
  "want drink": ["drink"],
  "go play": ["go", "play"],
  "good friend": ["good", "friend"],
  "walk home": ["walk", "home"],
  "run home": ["run", "home"],
  "go school": ["go", "school"],
  "love mother": ["love", "mother"],
  "love father": ["love", "father"],
  "love mum": ["love", "mother"],
  "love dad": ["love", "father"]
};

// Help helper function to tokenise query into list of supported words/phrases
export function translatePhrase(inputPhrase) {
  const normalised = inputPhrase.toLowerCase().trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g,"");
  if (!normalised) return [];

  // Check direct phrase match
  if (phraseMap[normalised]) {
    return phraseMap[normalised];
  }

  // Split into words and scan for matching dictionary keys or phrase mappings
  const tokens = normalised.split(/\s+/);
  const results = [];
  let i = 0;

  while (i < tokens.length) {
    // Check two-word phrases
    if (i < tokens.length - 1) {
      const twoWords = `${tokens[i]} ${tokens[i+1]}`;
      if (phraseMap[twoWords]) {
        results.push(...phraseMap[twoWords]);
        i += 2;
        continue;
      }
      if (dictionary[twoWords]) {
        results.push(twoWords);
        i += 2;
        continue;
      }
    }

    // Check single-word exact match
    const singleWord = tokens[i];
    // Map common variants
    let mappedWord = singleWord;
    if (singleWord === "hello" || singleWord === "hi" || singleWord === "hey") {
      mappedWord = "hello";
    } else if (singleWord === "please") {
      mappedWord = "please";
    } else if (singleWord === "thanks" || singleWord === "thank") {
      mappedWord = "thank you";
    } else if (singleWord === "feel" || singleWord === "feels" || singleWord === "feeling") {
      mappedWord = "feeling";
    } else if (singleWord === "better" || singleWord === "well") {
      mappedWord = "better";
    } else if (singleWord === "happy" || singleWord === "glad") {
      mappedWord = "happy";
    } else if (singleWord === "sad" || singleWord === "unhappy") {
      mappedWord = "sad";
    } else if (singleWord === "yes" || singleWord === "yep" || singleWord === "yeah") {
      mappedWord = "yes";
    } else if (singleWord === "no" || singleWord === "nope" || singleWord === "nay") {
      mappedWord = "no";
    } else if (singleWord === "more") {
      mappedWord = "more";
    } else if (singleWord === "help" || singleWord === "support") {
      mappedWord = "help";
    } else if (singleWord === "home" || singleWord === "house") {
      mappedWord = "home";
    } else if (singleWord === "food" || singleWord === "eat" || singleWord === "hungry") {
      mappedWord = "food";
    } else if (singleWord === "drink" || singleWord === "cup" || singleWord === "thirsty") {
      mappedWord = "drink";
    } else if (singleWord === "sleep" || singleWord === "bed" || singleWord === "tired") {
      mappedWord = "sleep";
    } else if (singleWord === "friend" || singleWord === "pal" || singleWord === "mate") {
      mappedWord = "friend";
    } else if (singleWord === "stop") {
      mappedWord = "stop";
    } else if (singleWord === "go") {
      mappedWord = "go";
    } else if (singleWord === "play" || singleWord === "toy") {
      mappedWord = "play";
    } else if (singleWord === "love" || singleWord === "like" || singleWord === "adore") {
      mappedWord = "love";
    } else if (singleWord === "wash" || singleWord === "clean" || singleWord === "bath") {
      mappedWord = "wash";
    } else if (singleWord === "work" || singleWord === "job" || singleWord === "office") {
      mappedWord = "work";
    } else if (singleWord === "walk" || singleWord === "hike" || singleWord === "step") {
      mappedWord = "walk";
    } else if (singleWord === "run" || singleWord === "jog" || singleWord === "sprint") {
      mappedWord = "run";
    } else if (singleWord === "mother" || singleWord === "mum" || singleWord === "mummy" || singleWord === "mom") {
      mappedWord = "mother";
    } else if (singleWord === "father" || singleWord === "dad" || singleWord === "daddy" || singleWord === "pop") {
      mappedWord = "father";
    } else if (singleWord === "school" || singleWord === "class" || singleWord === "lesson") {
      mappedWord = "school";
    }

    if (dictionary[mappedWord]) {
      results.push(mappedWord);
    }
    i++;
  }

  return results;
}
