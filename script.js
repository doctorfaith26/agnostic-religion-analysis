const entries = [
  {
    slug: "theism",
    title: "Theism",
    category: "Concepts",
    status: "Starter note",
    summary: "The broad family of views that affirms one or more gods, often understood as having a relationship to the world.",
    tags: ["Philosophical", "Experiential"],
    overview: "Theism includes many different ideas about divine nature, number, and involvement in the world. A useful inquiry starts by specifying which version is being considered rather than treating every theistic tradition as the same claim.",
    questions: [
      "Which conception of God is being discussed, and what does it claim?",
      "What do arguments from contingency, design, morality, or religious experience establish—and what assumptions do they depend on?",
      "How should proposed evidence be weighed alongside challenges such as divine hiddenness and the problem of suffering?"
    ],
    sourceNote: "No references have been added to this starter note."
  },
  {
    slug: "reincarnation",
    title: "Reincarnation",
    category: "Afterlife",
    status: "Starter note",
    summary: "The idea that some aspect of a person continues after death and is born again in another life.",
    tags: ["Historical", "Experiential"],
    overview: "Reincarnation appears in varied religious and philosophical traditions, with different accounts of what continues between lives. Some discussions examine reports of memories attributed to previous lives; interpretations and standards of evidence differ.",
    questions: [
      "What, according to a particular tradition, is said to persist from one life to another?",
      "How are reported memories investigated, and how are information transfer, cultural influence, and ordinary memory errors considered?",
      "What findings would distinguish reincarnation from alternative explanations?"
    ],
    sourceNote: "No references have been added to this starter note."
  },
  {
    slug: "religious-experience",
    title: "Religious experience",
    category: "Experience",
    status: "Starter note",
    summary: "Experiences that people interpret as encounters with the divine, a transcendent reality, or a spiritual presence.",
    tags: ["Experiential", "Philosophical"],
    overview: "People across cultures describe experiences they understand as spiritual or religious. The experiences are important data about human life; what, if anything, they show about a reality beyond the experiencer is a further question.",
    questions: [
      "How do people describe these experiences, and how does interpretation vary across cultures and traditions?",
      "When can personal experience reasonably support a claim, and what are the limits of testimony?",
      "How might psychological, neurological, or social explanations relate to—not necessarily settle—the question of meaning?"
    ],
    sourceNote: "No references have been added to this starter note."
  },
  {
    slug: "miracles",
    title: "Miracles",
    category: "Events",
    status: "Starter note",
    summary: "Events understood by some as acts of divine agency or as departures from the ordinary course of nature.",
    tags: ["Historical", "Scientific"],
    overview: "Claims of miracles range from extraordinary recoveries to reports of supernatural events. Assessing a particular claim calls for attention to what was observed, the quality of the records, and the explanations available.",
    questions: [
      "What exactly is claimed to have happened, and how close are the available accounts to the event?",
      "How do prior expectations, witness reliability, and the possibility of unknown natural causes affect the assessment?",
      "What evidence could support a specific explanation over other explanations?"
    ],
    sourceNote: "No references have been added to this starter note."
  }
];

const categories = ["All topics", ...new Set(entries.map((entry) => entry.category))];
const grid = document.querySelector("#entry-grid");
const filters = document.querySelector("#filters");
const search = document.querySelector("#search");
const count = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const indexQuery = document.querySelector("#index-query");
const mainEntryList = document.querySelector("#main-entry-list");
const topicLinks = document.querySelector("#topic-links");
const mainPage = document.querySelector("#main-page");
const indexView = document.querySelector("#index-view");
const articleView = document.querySelector("#article-view");
const searchSuggestions = document.querySelector("#search-suggestions");
let activeCategory = "All topics";
let suggestionIndex = -1;

function renderMainPage() {
  mainEntryList.innerHTML = entries.map((entry) => `
    <a href="#/entry/${entry.slug}">
      <strong>${entry.title}</strong>
      <span>${entry.summary}</span>
    </a>
  `).join("");

  topicLinks.innerHTML = categories.slice(1).map((category) => `
    <button type="button" data-topic="${category}">${category}</button>
  `).join("");
  document.querySelector("#entry-total").textContent = String(entries.length);
}

function renderFilters() {
  filters.innerHTML = categories.map((category) => `
    <button class="filter-button" type="button" data-category="${category}" aria-pressed="${category === activeCategory}">
      ${category}
    </button>
  `).join("");
}

function renderEntries() {
  const term = (indexQuery?.value || "").trim().toLocaleLowerCase();
  const visible = entries.filter((entry) => {
    const matchesCategory = activeCategory === "All topics" || entry.category === activeCategory;
    const searchable = `${entry.title} ${entry.category} ${entry.summary} ${entry.tags.join(" ")}`.toLocaleLowerCase();
    return matchesCategory && searchable.includes(term);
  });

  count.textContent = `${String(visible.length).padStart(2, "0")} ${visible.length === 1 ? "entry" : "entries"}`;
  emptyState.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
  grid.innerHTML = visible.map((entry) => `
    <a class="entry-card" href="#/entry/${entry.slug}">
      <strong>${entry.title}</strong>
      <p>${entry.summary} <span>${entry.category} · ${entry.status}</span></p>
    </a>
  `).join("");
}

