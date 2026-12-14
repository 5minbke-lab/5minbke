
const recipes = [
  {
    id: 1,
    name: "Masala Cheese Toast",
    category: "Breakfast",
    time: 10,
    difficulty: "Easy",
    emoji: "🥪",
    bg: "#fff0e6",
    description: "Crispy toast loaded with spiced vegetables and melted cheese.",
    ingredients: [
      "2 bread slices",
      "2 tbsp chopped onion",
      "2 tbsp chopped tomato",
      "2 tbsp grated cheese",
      "¼ tsp chilli powder",
      "A pinch of salt",
      "1 tsp butter"
    ],
    steps: [
      "Wash the vegetables. Ask an adult to help chop them if needed.",
      "Mix onion, tomato, chilli powder and salt in a bowl.",
      "Spread the mixture over one bread slice and add cheese.",
      "Place the bread in a lightly buttered pan. Cover and cook on low heat until the base is crisp and the cheese melts.",
      "Serve hot. Keep the pan handle turned inward and use an adult's help around the hot pan."
    ]
  },
  {
    id: 2,
    name: "Egg Fried Rice",
    category: "Lunch",
    time: 15,
    difficulty: "Easy",
    emoji: "🍚",
    bg: "#fff4d9",
    description: "A filling rice bowl with egg, vegetables and simple seasoning.",
    ingredients: [
      "1 cup cooked, cooled rice",
      "1 egg",
      "¼ cup chopped mixed vegetables",
      "1 tbsp oil",
      "1 tbsp chopped spring onion (optional)",
      "1 tsp soy sauce",
      "A little salt and pepper"
    ],
    steps: [
      "Use rice that was cooked safely, cooled quickly and kept refrigerated. Do not use rice left at room temperature for hours.",
      "Heat oil in a pan. Add vegetables and cook until tender.",
      "Move vegetables aside. Add the egg and scramble until fully cooked with no runny egg remaining.",
      "Add the rice, soy sauce, salt and pepper. Stir-fry until steaming hot throughout.",
      "Mix in spring onion and serve immediately. Ask an adult to help with the hot pan."
    ]
  },
  {
    id: 3,
    name: "Banana Peanut Toast",
    category: "Breakfast",
    time: 5,
    difficulty: "Easy",
    emoji: "🍌",
    bg: "#fff3d6",
    description: "A quick sweet toast with banana slices and peanut butter.",
    ingredients: [
      "2 bread slices",
      "1 ripe banana",
      "2 tbsp peanut butter",
      "A pinch of cinnamon (optional)"
    ],
    steps: [
      "Toast the bread until lightly crisp.",
      "Spread peanut butter evenly over each slice.",
      "Peel and slice the banana. Ask for help if you are not comfortable using a knife.",
      "Arrange banana slices on the toast.",
      "Sprinkle cinnamon if you like and enjoy. Check that nobody eating has a peanut allergy."
    ]
  },
  {
    id: 4,
    name: "Spicy Corn Chaat",
    category: "Snacks",
    time: 8,
    difficulty: "Easy",
    emoji: "🌽",
    bg: "#fff1d8",
    description: "Sweet corn tossed with lemon, spices and fresh vegetables.",
    ingredients: [
      "1 cup sweet corn kernels",
      "2 tbsp chopped onion",
      "2 tbsp chopped tomato",
      "1 tbsp lemon juice",
      "¼ tsp chaat masala",
      "A pinch of chilli powder",
      "1 tbsp chopped coriander"
    ],
    steps: [
      "Cook the corn in boiling water until tender, then drain. Use an adult's help with boiling water.",
      "Let the corn cool until safe to handle.",
      "Mix corn, onion and tomato in a bowl.",
      "Add lemon juice, chaat masala and chilli powder. Mix well.",
      "Top with coriander and serve fresh."
    ]
  },
  {
    id: 5,
    name: "Quick Veg Noodles",
    category: "Dinner",
    time: 15,
    difficulty: "Easy",
    emoji: "🍜",
    bg: "#fce8e6",
    description: "Comforting noodles with colourful vegetables and mild seasoning.",
    ingredients: [
      "1 pack plain noodles",
      "½ cup thinly sliced vegetables",
      "1 tsp oil",
      "½ tsp soy sauce",
      "Noodle seasoning, used sparingly",
      "2 cups water"
    ],
    steps: [
      "Bring water to a boil in a saucepan. Ask an adult to help with the stove and hot water.",
      "Add noodles and cook according to the packet directions until fully tender. Drain carefully, keeping your hands away from steam.",
      "Heat oil in a pan and cook the vegetables until tender.",
      "Add cooked noodles, soy sauce and a little seasoning. Toss until piping hot.",
      "Turn off the heat and let the noodles cool slightly before eating."
    ]
  },
  {
    id: 6,
    name: "Chilli Potato Bites",
    category: "Snacks",
    time: 20,
    difficulty: "Medium",
    emoji: "🥔",
    bg: "#fff0df",
    description: "Crispy-style potato cubes coated in a tangy, mildly spicy sauce.",
    ingredients: [
      "2 medium potatoes",
      "1 tbsp oil",
      "1 tbsp tomato ketchup",
      "½ tsp soy sauce",
      "¼ tsp chilli powder",
      "1 tbsp chopped spring onion",
      "A pinch of salt"
    ],
    steps: [
      "Wash, peel if preferred, and cut potatoes into small even cubes. Ask an adult for help with the knife.",
      "Boil the potato cubes until just tender, then drain. Let excess steam escape.",
      "With adult supervision, heat oil in a pan. Add potatoes and cook, turning carefully, until golden and cooked through.",
      "Mix ketchup, soy sauce and chilli powder in a small bowl.",
      "Add sauce to the potatoes and toss over low heat for about one minute. Top with spring onion and serve hot."
    ]
  },
  {
    id: 7,
    name: "Paneer Wrap",
    category: "Lunch",
    time: 15,
    difficulty: "Easy",
    emoji: "🌯",
    bg: "#f4f0dc",
    description: "A soft roti wrap filled with tasty spiced paneer and vegetables.",
    ingredients: [
      "1 roti or tortilla",
      "½ cup paneer cubes",
      "¼ cup sliced capsicum",
      "2 tbsp sliced onion",
      "1 tsp oil",
      "¼ tsp cumin powder",
      "A pinch of salt",
      "2 tbsp plain yoghurt (optional)"
    ],
    steps: [
      "Wash the vegetables. Cut paneer and vegetables into small pieces; ask an adult for help with the knife.",
      "Heat oil in a pan with adult supervision. Add onion and capsicum and cook until softened.",
      "Add paneer, cumin powder and salt. Cook, stirring gently, until the paneer is hot throughout.",
      "Warm the roti in a pan. Turn off the heat before assembling.",
      "Place the filling in the centre, add yoghurt if desired, fold the sides and roll. Eat while warm."
    ]
  },
  {
    id: 8,
    name: "Yoghurt Fruit Bowl",
    category: "Breakfast",
    time: 5,
    difficulty: "Easy",
    emoji: "🍓",
    bg: "#ffeef2",
    description: "A cool bowl of yoghurt topped with fresh seasonal fruit.",
    ingredients: [
      "¾ cup plain yoghurt",
      "½ banana",
      "½ cup chopped seasonal fruit",
      "1 tsp honey (optional)",
      "1 tbsp oats or nuts (optional)"
    ],
    steps: [
      "Wash all fruit well under clean running water.",
      "Peel and cut the banana and other fruit. Ask for help with the knife.",
      "Spoon the yoghurt into a clean bowl.",
      "Add the fruit on top. Drizzle with honey if you like.",
      "Finish with oats or nuts. Keep yoghurt refrigerated until serving. Do not give honey to children under one year old."
    ]
  }
];

