let pokemon = [
  ["Bulbasaur", "grass poison"],
  ["Ivysaur", "grass poison"],
  ["Venusaur", "grass poison"],
  ["Charmander", "fire"],
  ["Charmeleon", "fire"],
  ["Charizard", "fire flying"],
  ["Squirtle", "water"],
  ["Wartortle", "water"],
  ["Blastoise", "water"],
  ["Caterpie", "bug"],
  ["Metapod", "bug"],
  ["Butterfree", "bug flying"],
  ["Weedle", "bug poison"],
  ["Kakuna", "bug poison"],
  ["Beedrill", "bug poison"],
  ["Pidgey", "normal flying"],
  ["Pidgeotto", "normal flying"],
  ["Pidgeot", "normal flying"],
  ["Rattata", "normal"],
  ["Raticate", "normal"],
  ["Spearow", "normal flying"],
  ["Fearow", "normal flying"],
  ["Ekans", "poison"],
  ["Arbok", "poison"],
  ["Pikachu", "electric"],
  ["Raichu", "electric"],
  ["Sandshrew", "ground"],
  ["Sandslash", "ground"],
  ["Nidoran♀", "poison"],
  ["Nidorina", "poison"],
  ["Nidoqueen", "poison ground"],
  ["Nidoran♂", "poison"],
  ["Nidorino", "poison"],
  ["Nidoking", "poison ground"],
  ["Clefairy", "fairy"],
  ["Clefable", "fairy"],
  ["Vulpix", "fire"],
  ["Ninetales", "fire"],
  ["Jigglypuff", "normal fairy"],
  ["Wigglytuff", "normal fairy"],
  ["Zubat", "poison flying"],
  ["Golbat", "poison flying"],
  ["Oddish", "grass poison"],
  ["Gloom", "grass poison"],
  ["Vileplume", "grass poison"],
  ["Paras", "bug grass"],
  ["Parasect", "bug grass"],
  ["Venonat", "bug poison"],
  ["Venomoth", "bug poison"],
  ["Diglett", "ground"],
  ["Dugtrio", "ground"],
  ["Meowth", "normal"],
  ["Persian", "normal"],
  ["Psyduck", "water"],
  ["Golduck", "water"],
  ["Mankey", "fighting"],
  ["Primeape", "fighting"],
  ["Growlithe", "fire"],
  ["Arcanine", "fire"],
  ["Poliwag", "water"],
  ["Poliwhirl", "water"],
  ["Poliwrath", "water fighting"],
  ["Abra", "psychic"],
  ["Kadabra", "psychic"],
  ["Alakazam", "psychic"],
  ["Machop", "fighting"],
  ["Machoke", "fighting"],
  ["Machamp", "fighting"],
  ["Bellsprout", "grass poison"],
  ["Weepinbell", "grass poison"],
  ["Victreebel", "grass poison"],
  ["Tentacool", "water poison"],
  ["Tentacruel", "water poison"],
  ["Geodude", "rock ground"],
  ["Graveler", "rock ground"],
  ["Golem", "rock ground"],
  ["Ponyta", "fire"],
  ["Rapidash", "fire"],
  ["Slowpoke", "water psychic"],
  ["Slowbro", "water psychic"],
  ["Magnemite", "electric steel"],
  ["Magneton", "electric steel"],
  ["Farfetch’d", "normal flying"],
  ["Doduo", "normal flying"],
  ["Dodrio", "normal flying"],
  ["Seel", "water"],
  ["Dewgong", "water ice"],
  ["Grimer", "poison"],
  ["Muk", "poison"],
  ["Shellder", "water"],
  ["Cloyster", "water ice"],
  ["Gastly", "ghost poison"],
  ["Haunter", "ghost poison"],
  ["Gengar", "ghost poison"],
  ["Onix", "rock ground"],
  ["Drowzee", "psychic"],
  ["Hypno", "psychic"],
  ["Krabby", "water"],
  ["Kingler", "water"],
  ["Voltorb", "electric"],
  ["Electrode", "electric"],
  ["Exeggcute", "grass psychic"],
  ["Exeggutor", "grass psychic"],
  ["Cubone", "ground"],
  ["Marowak", "ground"],
  ["Hitmonlee", "fighting"],
  ["Hitmonchan", "fighting"],
  ["Lickitung", "normal"],
  ["Koffing", "poison"],
  ["Weezing", "poison"],
  ["Rhyhorn", "ground rock"],
  ["Rhydon", "ground rock"],
  ["Chansey", "normal"],
  ["Tangela", "grass"],
  ["Kangaskhan", "normal"],
  ["Horsea", "water"],
  ["Seadra", "water"],
  ["Goldeen", "water"],
  ["Seaking", "water"],
  ["Staryu", "water"],
  ["Starmie", "water psychic"],
  ["Mr. Mime", "psychic fairy"],
  ["Scyther", "bug flying"],
  ["Jynx", "ice psychic"],
  ["Electabuzz", "electric"],
  ["Magmar", "fire"],
  ["Pinsir", "bug"],
  ["Tauros", "normal"],
  ["Magikarp", "water"],
  ["Gyarados", "water flying"],
  ["Lapras", "water ice"],
  ["Ditto", "normal"],
  ["Eevee", "normal"],
  ["Vaporeon", "water"],
  ["Jolteon", "electric"],
  ["Flareon", "fire"],
  ["Porygon", "normal"],
  ["Omanyte", "rock water"],
  ["Omastar", "rock water"],
  ["Kabuto", "rock water"],
  ["Kabutops", "rock water"],
  ["Aerodactyl", "rock flying"],
  ["Snorlax", "normal"],
  ["Articuno", "ice flying"],
  ["Zapdos", "electric flying"],
  ["Moltres", "fire flying"],
  ["Dratini", "dragon"],
  ["Dragonair", "dragon"],
  ["Dragonite", "dragon flying"],
  ["Mewtwo", "psychic"],
  ["Mew", "psychic"],
  ["Chikorita", "grass"],
  ["Bayleef", "grass"],
  ["Meganium", "grass"],
  ["Cyndaquil", "fire"],
  ["Quilava", "fire"],
  ["Typhlosion", "fire"],
  ["Totodile", "water"],
  ["Croconaw", "water"],
  ["Feraligatr", "water"],
  ["Sentret", "normal"],
  ["Furret", "normal"],
  ["Hoothoot", "normal flying"],
  ["Noctowl", "normal flying"],
  ["Ledyba", "bug flying"],
  ["Ledian", "bug flying"],
  ["Spinarak", "bug poison"],
  ["Ariados", "bug poison"],
  ["Crobat", "poison flying"],
  ["Chinchou", "water electric"],
  ["Lanturn", "water electric"],
  ["Pichu", "electric"],
  ["Cleffa", "fairy"],
  ["Igglybuff", "normal fairy"],
  ["Togepi", "fairy"],
  ["Togetic", "fairy flying"],
  ["Natu", "psychic flying"],
  ["Xatu", "psychic flying"],
  ["Mareep", "electric"],
  ["Flaaffy", "electric"],
  ["Ampharos", "electric"],
  ["Bellossom", "grass"],
  ["Marill", "water fairy"],
  ["Azumarill", "water fairy"],
  ["Sudowoodo", "rock"],
  ["Politoed", "water"],
  ["Hoppip", "grass flying"],
  ["Skiploom", "grass flying"],
  ["Jumpluff", "grass flying"],
  ["Aipom", "normal"],
  ["Sunkern", "grass"],
  ["Sunflora", "grass"],
  ["Yanma", "bug flying"],
  ["Wooper", "water ground"],
  ["Quagsire", "water ground"],
  ["Espeon", "psychic"],
  ["Umbreon", "dark"],
  ["Murkrow", "dark flying"],
  ["Slowking", "water psychic"],
  ["Misdreavus", "ghost"],
  ["Unown", "psychic"],
  ["Wobbuffet", "psychic"],
  ["Girafarig", "normal psychic"],
  ["Pineco", "bug"],
  ["Forretress", "bug steel"],
  ["Dunsparce", "normal"],
  ["Gligar", "ground flying"],
  ["Steelix", "steel ground"],
  ["Snubbull", "fairy"],
  ["Granbull", "fairy"],
  ["Qwilfish", "water poison"],
  ["Scizor", "bug steel"],
  ["Shuckle", "bug rock"],
  ["Heracross", "bug fighting"],
  ["Sneasel", "dark ice"],
  ["Teddiursa", "normal"],
  ["Ursaring", "normal"],
  ["Slugma", "fire"],
  ["Magcargo", "fire rock"],
  ["Swinub", "ice ground"],
  ["Piloswine", "ice ground"],
  ["Corsola", "water rock"],
  ["Remoraid", "water"],
  ["Octillery", "water"],
  ["Delibird", "ice flying"],
  ["Mantine", "water flying"],
  ["Skarmory", "steel flying"],
  ["Houndour", "dark fire"],
  ["Houndoom", "dark fire"],
  ["Kingdra", "water dragon"],
  ["Phanpy", "ground"],
  ["Donphan", "ground"],
  ["Porygon2", "normal"],
  ["Stantler", "normal"],
  ["Smeargle", "normal"],
  ["Tyrogue", "fighting"],
  ["Hitmontop", "fighting"],
  ["Smoochum", "ice psychic"],
  ["Elekid", "electric"],
  ["Magby", "fire"],
  ["Miltank", "normal"],
  ["Blissey", "normal"],
  ["Raikou", "electric"],
  ["Entei", "fire"],
  ["Suicune", "water"],
  ["Larvitar", "rock ground"],
  ["Pupitar", "rock ground"],
  ["Tyranitar", "rock dark"],
  ["Lugia", "psychic flying"],
  ["Ho-Oh", "fire flying"],
  ["Celebi", "psychic grass"],
].map(([name, types], index) => ({
  id: index + 1,
  name,
  types: types.split(" "),
}));