function showSearchSuggestions() {
  const term = search.value.trim().toLocaleLowerCase();
  suggestionIndex = -1;

  if (!term) {
    searchSuggestions.hidden = true;
    searchSuggestions.innerHTML = "";
    return;
  }

  const matches = entries.filter((entry) =>
    `${entry.title} ${entry.category}`
      .toLocaleLowerCase()
      .includes(term)
  ).slice(0, 6);

  if (!matches.length) {
    searchSuggestions.hidden = true;
    searchSuggestions.innerHTML = "";
    return;
  }

  searchSuggestions.innerHTML = matches.map((entry) => `
    <button class="search-suggestion" type="button" role="option" data-slug="${entry.slug}">
      ${entry.title}
    </button>
  `).join("");
  searchSuggestions.hidden = false;
}

function openSuggestion(slug) {
  search.value = "";
  searchSuggestions.hidden = true;
  window.location.hash = `#/entry/${slug}`;
}

function renderArticle(entry) {
  mainPage.hidden = true;
  indexView.hidden = true;
  articleView.innerHTML = `
    <div class="article-layout">
      <div>
        <header class="article-header">
          <h1>${entry.title}</h1>
          <p class="article-deck">${entry.summary}</p>
        </header>
        <nav class="toc" aria-label="Contents">
          <h2>Contents</h2>
          <ol>
            <li><a href="#article-overview">Overview</a></li>
            <li><a href="#article-questions">Questions to explore</a></li>
            <li><a href="#article-sources">Sources</a></li>
          </ol>
        </nav>
        <div class="article-body">
        <h2 id="article-overview">Overview</h2>
        <p>${entry.overview}</p>
        <h2 id="article-questions">Questions to explore</h2>
        <ul>${entry.questions.map((question) => `<li>${question}</li>`).join("")}</ul>
        <h2 id="article-sources">Sources</h2>
        <p>${entry.sourceNote}</p>
        </div>
      </div>
      <aside>
        <section class="infobox">
          <h2>${entry.title}</h2>
          <dl>
            <div><dt>Category</dt><dd>${entry.category}</dd></div>
            <div><dt>Evidence</dt><dd>${entry.tags.join(", ")}</dd></div>
            <div><dt>Status</dt><dd>${entry.status}</dd></div>
          </dl>
        </section>
        <section class="article-status">
          <p>This article is a starting point for research, not a conclusion.</p>
        </section>
      </aside>
    </div>
  `;
  articleView.hidden = false;
  document.title = `${entry.title} - Agnostic Religion Analysis`;
}

function renderRoute() {
  const match = window.location.hash.match(/^#\/entry\/([a-z0-9-]+)$/);
  if (match) {
    const entry = entries.find((item) => item.slug === match[1]);
    if (entry) {
      renderArticle(entry);
      window.scrollTo(0, 0);
      return;
    }
    mainPage.hidden = true;
    indexView.hidden = true;
    articleView.hidden = false;
    articleView.innerHTML = '<div class="not-found"><h1>That entry is not in the index.</h1><a href="#main-page">Back to the main page</a></div>';
    window.scrollTo(0, 0);
    return;
  }

  articleView.hidden = true;
  if (window.location.hash === "#/index") {
    mainPage.hidden = true;
    indexView.hidden = false;
  } else {
    mainPage.hidden = false;
    indexView.hidden = true;
  }
  renderEntries();
  document.title = window.location.hash === "#/index"
    ? "Contents - Agnostic Religion Analysis"
    : "Agnostic Religion Analysis";
  const anchor = window.location.hash.slice(1);
  if (anchor && !anchor.startsWith("/") ) {
    requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView());
  }
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  renderEntries();
});

topicLinks.addEventListener("click", (event) => {
  const button = event.target.closest("[data-topic]");
  if (!button) return;
  activeCategory = button.dataset.topic;
  window.location.hash = "#/index";
  requestAnimationFrame(() => {
    renderFilters();
    renderEntries();
  });
});

document.querySelector("#site-search").addEventListener("submit", (event) => {
  event.preventDefault();
  activeCategory = "All topics";
  indexQuery.value = search.value;
  searchSuggestions.hidden = true;
  window.location.hash = "#/index";
  requestAnimationFrame(() => {
    renderFilters();
    renderEntries();
  });
});

search.addEventListener("input", showSearchSuggestions);

search.addEventListener("keydown", (event) => {
  const options = [...searchSuggestions.querySelectorAll(".search-suggestion")];
  if (!options.length) return;

  if (event.key === "ArrowDown") {
    event.preventDefault();
    suggestionIndex = (suggestionIndex + 1) % options.length;
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    suggestionIndex = (suggestionIndex - 1 + options.length) % options.length;
  } else if (event.key === "Enter" && suggestionIndex >= 0) {
    event.preventDefault();
    openSuggestion(options[suggestionIndex].dataset.slug);
    return;
  } else if (event.key === "Escape") {
    searchSuggestions.hidden = true;
    return;
  } else {
    return;
  }

  options.forEach((option, index) => option.classList.toggle("active", index === suggestionIndex));
});

searchSuggestions.addEventListener("click", (event) => {
  const suggestion = event.target.closest("[data-slug]");
  if (suggestion) openSuggestion(suggestion.dataset.slug);
});

search.addEventListener("blur", () => {
  window.setTimeout(() => {
    searchSuggestions.hidden = true;
  }, 150);
});

indexQuery.addEventListener("input", renderEntries);

document.querySelector("#clear-search").addEventListener("click", () => {
  activeCategory = "All topics";
  search.value = "";
  indexQuery.value = "";
  renderFilters();
  renderEntries();
  indexQuery.focus();
});
window.addEventListener("hashchange", renderRoute);

renderFilters();
renderMainPage();
renderRoute();