const recipeGrid = document.getElementById("recipeGrid");
const searchInput = document.getElementById("recipeSearch");
const emptyState = document.getElementById("emptyState");
const resultsCount = document.getElementById("resultsCount");
const showFavouritesButton = document.getElementById("showFavourites");
const modal = document.getElementById("recipeModal");
const toast = document.getElementById("toast");

let activeCategory = "All";
let favouritesOnly = false;
let favourites = loadFavourites();
let toastTimeout;

function loadFavourites() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("fiveMinBkeFavourites") || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveFavourites() {
  try {
    localStorage.setItem(
      "fiveMinBkeFavourites",
      JSON.stringify(favourites)
    );
  } catch (error) {
    showToast("Your browser could not save favourites.");
  }
}

/**
 * @param {string} message
 */
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function renderRecipes() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = recipes.filter(recipe => {
    const matchesCategory =
      activeCategory === "All" ||
      recipe.category === activeCategory;

    const searchable = [
      recipe.name,
      recipe.description,
      recipe.category,
      ...recipe.ingredients
    ].join(" ").toLowerCase();

    const matchesSearch = searchable.includes(query);

    const matchesFavourite =
      !favouritesOnly ||
      favourites.includes(recipe.id);

    return matchesCategory &&
      matchesSearch &&
      matchesFavourite;
  });

  recipeGrid.innerHTML = "";

  filtered.forEach(recipe => {
    const card = document.createElement("article");

    card.className = "recipe-card";

    const isFav = favourites.includes(recipe.id);

    card.innerHTML = `
      <div class="card-visual" style="--card-bg:${recipe.bg}">
        <span class="card-emoji" aria-hidden="true">${recipe.emoji}</span>

        <button
          class="fav-button ${isFav ? "is-fav" : ""}"
          data-favourite="${recipe.id}"
          aria-label="${isFav ? "Remove from" : "Add to"} favourites"
          aria-pressed="${isFav}"
        >${isFav ? "♥" : "♡"}</button>
      </div>

      <div class="card-content">
        <div class="card-meta">
          <span>◷ ${recipe.time} MIN</span>
          <span>• ${recipe.category.toUpperCase()}</span>
        </div>

        <h3>${recipe.name}</h3>
        <p>${recipe.description}</p>

        <div class="card-bottom">
          <span class="difficulty">${recipe.difficulty}</span>
          <button class="view-button" data-view="${recipe.id}">
            View recipe →
          </button>
        </div>
      </div>
    `;

    recipeGrid.appendChild(card);
  });

  resultsCount.textContent =
    `${filtered.length} ${filtered.length === 1 ? "recipe" : "recipes"}`;

  emptyState.hidden = filtered.length !== 0;
}