const STORAGE_KEY = "shinyiv-go-v1";
const THEME_KEY = "shinyiv-theme";
const LEGACY_STORAGE_KEY = "shinydex-go-v1";
const LEGACY_THEME_KEY = "shinydex-theme";
const SPRITE_BASE_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny";
const REGION_RANGES = [
  ["kanto", [1, 151]],
  ["johto", [152, 251]],
  ["hoenn", [252, 386]],
  ["sinnoh", [387, 493]],
  ["unova", [494, 649]],
  ["kalos", [650, 721]],
  ["alola", [722, 809]],
  ["galar", [810, 905]],
  ["paldea", [906, 1025]],
];
const htmlEntities = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;",
};

function getStoredValue(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storeValue(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The app remains usable when storage is unavailable or full.
  }
}

function getStoredValueWithMigration(key, legacyKey) {
  const currentValue = getStoredValue(key);
  if (currentValue !== null) return currentValue;

  const legacyValue = getStoredValue(legacyKey);
  if (legacyValue !== null) storeValue(key, legacyValue);
  return legacyValue;
}

function loadCollection() {
  try {
    const stored = JSON.parse(
      getStoredValueWithMigration(STORAGE_KEY, LEGACY_STORAGE_KEY) || "{}",
    );
    return stored && typeof stored === "object" && !Array.isArray(stored)
      ? stored
      : {};
  } catch {
    return {};
  }
}

let collection = loadCollection();
// Keep collections created before perfect-IV tracking compatible: old "caught" entries are shinies.
Object.values(collection).forEach((record) => {
  if (
    record &&
    typeof record === "object" &&
    record.caught &&
    record.shiny === undefined
  ) {
    record.shiny = true;
  }
});
let activeFilter = "all",
  activeRegion = "all",
  query = "",
  descending = false,
  selectedId = null;
const $ = (selector) => document.querySelector(selector);
const elements = {
  allTotal: $("#allTotal"),
  backupButton: $("#backupButton"),
  caughtDate: $("#caughtDate"),
  caughtNotes: $("#caughtNotes"),
  dialog: $("#pokemonDialog"),
  dialogClose: $("#dialogClose"),
  dialogName: $("#dialogName"),
  dialogNumber: $("#dialogNumber"),
  dialogSprite: $("#dialogSprite"),
  dialogTypes: $("#dialogTypes"),
  emptyState: $("#emptyState"),
  filterHundo: $("#filterHundo"),
  filterShiny: $("#filterShiny"),
  filters: $("#filters"),
  grid: $("#pokemonGrid"),
  hundoCount: $("#hundoCount"),
  hundoPercent: $("#hundoPercent"),
  hundoProgressFill: $("#hundoProgressFill"),
  importInput: $("#importInput"),
  latestMeta: $("#latestMeta"),
  latestName: $("#latestName"),
  latestSprite: $("#latestSprite"),
  progressFill: $("#progressFill"),
  regionFilter: $("#regionFilter"),
  regionHeading: $("#regionHeading"),
  resultCount: $("#resultCount"),
  searchInput: $("#searchInput"),
  shinyCount: $("#shinyCount"),
  shinyPercent: $("#shinyPercent"),
  sortButton: $("#sortButton"),
  sortLabel: $("#sortLabel"),
  themeButton: $("#themeButton"),
  toggleHundo: $("#toggleHundo"),
  toggleShiny: $("#toggleShiny"),
};
const filterButtons = document.querySelectorAll(".filter");
const sprite = (id) => `${SPRITE_BASE_URL}/${id}.png`;
const pad = (id) => String(id).padStart(3, "0");
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => htmlEntities[character]);