/**
 * @param {number} id Recipe ID to add or remove from favourites.
 */
function toggleFavourite(id) {
  if (favourites.includes(id)) {
    favourites = favourites.filter(item => item !== id);
    showToast("Removed from favourites");
  } else {
    favourites.push(id);
    showToast("Saved to favourites ♥");
  }

  saveFavourites();
  renderRecipes();
}

/**
 * @param {number} id Recipe ID to display.
 */
function openRecipe(id) {
  const recipe = recipes.find(item => item.id === id);

  if (!recipe) return;

  document.getElementById("modalEmoji").textContent = recipe.emoji;
  document.getElementById("modalCategory").textContent = recipe.category;
  document.getElementById("modalTitle").textContent = recipe.name;
  document.getElementById("modalDescription").textContent = recipe.description;
  document.getElementById("modalTime").textContent = `◷ ${recipe.time} minutes`;
  document.getElementById("modalDifficulty").textContent = `• ${recipe.difficulty}`;

  const ingredients = document.getElementById("modalIngredients");
  const steps = document.getElementById("modalSteps");

  ingredients.innerHTML = "";
  steps.innerHTML = "";

  recipe.ingredients.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ingredients.appendChild(li);
  });

  recipe.steps.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    steps.appendChild(li);
  });

  modal.hidden = false;
  document.body.style.overflow = "hidden";

  document.getElementById("closeModal").focus();
}

function closeRecipe() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

recipeGrid.addEventListener("click", event => {
  const favButton = event.target.closest("[data-favourite]");
  const viewButton = event.target.closest("[data-view]");

  if (favButton) {
    toggleFavourite(Number(favButton.dataset.favourite));
  }

  if (viewButton) {
    openRecipe(Number(viewButton.dataset.view));
  }
});

searchInput.addEventListener("input", renderRecipes);

document.getElementById("categoryFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".filter-chip").forEach(chip => {
    chip.classList.toggle("active", chip === button);
  });

  renderRecipes();
});

showFavouritesButton.addEventListener("click", () => {
  favouritesOnly = !favouritesOnly;

  showFavouritesButton.setAttribute(
    "aria-pressed",
    String(favouritesOnly)
  );

  showFavouritesButton.textContent = favouritesOnly
    ? "♥ Show all recipes"
    : "♡ Show favourites";

  renderRecipes();
});

document.getElementById("closeModal").addEventListener("click", closeRecipe);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeRecipe();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) {
    closeRecipe();
  }
});

// Mobile navigation

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Cooking timer

const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");
const timerDisplay = document.getElementById("timerDisplay");
const timerMessage = document.getElementById("timerMessage");

let remainingSeconds = 300;
let timerInterval = null;
let timerRunning = false;

function readTimerInputs() {
  const mins = Math.max(
    0,
    Math.min(99, Number.parseInt(minutesInput.value, 10) || 0)
  );

  const secs = Math.max(
    0,
    Math.min(59, Number.parseInt(secondsInput.value, 10) || 0)
  );

  minutesInput.value = mins;
  secondsInput.value = secs;

  return mins * 60 + secs;
}

function displayTime() {
  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;

  timerDisplay.textContent =
    `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;
}

document.getElementById("startTimer").addEventListener("click", () => {
  if (timerRunning) return;

  if (remainingSeconds <= 0) {
    remainingSeconds = readTimerInputs();
  }

  if (remainingSeconds <= 0) {
    timerMessage.textContent = "Set a time greater than zero first.";
    return;
  }

  timerRunning = true;

  timerMessage.textContent =
    "Timer is running. Stay nearby while cooking.";

  timerInterval = setInterval(() => {
    remainingSeconds -= 1;
    displayTime();

    if (remainingSeconds <= 0) {
      stopTimer();

      remainingSeconds = 0;
      displayTime();

      timerMessage.textContent =
        "Time is up! Check your food carefully.";

      showToast("⏰ Timer finished!");

      if ("vibrate" in navigator) {
        navigator.vibrate([200, 100, 200]);
      }
    }
  }, 1000);
});

document.getElementById("pauseTimer").addEventListener("click", () => {
  if (!timerRunning) {
    timerMessage.textContent = "Timer is already paused.";
    return;
  }

  stopTimer();

  timerMessage.textContent =
    "Paused. Press Start to continue.";
});

document.getElementById("resetTimer").addEventListener("click", () => {
  stopTimer();

  remainingSeconds = readTimerInputs();

  displayTime();

  timerMessage.textContent =
    "Timer reset. Ready when you are.";
});

[minutesInput, secondsInput].forEach(input => {
  input.addEventListener("change", () => {
    if (timerRunning) return;

    remainingSeconds = readTimerInputs();

    displayTime();

    timerMessage.textContent = "Time updated.";
  });
});

// Footer year

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// Start website

renderRecipes();
displayTime();