function regionForId(id) {
  return (
    REGION_RANGES.find(([, range]) => id >= range[0] && id <= range[1])?.[0] ||
    "other"
  );
}

function displayName(name) {
  return name
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function preparePokemon(items) {
  return items.map((item) => ({
    ...item,
    region: item.region || regionForId(item.id),
    searchText: `${item.id} ${item.name}`.toLowerCase(),
  }));
}

pokemon = preparePokemon(pokemon);
let pokemonById = new Map(pokemon.map((item) => [item.id, item]));

function setPokemon(items) {
  pokemon = preparePokemon(items);
  pokemonById = new Map(pokemon.map((item) => [item.id, item]));
}

function save() {
  storeValue(STORAGE_KEY, JSON.stringify(collection));
}

function render() {
  const view = pokemon.filter((item) => {
    const record = collection[item.id] || {};
    const matchesFilter = activeFilter === "all" || !!record[activeFilter];
    return (
      matchesFilter &&
      (activeRegion === "all" || item.region === activeRegion) &&
      item.searchText.includes(query)
    );
  });
  if (descending) view.reverse();
  elements.grid.innerHTML = view
    .map((item) => {
      const record = collection[item.id] || {},
        isShiny = !!record.shiny,
        isHundo = !!record.hundo,
        name = escapeHtml(item.name),
        primaryType = escapeHtml(item.types[0]);
      return `<article class="pokemon-card ${isShiny ? "caught" : ""} ${isHundo ? "hundo" : ""} ${isShiny && isHundo ? "complete" : ""}" aria-label="${name}${isShiny ? ", shiny caught" : ""}${isHundo ? ", perfect 100 IV caught" : ""}${isShiny && isHundo ? ", fully completed" : ""}"><button class="card-main" data-id="${item.id}" aria-label="Open ${name}"><span class="number">#${pad(item.id)}</span><span class="status-badges"><span class="caught-mark">✦</span><span class="hundo-mark">100</span></span><span class="complete-mark">★ Complete</span><img loading="lazy" width="104" height="104" src="${sprite(item.id)}" alt="" /><span class="name">${name}</span><span class="type">${primaryType}</span></button><span class="quick-actions"><button data-quick="shiny" data-id="${item.id}" aria-label="${isShiny ? "Remove" : "Add"} shiny ${name}">✦</button><button data-quick="hundo" data-id="${item.id}" aria-label="${isHundo ? "Remove" : "Add"} 100 IV ${name}">100</button></span></article>`;
    })
    .join("");
  elements.emptyState.hidden = view.length > 0;
  elements.resultCount.textContent = `${view.length} Pokémon`;
  elements.regionHeading.textContent =
    activeRegion === "all"
      ? "ALL AVAILABLE REGIONS"
      : `${activeRegion.toUpperCase()} REGION`;
  updateSummary();
}

function updateSummary() {
  let shiny = 0;
  let hundo = 0;
  let latest = null;

  Object.entries(collection).forEach(([id, record]) => {
    if (!record || typeof record !== "object") return;
    if (record.shiny) shiny += 1;
    if (record.hundo) hundo += 1;
    if (
      (record.shiny || record.hundo) &&
      (!latest || (record.updated || 0) > (latest.record.updated || 0))
    ) {
      latest = { id: Number(id), record };
    }
  });

  const percent = Math.round((shiny / pokemon.length) * 100);
  const hundoPercent = Math.round((hundo / pokemon.length) * 100);
  elements.shinyCount.textContent = shiny;
  elements.hundoCount.textContent = hundo;
  elements.shinyPercent.textContent = `${percent}%`;
  elements.hundoPercent.textContent = `${hundoPercent}%`;
  elements.filterShiny.textContent = shiny;
  elements.filterHundo.textContent = hundo;
  elements.allTotal.textContent = pokemon.length;
  elements.progressFill.style.width = `${percent}%`;
  elements.hundoProgressFill.style.width = `${hundoPercent}%`;

  const latestPokemon = latest && pokemonById.get(latest.id);
  if (latestPokemon) {
    const label = latest.record.shiny ? "Shiny" : "100 IV";
    elements.latestSprite.src = sprite(latestPokemon.id);
    elements.latestSprite.alt = `${label} ${latestPokemon.name}`;
    elements.latestName.textContent = `${label} ${latestPokemon.name}`;
    elements.latestMeta.textContent = latest.record.date
      ? `caught ${new Date(`${latest.record.date}T12:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`
      : "newest in your collection";
  } else {
    elements.latestSprite.src = sprite(25);
    elements.latestSprite.alt = "Shiny Pikachu";
    elements.latestName.textContent = "Your next shiny";
    elements.latestMeta.textContent = "is waiting out there";
  }
}

function openPokemon(id) {
  const selectedPokemon = pokemonById.get(id);
  if (!selectedPokemon) return;

  selectedId = id;
  const record = collection[id] || {};
  elements.dialogNumber.textContent = `#${pad(id)}`;
  elements.dialogName.textContent = selectedPokemon.name;
  elements.dialogSprite.src = sprite(id);
  elements.dialogSprite.alt = `Shiny ${selectedPokemon.name}`;
  elements.dialogTypes.innerHTML = selectedPokemon.types
    .map((type) => `<span class="type-pill">${escapeHtml(type)}</span>`)
    .join("");
  elements.caughtDate.value = record.date || "";
  elements.caughtNotes.value = record.notes || "";
  updateDialogButtons();
  elements.dialog.showModal();
}

function updateDialogButtons() {
  const record = collection[selectedId] || {};
  elements.toggleShiny.textContent = record.shiny
    ? "✓ Shiny caught — remove"
    : "✦ Mark shiny caught";
  elements.toggleHundo.textContent = record.hundo
    ? "✓ Perfect 100 IV — remove"
    : "100 Mark perfect IV";
  elements.toggleShiny.classList.toggle("is-caught", !!record.shiny);
  elements.toggleHundo.classList.toggle("is-caught", !!record.hundo);
}

elements.grid.addEventListener("click", (event) => {
  const quick = event.target.closest("[data-quick]");
  if (quick) {
    quickToggle(Number(quick.dataset.id), quick.dataset.quick);
    return;
  }
  const card = event.target.closest(".card-main[data-id]");
  if (card) openPokemon(Number(card.dataset.id));
});
elements.dialogClose.onclick = () => elements.dialog.close();
elements.dialog.addEventListener("click", (event) => {
  if (event.target === elements.dialog) elements.dialog.close();
});

function toggle(kind) {
  const record = collection[selectedId] || {};
  record[kind] = !record[kind];
  record.date = elements.caughtDate.value;
  record.notes = elements.caughtNotes.value;
  record.updated = Date.now();
  collection[selectedId] = record;
  save();
  updateDialogButtons();
  render();
}

function quickToggle(id, kind) {
  const record = collection[id] || {};
  record[kind] = !record[kind];
  record.updated = Date.now();
  collection[id] = record;
  save();
  render();
}

elements.toggleShiny.onclick = () => toggle("shiny");
elements.toggleHundo.onclick = () => toggle("hundo");
elements.caughtDate.onchange = elements.caughtNotes.oninput = () => {
  const record = collection[selectedId];
  if (record?.shiny || record?.hundo) {
    record.date = elements.caughtDate.value;
    record.notes = elements.caughtNotes.value;
    record.updated = Date.now();
    save();
    updateSummary();
  }
};
elements.searchInput.oninput = (event) => {
  query = event.target.value.trim().toLowerCase();
  render();
};
elements.filters.onclick = (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  filterButtons.forEach((item) => {
    const isActive = item === button;
    item.classList.toggle("active", isActive);
    item.setAttribute("aria-pressed", isActive);
  });
  render();
};
elements.regionFilter.onchange = (event) => {
  activeRegion = event.target.value;
  render();
};
elements.sortButton.onclick = () => {
  descending = !descending;
  elements.sortLabel.textContent = descending ? "# Number (high)" : "# Number";
  render();
};

elements.themeButton.onclick = () => {
  document.body.classList.toggle("night");
  const isNight = document.body.classList.contains("night");
  elements.themeButton.setAttribute("aria-pressed", isNight);
  storeValue(THEME_KEY, isNight ? "night" : "light");
};
if (getStoredValueWithMigration(THEME_KEY, LEGACY_THEME_KEY) === "night") {
  document.body.classList.add("night");
  elements.themeButton.setAttribute("aria-pressed", "true");
}

elements.backupButton.onclick = () => {
  const blob = new Blob(
    [
      JSON.stringify(
        { version: 1, exported: new Date().toISOString(), collection },
        null,
        2,
      ),
    ],
    { type: "application/json" },
  );
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "shinyiv-go-backup.json";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 0);
};

elements.importInput.onchange = async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  event.target.value = "";
  try {
    const imported = JSON.parse(await file.text());
    if (
      !imported.collection ||
      typeof imported.collection !== "object" ||
      Array.isArray(imported.collection)
    ) {
      throw new Error("Invalid collection");
    }
    collection = imported.collection;
    save();
    render();
    alert("Your collection has been imported.");
  } catch {
    alert("That backup file could not be read.");
  }
};

async function loadFullDex() {
  const knownTypes = new Map(pokemon.map((item) => [item.id, item.types]));
  try {
    const response = await fetch(
      "https://pokeapi.co/api/v2/pokemon?limit=1025",
    );
    if (!response.ok) throw new Error("Pokédex unavailable");
    const data = await response.json();
    setPokemon(
      data.results.map((entry, index) => {
        const id = index + 1;
        return {
          id,
          name: displayName(entry.name),
          types: knownTypes.get(id) || [regionForId(id)],
          region: regionForId(id),
        };
      }),
    );
    render();
  } catch {
    elements.resultCount.textContent =
      "251 Pokémon · reconnect to load full dex";
  }
}

render();
loadFullDex();
