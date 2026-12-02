const icons = {
  heart: '<svg viewBox="0 0 24 24"><path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8Z"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24"><path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18l-6-4-6 4V4Z"/></svg>',
  comment: '<svg viewBox="0 0 24 24"><path d="M21 11.5a9 9 0 0 1-9 9 9.6 9.6 0 0 1-3.9-.8L3 21l1.3-4.7a9 9 0 1 1 16.7-4.8Z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',
};

const recipes = [
  {
    id: 'flija', name: 'Flija', subtitle: 'Layers of patience, made to share', image: './assets/flija.jpg',
    creator: 'Era Kelmendi', handle: '@era.cooks', avatar: 'EK', avatarClass: 'avatar-era', country: 'Kosovo', region: 'Balkan', category: 'Traditional', time: '1 hr 10 min', difficulty: 'A slow ritual', likes: 842, comments: 39,
    tags: ['Traditional', 'Vegetarian', 'Weekend'], description: 'A many-layered hearth-baked dish, brushed with butter and cream between every delicate round.',
    ingredients: ['1 kg flour', '700 ml lukewarm water', '200 g butter', '300 ml yogurt or milk cream', 'Salt to taste'],
    steps: ['Whisk the flour, salt and lukewarm water into a smooth batter, thinner than pancake batter.', 'Grease a warm round tray and pour the first ribbons of batter from the center outward.', 'Bake at 200°C, traditionally under a hot saç, until the ribbons are lightly set.', 'Brush the baked ribbons with butter and cream, then fill the open spaces with more batter.', 'Repeat the baking and brushing until all the batter is used. Finish with butter and bake five more minutes.', 'Rest briefly, cut into wedges and serve warm with yogurt or cheese.']
  },
  {
    id: 'japrak', name: 'Japrak', subtitle: 'Spring herbs wrapped in vine leaves', image: './assets/japrak.jpg',
    creator: 'Mira Dervishi', handle: '@mirasofra', avatar: 'MD', avatarClass: 'avatar-mira', country: 'Albania', region: 'Mediterranean', category: 'Healthy', time: '55 min', difficulty: 'Easy', likes: 621, comments: 28,
    tags: ['Plant-based', 'Spring', 'Family'], description: 'Tender grape leaves wrapped around rice, spring onions and a gardenful of fragrant herbs.',
    ingredients: ['40–50 grape leaves', '200 g rice', '350 g spring onions', '4 tbsp olive oil', '100 g spinach or leafy greens', 'Parsley, dill and mint', 'Salt and black pepper'],
    steps: ['Wash the grape leaves, blanch them for a few minutes and drain.', 'Finely chop the spring onions and sauté in olive oil for three to four minutes.', 'Add the rice, leafy greens and herbs. Season and mix well.', 'Lay each leaf rough-side up and place half a spoonful of filling near the stem.', 'Fold in the sides, roll firmly and arrange seam-side down in a snug pot.', 'Add a little water, cover and simmer gently until the rice is tender.']
  },
  {
    id: 'pastic', name: 'Pastiç', subtitle: 'The comfort of a golden pasta bake', image: './assets/pastic.jpg',
    creator: 'Luan Hoxha', handle: '@luanathome', avatar: 'LH', avatarClass: 'avatar-luan', country: 'Albania', region: 'Balkan', category: 'Comfort', time: '45 min', difficulty: 'Easy', likes: 504, comments: 22,
    tags: ['Comfort', 'Cheese', 'Weeknight'], description: 'Spaghetti baked in a silky egg, milk and white-cheese custard until deeply golden.',
    ingredients: ['400 g spaghetti', '1 litre milk', '3 eggs', '200 g white cheese', '50 g grated kashkaval', '100 g butter', 'Black pepper and nutmeg', 'Salt'],
    steps: ['Boil the spaghetti in salted water for half the package cooking time.', 'Whisk the eggs with a splash of milk, then add crumbled cheese, remaining milk and seasoning.', 'Place the pasta in a buttered baking dish and pour over the custard.', 'Level the surface, top with grated cheese and small pieces of butter.', 'Bake at 200°C for 25–30 minutes until golden. Rest briefly before slicing.']
  },
  {
    id: 'tave-kosi', name: 'Tavë Kosi', subtitle: 'Albania’s beloved yogurt casserole', image: './assets/tave-kosi.jpg',
    creator: 'Era Kelmendi', handle: '@era.cooks', avatar: 'EK', avatarClass: 'avatar-era', country: 'Albania', region: 'Balkan', category: 'Traditional', time: '1 hr 20 min', difficulty: 'Medium', likes: 1280, comments: 67,
    tags: ['Traditional', 'Lamb', 'Celebration'], description: 'Tender lamb and rice beneath a tangy, cloudlike yogurt crust—the table centerpiece of Elbasan.',
    ingredients: ['700 g lamb', '50 g butter', '3 eggs', '1.2 litres plain yogurt', '2–3 tbsp flour', '1–2 tbsp rice', 'Salt and black pepper'],
    steps: ['Roast the lamb with butter until it develops a rich reddish-brown color.', 'Cook butter and flour until golden, then whisk in the strained meat juices to make a smooth sauce.', 'Beat the eggs with yogurt, salt and pepper, then mix in the cooled sauce.', 'Scatter rice around the lamb and pour over the yogurt mixture.', 'Bake at 220°C for 20–30 minutes until the top is deeply golden. Serve warm.']
  },
  {
    id: 'tave-krapi', name: 'Tavë Krapi', subtitle: 'Lake Shkodra in a baking pan', image: './assets/tave-krapi.jpg',
    creator: 'Luan Hoxha', handle: '@luanathome', avatar: 'LH', avatarClass: 'avatar-luan', country: 'Albania', region: 'Shkodër', category: 'Seafood', time: '1 hr 30 min', difficulty: 'Medium', likes: 376, comments: 19,
    tags: ['Seafood', 'Shkodër', 'Slow food'], description: 'Carp baked in a dense sweet-sour sauce of onions, tomato, red-wine vinegar and fruit leather.',
    ingredients: ['1 fresh carp', '1 kg ripe tomatoes', '1.5 kg onions', 'Garlic', 'Red grape vinegar', 'A piece of pistil', '6–7 bay leaves', 'Parsley, salt and pepper'],
    steps: ['Clean the carp and cut it into thick steaks. Pat dry and pan-fry until golden on both sides.', 'In the same oil, slowly brown the sliced onions, then add garlic and tomatoes.', 'Add vinegar, thinly sliced pistil, bay leaves, seasoning and a little sugar. Simmer until thick.', 'Arrange the carp in a baking dish and cover with the sauce and a splash of water.', 'Bake at 150°C for 30–40 minutes until reduced and golden. Finish with parsley.']
  }
];

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

const recipesByUser = read('fg-recipes', []);
const catalog = [...recipes, ...traditionalRecipes, ...internationalRecipes, ...worldRecipes, ...chefCookbook.recipes, ...christmasRecipes, ...recipesByUser];
const people = [foodGlobeOwner, ...communityMembers];
const feedAuthors = communityMembers.filter(person => !person.private && person.countries?.length);
const recipeImage = recipe => recipePhotos[recipe.id]?.image ?? recipe.image;
const homeRecipes = [
  ...recipes.flatMap((recipe, index) => [recipe, internationalRecipes[index]]),
  ...internationalRecipes.slice(recipes.length),
  ...worldRecipes,
  ...traditionalRecipes
];
const favoriteRanks = [0, 1, 2, 3];
const state = {
  view: 'home',
  tab: 'ingredients',
  query: '',
  pantry: '',
  country: '',
  category: '',
  peopleQuery: '',
  memberId: '',
  cooked: read('fg-cooked', []),
  liked: read('fg-liked', []),
  comments: read('fg-comments', {}),
  commentLikes: read('fg-comment-likes', {}),
  saved: read('fg-saved', ['flija', 'tave-kosi']),
  favorites: read('fg-favorites', ['tave-kosi', 'flija', 'japrak', 'tave-krapi']).slice(0, favoriteRanks.length),
  favoriteRestaurants: read('fg-favorite-restaurants', []),
  books: read('fg-books', [
    { name: 'Albanian roots', description: 'Recipes that taste like home.' },
    { name: 'Cook this weekend', description: 'Slow dishes worth making time for.' }
  ]).map((book, index) => ({
    ...book, id: book.id ?? 'book-' + index, items: book.items ?? (index === 0 ? read('fg-saved', ['flija', 'tave-kosi']) : [])
  })),
  restaurants: read('fg-restaurants', []),
  restaurantTab: 'find',
  restaurantSearch: { city: '', term: '', phase: 'idle', choices: [], results: [] },
  lists: read('fg-restaurant-lists', [])
};

const app = document.querySelector('#app');
const root = document.querySelector('#modal-root');
const status = document.querySelector('#toast');
const recipeById = id => catalog.find(recipe => recipe.id === id);
const personById = id => people.find(person => person.id === id);
const restaurantById = id => state.restaurants.find(place => place.id === id);
const newId = () => crypto.randomUUID();
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const searchText = value => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const ingredientKey = value => searchText(value).replace(/\b([a-z]+)ies\b/g, '$1y').replace(/\b([a-z]+)oes\b/g, '$1o').replace(/\b([a-z]{3,})s\b/g, '$1');
const itemsOf = (ids, lookup) => ids.map(lookup).filter(Boolean);

function save(key, data) {
  localStorage.setItem('fg-' + key, JSON.stringify(data));
}

let toastTimer;
function notify(message) {
  clearTimeout(toastTimer);
  status.textContent = message;
  status.classList.add('show');
  toastTimer = setTimeout(() => status.classList.remove('show'), 2400);
}

function action(label, name, id = '', style = 'secondary-button') {
  return `<button type="button" class="${style}" data-action="${name}" data-id="${escape(id)}">${label}</button>`;
}

function recipeRows(items) {
  return `<ul class="rows">${items.map(recipe => {
    const image = recipeImage(recipe);
    return `
      <li class="row">
        <button type="button" class="row-main" data-action="open-recipe" data-id="${escape(recipe.id)}">
          ${image ? `<img src="${escape(image)}" alt="" loading="lazy">` : ''}
          <span><strong>${escape(recipe.name)}</strong><small>${[recipe.description, recipe.time].filter(Boolean).map(escape).join(' · ')}</small></span>
        </button>
        <button type="button" class="icon-button ${state.saved.includes(recipe.id) ? 'selected' : ''}" data-action="save-recipe" data-id="${escape(recipe.id)}" aria-label="Save ${escape(recipe.name)}" aria-pressed="${state.saved.includes(recipe.id)}">${icons.bookmark}</button>
      </li>`;
  }).join('')}</ul>`;
}

function heading(title, button = '', sub = '') {
  return `<header class="page-heading"><div><h1>${escape(title)}</h1>${sub ? `<p>${escape(sub)}</p>` : ''}</div>${button}</header>`;
}

function commentsFor(id) {
  const samples = (sampleRecipeComments[id] ?? []).map(([authorId, text], index) => ({
    id: 'sample-' + index, authorId, text
  }));
  const personal = (state.comments[id] ?? []).map((comment, index) => typeof comment === 'string'
    ? { id: 'local-' + index, authorId: foodGlobeOwner.id, text: comment }
    : comment);
  return [...samples, ...personal];
}

function recipeTagList(recipe) {
  return `<ul class="recipe-tags" aria-label="Recipe hashtags">${recipeHashtags(recipe).map(tag =>
    `<li>${action('#' + escape(tag), 'browse-tag', tag, 'recipe-tag')}</li>`).join('')}</ul>`;
}

function stableNumber(value) {
  let number = 0;
  for (const char of value) number = Math.imul(number, 31) + char.codePointAt(0);
  return number >>> 0;
}

function recipeAuthor(recipe) {
  if (recipesByUser.includes(recipe)) return foodGlobeOwner;
  const namedAuthor = feedAuthors.find(person => person.handle === recipe.handle);
  if (namedAuthor) return namedAuthor;
  if (recipe.handle === '@chef.renis') return personById(chefCookbook.authorId);
  const localAuthors = feedAuthors.filter(person => person.countries.includes(recipe.country));
  const candidates = localAuthors.length ? localAuthors : feedAuthors;
  return candidates[stableNumber(recipe.id) % candidates.length];
}

function likeCount(recipe) {
  const author = recipeAuthor(recipe);
  const sample = stableNumber(recipe.id);
  const base = recipe.likes ?? (author === foodGlobeOwner ? 0 :
    author.influencer ? 300 + sample % 4200 : 35 + sample % 650);
  return base + Number(state.liked.includes(recipe.id));
}

function memberAvatar(person) {
  return `<span class="avatar member-avatar tone-${escape(person.tone)}" aria-hidden="true">${escape(person.avatar)}</span>`;
}

function postControl(recipe, name, label, icon, count, pressed) {
  return `<button type="button" class="icon-button post-control ${pressed ? 'selected' : ''}" data-action="${name}"
    data-id="${escape(recipe.id)}" aria-label="${escape(label + ' ' + recipe.name)}"${pressed === undefined ? '' : ` aria-pressed="${pressed}"`}>
    ${icon}${count === undefined ? '' : `<span class="post-count">${count}</span>`}</button>`;
}

function recipePost(recipe) {
  const id = escape(recipe.id);
  const name = escape(recipe.name);
  const image = recipeImage(recipe);
  const author = recipeAuthor(recipe);
  return `<article class="recipe-post" aria-labelledby="post-${id}">
    <button type="button" class="post-author post-author-link" data-action="open-member" data-id="${escape(author.id)}">
      ${memberAvatar(author)}
      <span class="author-text"><strong>${escape(author.handle)}</strong>${recipe.country ? `<span>${escape(recipe.country)}</span>` : ''}</span>
    </button>
    ${image ? `<button type="button" class="post-photo" data-action="open-recipe" data-id="${id}" aria-label="View recipe for ${name}">
      <img src="${escape(image)}" alt="" loading="lazy">
    </button>` : ''}
    <div class="post-actions">
      ${postControl(recipe, 'like-recipe', 'Like', icons.heart, likeCount(recipe), state.liked.includes(recipe.id))}
      ${postControl(recipe, 'open-comments', 'Comments for', icons.comment, commentsFor(recipe.id).length)}
      ${postControl(recipe, 'share-recipe', 'Share', icons.share)}
      ${postControl(recipe, 'save-recipe', 'Bookmark', icons.bookmark, undefined, state.saved.includes(recipe.id))}
    </div>
    <h2 id="post-${id}">${action(name, 'open-recipe', recipe.id, 'post-title')}</h2>
    ${recipeTagList(recipe)}
  </article>`;
}

function restaurantSponsor(post) {
  const id = escape(post.id);
  const name = escape(post.name);
  const url = escape(post.url);
  return `<article class="recipe-post sponsor-post" aria-labelledby="sponsor-${id}">
    <a class="sponsor-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-labelledby="sponsor-${id}" aria-describedby="disclosure-${id}">
      <div class="post-author">
        <span class="avatar" aria-hidden="true">${escape(post.initials)}</span>
        <div><strong>${name}</strong><span>${escape(post.detail)} · Demo placement</span></div>
      </div>
      <div class="post-photo sponsor-photo sponsor-${escape(post.style)}">
        <img src="${escape(post.image)}" alt="${escape(post.alt)}" loading="lazy">
      </div>
      <h2 id="sponsor-${id}">${name}</h2>
      <span class="sponsor-disclosure" id="disclosure-${id}">This is a sponsored result</span>
    </a>
  </article>`;
}

function cookbookSponsor() {
  const title = escape(chefCookbook.title);
  return `<aside class="cookbook-sponsor" aria-label="Sponsored cookbook">
    <img class="cookbook-cover" src="${escape(chefCookbook.cover)}" alt="${title} cover" loading="lazy">
    <div class="cookbook-sponsor-info">
      <p class="sponsor-label">Sponsored cookbook · Demo</p>
      <h2>${title}</h2>
      <p class="cookbook-price">${escape(chefCookbook.price)}</p>
      ${action('Try 2 recipes for free', 'cookbook-preview', '', 'primary-button')}
    </div>
  </aside>`;
}

function home() {
  const posts = homeRecipes.map(recipePost);
  const pauses = [4, 10, 17];
  const feed = [...recipesByUser].reverse().map(recipePost);
  let start = 0;
  for (const [index, end] of pauses.entries()) {
    feed.push(...posts.slice(start, end), restaurantSponsor(sponsoredRestaurants[index]));
    start = end;
  }
  feed.push(...posts.slice(start, 23), cookbookSponsor(), ...posts.slice(23));
  const theme = seasonalTheme();
  return `<div class="home-feed">
    ${heading('Community highlights')}
    <div class="feed-actions">
      ${action('Random recipe', 'random-recipe')}
      ${action('Find people', 'find-people', '', 'text-button')}
      ${action('Explore all', 'browse', '', 'text-button')}
    </div>
    <button type="button" class="featured-theme ${theme.festive ? 'featured-christmas' : ''}" data-action="themed">
      <span class="featured-theme-copy"><span class="featured-theme-label">Themed</span>
        <strong>${escape(theme.title)}</strong>
        <span>${theme.recipes.length} recipes</span>
      </span>
      ${theme.festive ? `<img src="${escape(recipeImage(christmasRecipes[0]))}" alt="">` : ''}
    </button>
    ${feed.join('')}
  </div>`;
}

function seasonalTheme(today = new Date()) {
  const month = today.getMonth();
  if (month >= 5 && month <= 7) {
    return { title: 'Summer Food', recipes: itemsOf(['gr-tzatziki', 'mx-esquites', 'tave-krapi'], recipeById) };
  }
  if (month === 2 || month === 3) {
    return { title: 'Easter Food', recipes: itemsOf(['renis-lemon-chicken', 'gr-spanakopita', 'renis-honey-byrek'], recipeById) };
  }
  if (month === 11) {
    return { title: 'Christmas Food', recipes: [...christmasRecipes, recipeById('gb-sticky-toffee-pudding')], festive: true };
  }
  if (month >= 8) {
    return { title: 'Autumn Food', recipes: itemsOf(['gb-apple-crumble', 'it-ribollita', 'ru-mushroom-stroganoff'], recipeById) };
  }
  if (month === 4) {
    return { title: 'Spring Food', recipes: itemsOf(['japrak', 'lb-tabbouleh', 'gr-spanakopita'], recipeById) };
  }
  return { title: 'Winter Food', recipes: itemsOf(['tave-kosi', 'tr-mercimek-corbasi', 'gb-sticky-toffee-pudding'], recipeById) };
}

function themed() {
  const theme = seasonalTheme();
  return `<div class="home-feed">
    <header class="theme-header ${theme.festive ? 'christmas-header' : ''}">
      ${theme.festive ? `<div class="christmas-lights" aria-hidden="true">${'<i></i>'.repeat(12)}</div>` : ''}
      ${heading(theme.title, action('Back to Home', 'theme-home', '', 'text-button'), 'Seasonal recipes from the FoodGlobe community')}
    </header>
    <div class="themed-recipes">${theme.recipes.map(recipePost).join('')}</div>
  </div>`;
}

const countryKey = country => searchText(country).trim();
const categoryKey = category => countryKey(category) === 'desserts' ? 'dessert' : countryKey(category);

function exploreMatches() {
  const query = searchText(state.query.trim());
  const hashtag = /^#[\p{L}\p{N}_-]+$/u.test(query) ? normalizeRecipeTag(query) : null;
  const pantry = [...new Set(state.pantry.split(',').map(value => ingredientKey(value.trim())).filter(Boolean))];
  const matches = catalog.filter(recipe => {
    if (state.country && countryKey(recipe.country) !== state.country) return false;
    if (state.category && categoryKey(recipe.category) !== state.category) return false;
    if (!query) return true;
    const tags = recipeHashtags(recipe);
    if (hashtag !== null) return tags.includes(hashtag);
    return searchText([
      recipe.name, recipe.country, recipe.category, recipe.region, recipe.description, recipe.terms,
      ...(Array.isArray(recipe.tags) ? recipe.tags : []), ...tags, ...recipe.ingredients
    ].join(' ')).includes(query);
  }).map(recipe => {
    const ingredients = ingredientKey([recipe.terms, ...recipe.ingredients].join(' '));
    return { recipe, score: pantry.filter(item => (' ' + ingredients.replace(/[^\p{L}\p{N}]+/gu, ' ') + ' ').includes(' ' + item + ' ')).length };
  });
  matches.sort((a, b) => b.score - a.score);
  return { matches, pantry };
}

function exploreResults() {
  const { matches, pantry } = exploreMatches();
  const matching = matches.filter(item => item.score > 0).length;
  return `<p class="result-count" role="status">${matches.length} ${matches.length === 1 ? 'recipe' : 'recipes'}${pantry.length ? ` · ${matching} with a pantry match` : ''}</p>
    ${matches.length ? recipeRows(matches.map(item => item.recipe)) : '<p class="empty">No recipes match your search.</p>'}`;
}

function explore() {
  const countries = new Map();
  const categories = new Map();
  for (const recipe of catalog) {
    const country = countryKey(recipe.country);
    const category = categoryKey(recipe.category);
    if (country && !countries.has(country)) countries.set(country, recipe.country.trim());
    if (category && !categories.has(category)) categories.set(category, category === 'dessert' ? 'Dessert' : recipe.category.trim());
  }
  const options = (items, selected) => [...items].sort((a, b) => a[1].localeCompare(b[1])).map(([key, name]) =>
    `<option value="${escape(key)}"${selected === key ? ' selected' : ''}>${escape(name)}</option>`).join('');
  return heading('Explore recipes', action('Find people', 'find-people', '', 'text-button')) + `
    <div class="filters">
      <label>Search recipes<input id="recipe-search" type="search" value="${escape(state.query)}" placeholder="Dish, ingredient or #hashtag"></label>
      <label>Cook with what you have<input id="pantry-search" type="search" value="${escape(state.pantry)}" placeholder="e.g. tomatoes, garlic" aria-describedby="pantry-help"><small id="pantry-help">Separate ingredients with commas. Recipes with more matches appear first.</small></label>
      <label>Country<select id="recipe-country"><option value="">All countries</option>${options(countries, state.country)}</select></label>
      <label>Category<select id="recipe-category"><option value="">All categories</option>${options(categories, state.category)}</select></label>
      <div class="filter-actions">${action('Random recipe', 'random-recipe')}</div>
    </div>
    <div id="recipe-results">${exploreResults()}</div>`;
}

function collectionRows(collections, type) {
  return `<ul class="rows">${collections.map(collection => `
    <li class="row"><button class="row-main" type="button" data-action="open-${type}" data-id="${escape(collection.id)}"><span>
      <strong>${escape(collection.name)}</strong><small>${collection.items.length} ${type === 'list' ? 'places' : 'recipes'}${collection.description ? ' · ' + escape(collection.description) : ''}</small>
    </span></button></li>`).join('')}</ul>`;
}

function cookbooks() {
  return heading('Cookbooks', action('New cookbook', 'create-book', '', 'primary-button')) +
    cookbookSponsor() +
    (state.books.length ? collectionRows(state.books, 'book') : '<p class="empty">Create a cookbook to group recipes.</p>') +
    '<div class="section-head"><h2>Saved recipes</h2></div>' +
    (state.saved.length ? recipeRows(itemsOf(state.saved, recipeById)) : '<p class="empty">Use the bookmark beside a recipe to save it here.</p>');
}

function favoriteFood(ids, editable = false) {
  return '<div class="section-head"><h2>Favourite food</h2></div><ol class="favorite-grid">' +
    favoriteRanks.map(rank => {
      const recipe = recipeById(ids[rank]);
      const image = recipe && recipeImage(recipe);
      const picture = image ? `<img src="${escape(image)}" alt="" loading="lazy">` : `<span aria-hidden="true">${recipe ? icons.heart : '+'}</span>`;
      const label = editable ? `Rank ${rank + 1}, ${recipe ? 'change ' + recipe.name : 'add a recipe'}` : `Rank ${rank + 1}, open ${recipe?.name}`;
      return `<li><button type="button" class="favorite-tile" aria-label="${escape(label)}"
        data-action="${editable ? 'edit-favorite' : 'open-recipe'}" data-id="${escape(editable ? rank : recipe?.id)}">
        <span class="favorite-picture"><small>${rank + 1}</small>${picture}</span>
        <span class="favorite-name">${escape(recipe?.name ?? 'Add recipe')}</span>
      </button></li>`;
    }).join('') + '</ol>';
}

const startingFoodScores = {
  arber: 18190, renis: 10356, era: 14934, mira: 11394, luan: 8561,
  giulia: 8762, daniela: 10307, haru: 9598, anika: 2751, ines: 10334,
  leo: 4121, nina: 11008, linh: 2274, sami: 7007, yuna: 16960,
  rafi: 4455, besa: 12522, tomas: 867, hana: 5807, dion: 4374
};
const foodScoreFormat = new Intl.NumberFormat('en');

function foodScore(person) {
  const startingScore = startingFoodScores[person.id] ?? 0;
  if (person !== foodGlobeOwner) return startingScore;
  return startingScore +
    state.cooked.length * 200 +
    state.restaurants.filter(hasRating).length * 150 +
    recipesByUser.length * 100 +
    state.liked.length * 5 +
    state.saved.length * 10 +
    Object.values(state.comments).reduce((total, comments) => total + comments.length, 0) * 10;
}

function profileHeading(person) {
  const owner = person === foodGlobeOwner;
  const score = foodScore(person);
  const rank = score <= 5000 ? 'Beginner' : score < 10000 ? 'Intermediate' : 'Advanced';
  return `<header class="profile-heading score-${rank.toLowerCase()}">
    ${owner ? '' : memberAvatar(person)}
    <div class="profile-identity">
      <div class="profile-name"><h1>${escape(person.name)}</h1>
        <span class="food-score">${foodScoreFormat.format(score)} F <small>FoodScore</small></span>
      </div>
      <p class="profile-handle">${escape(person.handle)} <strong>${rank}</strong>${person.influencer ? ' · Demo influencer' : ''}</p>
    </div>
    ${owner ? action('Find people', 'find-people', '', 'text-button') : ''}
  </header>`;
}

function profile() {
  const places = state.favoriteRestaurants.map(place => restaurantById(place.id) ?? place);
  return profileHeading(foodGlobeOwner) +
    favoriteFood(state.favorites, true) +
    '<div class="section-head"><h2>Favourite restaurants</h2></div>' +
    (places.length ? restaurantRows(places) : '<p class="empty">Open a restaurant and select Add to favourites to show it here.</p>') +
    `<div class="section-head"><h2>Cookbooks</h2>${action('New cookbook', 'create-book', '', 'text-button')}</div>` +
    (state.books.length ? collectionRows(state.books, 'book') : '<p class="empty">Create a cookbook to group recipes.</p>') +
    `<div class="section-head"><h2>My recipes</h2>${action('New recipe', 'open-create', '', 'text-button')}</div>` +
    (recipesByUser.length ? recipeRows(recipesByUser) : '<p class="empty">Your own recipes will appear here.</p>') +
    `<div class="profile-tour">${action('Take the tour', 'start-tour')}</div>`;
}

const followerFormat = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });

function peopleResults() {
  const query = searchText(state.peopleQuery.trim()).replace(/^@/, '');
  const matches = people.filter(person => searchText(person.name + ' ' + person.handle.slice(1)).includes(query));
  return `<p class="result-count" role="status">${matches.length} ${matches.length === 1 ? 'account' : 'accounts'}</p>` +
    (matches.length ? `<ul class="rows people-rows">${matches.map(person => `
      <li class="row">
        <button type="button" class="row-main member-row" data-action="open-member" data-id="${escape(person.id)}">
          ${memberAvatar(person)}
          <span><strong>${escape(person.name)}</strong><small>${escape(person.handle)}</small></span>
          <span class="member-row-label">${person === foodGlobeOwner ? 'You' : person.private ? 'Private' : person.influencer ? 'Influencer' : ''}</span>
        </button>
      </li>`).join('')}</ul>` : '<p class="empty">No accounts found.</p>');
}

function community() {
  return heading('Find people') + `
    <div class="people-search">
      <label>Name or username<input type="search" id="people-search" value="${escape(state.peopleQuery)}" placeholder="e.g. @chef.renis"></label>
      <p>Demo profiles, follower counts and likes are simulated.</p>
    </div>
    <div id="people-results">${peopleResults()}</div>`;
}

function demoFavorites(person) {
  const index = communityMembers.indexOf(person);
  const picturedRecipes = catalog.filter(recipe => !recipesByUser.includes(recipe) && recipeImage(recipe));
  const ownCuisine = picturedRecipes.filter(recipe => person.countries?.includes(recipe.country));
  const pool = ownCuisine.length >= favoriteRanks.length ? ownCuisine : picturedRecipes;
  return favoriteRanks.map(rank => pool[(index * 7 + rank) % pool.length].id);
}

function demoRestaurants(person) {
  const index = communityMembers.indexOf(person);
  const places = [sponsoredRestaurants[index % sponsoredRestaurants.length], sponsoredRestaurants[(index + 1) % sponsoredRestaurants.length]];
  return `<ul class="rows">${places.map(place => `<li class="row"><a class="row-main" href="${escape(place.url)}" target="_blank" rel="noopener noreferrer">
    <span><strong>${escape(place.name)}</strong><small>${escape(place.detail)}</small></span>
  </a></li>`).join('')}</ul>`;
}

function demoCookbook(person) {
  return { id: person.id, name: 'Recipes I love', items: demoFavorites(person) };
}

function memberProfile() {
  const person = personById(state.memberId);
  if (!person || person === foodGlobeOwner) return profile();
  const page = `<div class="profile-navigation">${action('Find people', 'find-people', '', 'text-button')}</div>
    ${profileHeading(person)}`;
  if (person.private) return page + '<p class="member-private">This account is private.</p>';
  const items = catalog.filter(recipe => recipeAuthor(recipe) === person);
  return page + `<div class="member-details">
    <p class="member-followers"><strong>${followerFormat.format(person.followers)}</strong> followers</p>
    ${person.bio ? `<p>${escape(person.bio)}</p>` : ''}
  </div>
  ${favoriteFood(demoFavorites(person))}
  <div class="section-head"><h2>Favourite restaurants</h2></div>
  ${demoRestaurants(person)}
  <div class="section-head"><h2>Cookbooks</h2></div>
  ${person.id === chefCookbook.authorId ? cookbookSponsor() : collectionRows([demoCookbook(person)], 'demo-book')}
  <div class="section-head"><h2>Recipes</h2></div>
  ${items.length ? recipeRows(items) : '<p class="empty">No recipes yet.</p>'}`;
}

function cookbookPreview() {
  return showDialog(chefCookbook.title, `
    <p class="detail-meta">Free preview · 2 recipes from Renis Gerbeti</p>
    ${recipeRows(chefCookbook.recipes)}
    <div class="actions">${action('View @chef.renis', 'open-member', chefCookbook.authorId, 'secondary-button')}</div>`);
}

const restaurantTabs = { find: 'Find', visited: 'Visited', want: 'Want to go', lists: 'Lists' };
const restaurantResult = id => state.restaurantSearch.results.find(place => place.id === id);
const placeById = id => restaurantById(id) ?? restaurantResult(id) ?? state.favoriteRestaurants.find(place => place.id === id);
const hasRating = place => Number.isInteger(place.rating) && place.rating >= 1 && place.rating <= 5;

function googleMapsUrl(terms) {
  return 'https://www.google.com/maps/search/?' + new URLSearchParams({ api: '1', query: terms.filter(Boolean).join(' ') });
}

function stars(rating) {
  return `<span class="restaurant-stars" role="img" aria-label="${rating} out of 5 stars"><span aria-hidden="true">${'★'.repeat(rating)}</span><span class="unfilled-stars" aria-hidden="true">${'★'.repeat(5 - rating)}</span></span>`;
}

function restaurantRows(places, discovery = false) {
  return `<ul class="rows">${places.map(place => {
    const saved = discovery ? restaurantById(place.id) : place;
    const meta = [place.address, place.city, discovery ? place.cuisine : place.description].filter(Boolean).map(escape).join(' · ');
    return `
      <li class="row restaurant-row">
        <button class="row-main" type="button" data-action="open-place" data-id="${escape(place.id)}"><span>
          <strong>${escape(place.name)}</strong><small>${meta}</small>
        </span></button>
        ${saved && hasRating(saved) ? stars(saved.rating) : ''}
        ${discovery && !saved ? action('Want to go', 'want-place', place.id) : ''}
        ${discovery && saved && !hasRating(saved) ? '<span class="restaurant-meta">Want to go</span>' : ''}
      </li>`;
  }).join('')}</ul>`;
}

function restaurantSearchResults() {
  const { city, term, phase, choices, results, area } = state.restaurantSearch;
  const map = `<a class="secondary-button" href="${escape(googleMapsUrl([term || 'restaurants', area || city || 'near me']))}" target="_blank" rel="noopener noreferrer">Search Google Maps</a>`;
  if (phase === 'idle') return map;
  if (phase === 'loading') return '<p role="status">Searching for restaurants…</p>' + map;
  if (phase === 'choose') return `<p role="status">Which city did you mean?</p><div class="restaurant-city-choices">
    ${choices.map((choice, index) => action(escape(choice.label), 'choose-restaurant-city', String(index))).join('')}
  </div>${map}`;
  if (phase === 'unknown') return '<p role="status">City not found. Try the city and country together.</p>' + map;
  if (phase === 'error') return '<p role="status">The restaurant directory is temporarily unavailable.</p>' + map;
  const message = results.length
    ? `Showing ${results.length} ${results.length === 1 ? 'restaurant' : 'restaurants'} near ${escape(area)}`
    : `No matching restaurants near ${escape(area)}`;
  return `<div class="restaurant-search-summary"><p role="status">${message}</p>${map}</div>` +
    (results.length ? restaurantRows(results, true) : '');
}

function restaurants() {
  const tab = state.restaurantTab;
  const tabs = `<nav class="tabbar restaurant-tabs" aria-label="Restaurant views">${Object.entries(restaurantTabs).map(([key, label]) =>
    `<button type="button" data-action="restaurant-tab" data-id="${key}" aria-pressed="${tab === key}">${label}</button>`).join('')}</nav>`;
  let panel;
  if (tab === 'find') {
    panel = `<form id="restaurant-search" class="restaurant-search">
      <div class="filters">
        ${field('City', 'city', state.restaurantSearch.city, { required: true, placeholder: 'e.g. Tirana, Albania' })}
        ${field('Restaurant or cuisine (optional)', 'term', state.restaurantSearch.term, { placeholder: 'e.g. sushi' })}
      </div>
      <button class="primary-button" type="submit">Find restaurants</button>
    </form>
    <div id="restaurant-search-results">${restaurantSearchResults()}</div>
    <p class="restaurant-attribution">Restaurant data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a> · City index adapted from <a href="https://www.geonames.org/" target="_blank" rel="noopener noreferrer">GeoNames</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>)</p>`;
  } else if (tab === 'lists') {
    panel = `<div class="section-head"><h2>Restaurant lists</h2>${action('New list', 'create-list', '', 'text-button')}</div>` +
      (state.lists.length ? collectionRows(state.lists, 'list') : '<p class="empty">Create a list to group restaurants.</p>');
  } else {
    const visited = tab === 'visited';
    const places = state.restaurants.filter(place => hasRating(place) === visited);
    panel = places.length ? restaurantRows(places) : `<p class="empty">${visited
      ? 'Rate a restaurant to log it here.' : 'Save restaurants you want to try here.'}</p>` +
      action('Find restaurants', 'restaurant-tab', 'find', 'secondary-button');
  }
  return heading('Restaurants', action('Add restaurant', 'create-place', '', 'primary-button')) + tabs +
    `<section class="restaurant-panel" aria-label="${restaurantTabs[tab]}">${panel}</section>`;
}

const views = { home, themed, explore, cookbooks, profile, restaurants, community, member: memberProfile };

function render() {
  app.innerHTML = views[state.view]();
  document.querySelectorAll('.nav-item').forEach(button => {
    const activeView = state.view === 'community' || state.view === 'member' ? 'explore' : state.view === 'themed' ? 'home' : state.view;
    const active = button.dataset.view === activeView;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
}

function navigate(view) {
  state.view = view;
  render();
  window.scrollTo(0, 0);
}

root.innerHTML = '<dialog class="sheet" aria-labelledby="dialog-title"><div id="dialog-content"></div></dialog>';
const dialog = root.querySelector('dialog');
const content = root.querySelector('#dialog-content');
let dialogReturn;
let openRecipeId;

function showDialog(title, body, image = '') {
  const alreadyOpen = dialog.open;
  if (!alreadyOpen) dialogReturn = document.activeElement;
  content.innerHTML = `
    ${image ? `<img class="dialog-image" src="${escape(image)}" alt="">` : ''}
    <div class="dialog-inner">
      <header class="dialog-heading"><h2 id="dialog-title">${escape(title)}</h2>
        <button type="button" class="icon-button" data-action="close-modal" aria-label="Close">${icons.close}</button>
      </header>
      ${body}
    </div>`;
  dialog.scrollTop = 0;
  if (!alreadyOpen) dialog.showModal();
  document.body.classList.add('dialog-open');
}

dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  openRecipeId = null;
  if (dialogReturn?.isConnected) dialogReturn.focus();
  else app.focus({ preventScroll: true });
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

function favoriteSearchResults(query, rank) {
  const terms = searchText(query.trim()).split(/\s+/);
  const matches = catalog.filter(recipe => {
    const name = searchText(recipe.name);
    return terms.every(term => name.includes(term));
  });
  const visible = query.trim() ? matches : matches.slice(0, 8);
  return visible.length ? `<ul class="rows">${visible.map(recipe => {
    const image = recipeImage(recipe);
    const currentRank = state.favorites.indexOf(recipe.id);
    const detail = currentRank === rank ? 'Selected' : currentRank >= 0 ? `Currently #${currentRank + 1}` : recipe.country;
    return `<li class="row"><button type="button" class="row-main" data-action="pick-favorite" data-id="${escape(recipe.id)}">
      ${image ? `<img src="${escape(image)}" alt="" loading="lazy">` : ''}
      <span><strong>${escape(recipe.name)}</strong><small>${escape(detail)}</small></span>
    </button></li>`;
  }).join('')}</ul>` : '<p class="empty">No recipes found.</p>';
}

function favoriteSearchDialog(rank) {
  if (!favoriteRanks.includes(rank)) return;
  showDialog(`Favourite recipe #${rank + 1}`, `
    <label class="favorite-search-label">Search by recipe name<input type="search" id="favorite-search" data-rank="${rank}" placeholder="e.g. Tavë Kosi"></label>
    ${state.favorites[rank] ? action('Clear this rank', 'clear-favorite', rank, 'text-button') : ''}
    <div id="favorite-results" aria-live="polite">${favoriteSearchResults('', rank)}</div>`);
  dialog.querySelector('#favorite-search').focus();
}

function favoriteRankDialog(id) {
  showDialog('Choose a rank to replace', `<div class="actions" data-recipe="${escape(id)}">${favoriteRanks.map(rank =>
    action(`${rank + 1}. ${escape(recipeById(state.favorites[rank])?.name)}`, 'replace-favorite', rank)).join('')}</div>`);
  dialog.querySelector('[data-action="replace-favorite"]').focus();
}

function updateFavorite(rank, id, closeDialog = true) {
  if (!favoriteRanks.includes(rank) || (id !== null && !recipeById(id))) return;
  const previousRank = state.favorites.indexOf(id);
  if (id !== null && previousRank >= 0 && previousRank !== rank) {
    state.favorites[previousRank] = state.favorites[rank] ?? null;
  }
  state.favorites[rank] = id;
  save('favorites', state.favorites);
  render();
  if (state.view === 'profile') dialogReturn = app.querySelector(`[data-action="edit-favorite"][data-id="${rank}"]`);
  if (closeDialog) dialog.close();
  notify(id ? 'Favourite saved' : 'Rank cleared');
}

function recipeDialog(id) {
  const recipe = recipeById(id);
  if (!recipe) return;
  const photo = recipePhotos[id];
  const credit = photo ? `<p class="photo-credit">Photo <a href="${escape(photo.source)}" target="_blank" rel="noopener noreferrer">${escape(photo.title)}</a>
    by ${escape(photo.author)} · ${photo.licenseUrl ? `<a href="${escape(photo.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escape(photo.license)}</a>`
      : escape(photo.license)} · Adapted for web display</p>` : '';
  openRecipeId = id;
  showDialog(recipe.name, `
    ${credit}
    ${chefCookbook.recipes.includes(recipe) ? action('Back to free recipes', 'cookbook-preview', '', 'text-button') : ''}
    <p class="detail-meta">${[recipe.country, recipe.category, recipe.time].filter(Boolean).map(escape).join(' · ')}</p>
    <p>${escape(recipe.description)}</p>
    ${recipeTagList(recipe)}
    <div class="actions">${action(state.saved.includes(id) ? 'Remove bookmark' : 'Save recipe', 'save-recipe', id)}
      <button type="button" class="secondary-button" data-action="toggle-cooked" data-id="${escape(id)}"
        aria-pressed="${state.cooked.includes(id)}">${state.cooked.includes(id) ? 'Cooked' : 'Mark as cooked'}</button>
      ${action('Add to cookbooks', 'recipe-books', id)}
      ${action(state.favorites.includes(id) ? 'Remove favourite' : 'Add to favourites', 'toggle-favorite', id)}
      ${recipeAuthor(recipe) !== foodGlobeOwner ? action(state.liked.includes(id) ? 'Unlike' : 'Like', 'like-recipe', id) : ''}
      ${!recipesByUser.includes(recipe) ? action('Share recipe', 'share-recipe', id) : ''}
      ${recipesByUser.includes(recipe) ? action('Edit recipe', 'edit-recipe', id) : ''}
    </div>
    <div class="tabbar" aria-label="Recipe sections">
      ${action('Ingredients', 'recipe-tab', 'ingredients', '')}
      ${action('Method', 'recipe-tab', 'method', '')}
    </div>
    <div id="recipe-section"></div>`, recipeImage(recipe));
  updateRecipeTab();
}

function updateRecipeTab() {
  const recipe = recipeById(openRecipeId);
  const method = state.tab === 'method';
  const list = method ? 'ol' : 'ul';
  dialog.querySelectorAll('[data-action="recipe-tab"]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.id === state.tab));
  });
  dialog.querySelector('#recipe-section').innerHTML = `<${list} class="instructions">${(method ? recipe.steps : recipe.ingredients).map(item => `<li>${escape(item)}</li>`).join('')}</${list}>`;
}

function commentThread(recipeId, comments, parentId) {
  const children = comments.filter(comment => comment.parentId === parentId);
  if (!children.length) return '';
  const likes = state.commentLikes[recipeId] ?? [];
  return `<ul class="${parentId ? 'comment-replies' : 'post-comments'}">${children.map(comment => {
    const author = personById(comment.authorId);
    const liked = likes.includes(comment.id);
    return `<li>
      ${action(escape(author.name), 'open-member', author.id, 'comment-author')}
      <p>${escape(comment.text)}</p>
      <div class="comment-actions">
        <button type="button" class="text-button" data-action="like-comment" data-id="${escape(comment.id)}" aria-pressed="${liked}">
          ${liked ? 'Liked · 1' : 'Like'}
        </button>
        ${action('Reply', 'reply-comment', comment.id, 'text-button')}
      </div>
      ${commentThread(recipeId, comments, comment.id)}
    </li>`;
  }).join('')}</ul>`;
}

function commentsDialog(id, parentId) {
  const recipe = recipeById(id);
  if (!recipe) return;
  const comments = commentsFor(id);
  const parent = comments.find(comment => comment.id === parentId);
  const replyTo = parent ? personById(parent.authorId).name : '';
  const replyControls = parent ? `
    <input type="hidden" name="parent" value="${escape(parent.id)}">
    <div class="reply-context"><span>Replying to <strong>${escape(replyTo)}</strong></span>
      ${action('Cancel reply', 'cancel-comment-reply', '', 'text-button')}
    </div>` : '';
  showDialog('Comments', `
    <div data-comment-recipe="${escape(id)}">
      <p class="detail-meta">${escape(recipe.name)}</p>
      ${commentThread(id, comments, undefined) || '<p class="empty">No comments yet.</p>'}
      ${form('comment', replyControls + field(parent ? 'Write a reply' : 'Add a comment', 'comment', '', { multiline: true, required: true, max: 500 }), parent ? 'Post reply' : 'Post comment', id)}
    </div>`);
}

function focusCommentField() {
  dialog.querySelector('[name="comment"]').focus();
}

function field(label, name, value = '', { multiline = false, required = false, placeholder = '', max = 120 } = {}) {
  const attributes = `name="${name}" maxlength="${max}" placeholder="${escape(placeholder)}" ${required ? 'required' : ''}`;
  return `<label>${label}${multiline ? `<textarea rows="4" ${attributes}>${escape(value)}</textarea>` : `<input ${attributes} value="${escape(value)}">`}</label>`;
}

function form(type, fields, label, id = '') {
  return `<form data-form="${type}" data-id="${escape(id)}">${fields}<p class="form-error" role="alert"></p><button class="primary-button" type="submit">${label}</button></form>`;
}

function recipeForm(id) {
  const recipe = recipesByUser.find(item => item.id === id);
  const tags = Array.isArray(recipe?.tags) ? recipe.tags.map(tag => '#' + tag).join(' ') : '';
  showDialog(recipe ? 'Edit recipe' : 'New recipe', form('recipe', [
    field('Recipe name', 'name', recipe?.name, { required: true }),
    field('Description', 'description', recipe?.description),
    field('Cuisine or country', 'country', recipe?.country),
    field('Hashtags (optional)', 'tags', tags, { placeholder: 'e.g. #breakfast #fresh', max: 220 }),
    field('Time', 'time', recipe?.time, { placeholder: 'e.g. 45 min' }),
    field('Ingredients (one per line)', 'ingredients', recipe?.ingredients.join('\n'), { required: true, multiline: true, max: 8000 }),
    field('Method (one step per line)', 'steps', recipe?.steps.join('\n'), { required: true, multiline: true, max: 16000 })
  ].join(''), 'Save recipe', id));
}

function entryForm(type, entry) {
  const noun = { book: 'cookbook', list: 'restaurant list' }[type];
  showDialog((entry ? 'Edit ' : 'New ') + noun, form(type,
    field('Name', 'name', entry?.name, { required: true }) +
    field('Description', 'description', entry?.description, { multiline: true, max: 600 }),
    entry ? 'Save changes' : 'Create ' + noun, entry?.id));
}

function ratingOptions(current, includeWant) {
  const choices = includeWant ? [0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5];
  return `<fieldset class="rating-field"><legend>${includeWant ? 'Status or rating' : 'Your rating'}</legend>
    <div class="rating-choices">${choices.map(rating => `<label>
      <input type="radio" name="rating" value="${rating}" aria-label="${rating ? rating + (rating === 1 ? ' star' : ' stars') : 'Want to go'}" ${current === rating ? 'checked' : ''} required>
      <span>
        ${rating ? `${rating} <span aria-hidden="true">★</span>` : 'Want to go'}
      </span></label>`).join('')}</div>
  </fieldset>`;
}

function restaurantForm(place, rateOnly = false) {
  const rating = place && hasRating(place) ? place.rating : (rateOnly || (!place && state.restaurantTab === 'visited') ? undefined : 0);
  const fields = rateOnly ? `<p class="detail-meta">${escape(place.name)} · ${escape(place.city)}</p>` :
    field('Restaurant name', 'name', place?.name, { required: true }) +
    field('City', 'city', place?.city, { required: true });
  showDialog(rateOnly ? 'Rate a visit' : place ? 'Edit restaurant' : 'Add restaurant',
    form(rateOnly ? 'rate-place' : 'place', fields + ratingOptions(rating, !rateOnly) +
      field('Notes (optional)', 'description', place?.description, { multiline: true, max: 600 }),
    rateOnly ? 'Save rating' : 'Save restaurant', place?.id));
}

function checkboxes(items, selected) {
  return `<div class="choices">${items.map(item => `<label><input type="checkbox" name="item" value="${escape(item.id)}" ${selected.includes(item.id) ? 'checked' : ''}><span>${escape(item.name)}</span></label>`).join('')}</div>`;
}

function collectionDialog(type, id) {
  const book = type === 'book';
  const collection = (book ? state.books : state.lists).find(item => item.id === id);
  if (!collection) return;
  const renderRows = book ? recipeRows : restaurantRows;
  const lookup = book ? recipeById : restaurantById;
  showDialog(collection.name, `
    ${collection.description ? `<p>${escape(collection.description)}</p>` : ''}
    <div class="actions">${action(book ? 'Manage recipes' : 'Manage places', 'manage-' + type, id)}${action('Edit details', 'edit-' + type, id)}</div>
    ${collection.items.length ? renderRows(itemsOf(collection.items, lookup)) : '<p class="empty">This collection is empty.</p>'}`);
}

function manageCollection(type, id) {
  const book = type === 'book';
  const collection = (book ? state.books : state.lists).find(item => item.id === id);
  const items = book ? catalog : state.restaurants;
  showDialog(book ? 'Manage recipes' : 'Manage places', items.length
    ? form(type + '-items', checkboxes(items, collection.items), 'Save selection', id)
    : '<p>Add a restaurant first.</p>');
}

function itemCollections(type, id) {
  const book = type === 'book';
  const collections = book ? state.books : state.lists;
  showDialog(book ? 'Add to cookbooks' : 'Add to restaurant lists', collections.length
    ? form(type + '-membership', checkboxes(collections, collections.filter(entry => entry.items.includes(id)).map(entry => entry.id)), 'Save selection', id)
    : '<p>Create a collection first.</p>' + action(book ? 'New cookbook' : 'New restaurant list', 'create-' + type));
}

function placeDialog(id) {
  const place = placeById(id);
  if (!place) return;
  const logged = Boolean(restaurantById(id));
  const mapUrl = googleMapsUrl([place.name, place.address, place.city]);
  const mapSource = /^(node|way|relation)\/\d+$/.test(place.osmPath ?? '') ?
    `<a class="text-button" href="https://www.openstreetmap.org/${place.osmPath}" target="_blank" rel="noopener noreferrer">OpenStreetMap listing</a>` : '';
  showDialog(place.name, `<p class="detail-meta">${[place.address, place.city, place.cuisine].filter(Boolean).map(escape).join(' · ')}</p>
    ${hasRating(place) ? stars(place.rating) : logged ? '<p class="restaurant-meta">Want to go</p>' : ''}
    ${place.description ? `<p>${escape(place.description)}</p>` : ''}
    <div class="actions">
      ${action(hasRating(place) ? 'Edit rating' : 'Rate a visit', 'rate-place', id, 'primary-button')}
      ${logged ? action('Edit restaurant', 'edit-place', id) + action('Add to lists', 'place-lists', id)
        : action('Want to go', 'want-place', id)}
      ${action(state.favoriteRestaurants.some(item => item.id === id) ? 'Remove favourite' : 'Add to favourites', 'toggle-favorite-place', id)}
      <a class="secondary-button" href="${escape(mapUrl)}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      ${mapSource}
    </div>`);
}

function persistRestaurant(place, rating) {
  const entry = { ...place, rating: rating || null };
  const next = [entry, ...state.restaurants.filter(saved => saved.id !== entry.id)];
  save('restaurants', next);
  state.restaurants = next;
}

function updateRestaurantResults() {
  const panel = app.querySelector('#restaurant-search-results');
  if (panel) panel.innerHTML = restaurantSearchResults();
}

async function finishRestaurantSearch(search, city) {
  if (!city || search !== state.restaurantSearch) return;
  search.phase = 'loading';
  search.area = city.label;
  updateRestaurantResults();
  try {
    search.results = await restaurantDirectory.placesFor(city, search.term);
    search.phase = 'ready';
  } catch {
    search.phase = 'error';
  }
  if (search === state.restaurantSearch) updateRestaurantResults();
}

async function searchForRestaurants(city, term) {
  const search = { city, term, phase: 'loading', choices: [], results: [] };
  state.restaurantSearch = search;
  updateRestaurantResults();
  try {
    search.choices = await restaurantDirectory.citiesFor(city);
    if (search !== state.restaurantSearch) return;
    if (search.choices.length === 1) return finishRestaurantSearch(search, search.choices[0]);
    search.phase = search.choices.length ? 'choose' : 'unknown';
  } catch {
    search.phase = 'error';
  }
  if (search === state.restaurantSearch) updateRestaurantResults();
}

function toggle(values, id) {
  const index = values.indexOf(id);
  if (index === -1) values.push(id);
  else values.splice(index, 1);
}

function refreshButton(button) {
  const buttons = [...document.querySelectorAll('button[data-action]')];
  buttons.find(candidate => candidate.dataset.action === button.dataset.action && candidate.dataset.id === button.dataset.id && candidate.closest('dialog') === button.closest('dialog'))?.focus({ preventScroll: true });
}

let lastRandomRecipeId;
const actions = {
  nav: (_, button) => navigate(button.dataset.view),
  browse: () => navigate('explore'),
  themed: () => { navigate('themed'); app.focus({ preventScroll: true }); },
  'theme-home': () => {
    navigate('home');
    app.querySelector('[data-action="themed"]').focus({ preventScroll: true });
  },
  'toggle-cooked': (id, button) => {
    toggle(state.cooked, id);
    save('cooked', state.cooked);
    const cooked = state.cooked.includes(id);
    button.textContent = cooked ? 'Cooked' : 'Mark as cooked';
    button.setAttribute('aria-pressed', cooked);
    if (state.view === 'profile') render();
    notify(cooked ? 'Recipe marked as cooked · +200 FoodScore' : 'Recipe removed from cooked');
  },
  'start-tour': () => startFoodGlobeTour(),
  'browse-tag': tag => {
    state.query = '#' + tag;
    state.country = '';
    state.category = '';
    state.pantry = '';
    navigate('explore');
    if (dialog.open) dialog.close();
    else app.focus({ preventScroll: true });
  },
  'find-people': () => navigate('community'),
  'open-member': id => {
    const person = personById(id);
    if (!person) return;
    state.memberId = id;
    navigate(person === foodGlobeOwner ? 'profile' : 'member');
    if (dialog.open) dialog.close();
    else app.focus({ preventScroll: true });
  },
  'cookbook-preview': cookbookPreview,
  'open-recipe': id => { state.tab = 'ingredients'; recipeDialog(id); },
  'random-recipe': () => {
    const pool = state.view === 'explore' ? exploreMatches().matches.map(item => item.recipe) : catalog;
    if (!pool.length) return notify('No recipes match your filters');
    const choices = pool.length > 1 ? pool.filter(recipe => recipe.id !== lastRandomRecipeId) : pool;
    const recipe = choices[Math.floor(Math.random() * choices.length)];
    lastRandomRecipeId = recipe.id;
    actions['open-recipe'](recipe.id);
  },
  'open-comments': id => commentsDialog(id),
  'like-comment': (id, button) => {
    const recipeId = button.closest('[data-comment-recipe]').dataset.commentRecipe;
    const likes = state.commentLikes[recipeId] ??= [];
    toggle(likes, id);
    save('comment-likes', state.commentLikes);
    const liked = likes.includes(id);
    button.setAttribute('aria-pressed', liked);
    button.textContent = liked ? 'Liked · 1' : 'Like';
  },
  'reply-comment': (id, button) => {
    commentsDialog(button.closest('[data-comment-recipe]').dataset.commentRecipe, id);
    focusCommentField();
  },
  'cancel-comment-reply': (_, button) => {
    commentsDialog(button.closest('[data-comment-recipe]').dataset.commentRecipe);
    focusCommentField();
  },
  'close-modal': () => dialog.close(),
  'open-create': () => recipeForm(),
  'edit-recipe': id => recipeForm(id),
  'recipe-tab': id => { state.tab = id; updateRecipeTab(); },
  'save-recipe': (id, button) => {
    toggle(state.saved, id);
    save('saved', state.saved);
    const recipeOpen = button.closest('dialog') && dialog.querySelector('#recipe-section');
    render();
    if (recipeOpen) button.textContent = state.saved.includes(id) ? 'Remove bookmark' : 'Save recipe';
    else if (button.closest('dialog')) {
      button.classList.toggle('selected', state.saved.includes(id));
      button.setAttribute('aria-pressed', String(state.saved.includes(id)));
    } else refreshButton(button);
    notify(state.saved.includes(id) ? 'Recipe saved' : 'Bookmark removed');
  },
  'like-recipe': (id, button) => {
    toggle(state.liked, id);
    save('liked', state.liked);
    const liked = state.liked.includes(id);
    const feedButton = [...app.querySelectorAll('[data-action="like-recipe"]')].find(control => control.dataset.id === id);
    if (feedButton) {
      feedButton.classList.toggle('selected', liked);
      feedButton.setAttribute('aria-pressed', String(liked));
      feedButton.querySelector('.post-count').textContent = likeCount(recipeById(id));
    }
    if (button.closest('dialog')) button.textContent = liked ? 'Unlike' : 'Like';
  },
  'share-recipe': async id => {
    const recipe = recipeById(id);
    const url = new URL(location.href);
    url.hash = 'recipe=' + encodeURIComponent(id);
    const personal = recipesByUser.includes(recipe);
    const shareData = personal ? { title: recipe.name, text: [
      recipe.name, recipe.description, 'Ingredients', ...recipe.ingredients,
      'Method', ...recipe.steps.map((step, index) => (index + 1) + '. ' + step)
    ].filter(Boolean).join('\n') } : { title: recipe.name, url: url.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(shareData.url ?? shareData.text);
        notify(personal ? 'Recipe copied' : 'Recipe link copied');
      }
    } catch (error) {
      if (error.name !== 'AbortError') notify('Could not share the recipe');
    }
  },
  'toggle-favorite': (id, button) => {
    const current = state.favorites.indexOf(id);
    if (current >= 0) state.favorites[current] = null;
    else {
      const rank = favoriteRanks.find(index => !recipeById(state.favorites[index]));
      if (rank === undefined) return favoriteRankDialog(id);
      state.favorites[rank] = id;
    }
    save('favorites', state.favorites);
    button.textContent = state.favorites.includes(id) ? 'Remove favourite' : 'Add to favourites';
    render();
  },
  'edit-favorite': id => favoriteSearchDialog(Number(id)),
  'pick-favorite': id => updateFavorite(Number(dialog.querySelector('#favorite-search').dataset.rank), id),
  'clear-favorite': rank => updateFavorite(Number(rank), null),
  'replace-favorite': (rank, button) => {
    const id = button.closest('[data-recipe]').dataset.recipe;
    updateFavorite(Number(rank), id, false);
    recipeDialog(id);
  },
  'toggle-favorite-place': (id, button) => {
    const place = placeById(id);
    if (!place) return;
    const favorites = state.favoriteRestaurants;
    const index = favorites.findIndex(item => item.id === id);
    if (index < 0) favorites.push(place);
    else favorites.splice(index, 1);
    save('favorite-restaurants', favorites);
    render();
    button.textContent = index < 0 ? 'Remove favourite' : 'Add to favourites';
  },
  'open-demo-book': id => {
    const person = personById(id);
    if (!person || person.private) return;
    const book = demoCookbook(person);
    showDialog(book.name, recipeRows(itemsOf(book.items, recipeById)));
  },
  'create-book': () => entryForm('book'),
  'create-list': () => entryForm('list'),
  'restaurant-tab': (id, button) => {
    if (!Object.hasOwn(restaurantTabs, id)) return;
    state.restaurantTab = id;
    render();
    refreshButton(button);
  },
  'choose-restaurant-city': id => finishRestaurantSearch(state.restaurantSearch, state.restaurantSearch.choices[Number(id)]),
  'create-place': () => restaurantForm(),
  'open-book': id => collectionDialog('book', id),
  'open-list': id => collectionDialog('list', id),
  'open-place': id => placeDialog(id),
  'edit-book': id => entryForm('book', state.books.find(item => item.id === id)),
  'edit-list': id => entryForm('list', state.lists.find(item => item.id === id)),
  'edit-place': id => restaurantForm(restaurantById(id)),
  'rate-place': id => {
    const place = placeById(id);
    if (place) restaurantForm(place, true);
  },
  'want-place': (id, button) => {
    const place = placeById(id);
    if (!place || restaurantById(id)) return;
    persistRestaurant(place, 0);
    render();
    if (dialog.open) placeDialog(id);
    else {
      const details = [...app.querySelectorAll('[data-action="open-place"]')].find(control => control.dataset.id === button.dataset.id);
      details?.focus({ preventScroll: true });
    }
    notify('Added to Want to go');
  },
  'manage-book': id => manageCollection('book', id),
  'manage-list': id => manageCollection('list', id),
  'recipe-books': id => itemCollections('book', id),
  'place-lists': id => itemCollections('list', id)
};

document.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (button) actions[button.dataset.action]?.(button.dataset.id, button);
});

document.addEventListener('input', event => {
  const input = event.target;
  if (input.id === 'favorite-search') {
    dialog.querySelector('#favorite-results').innerHTML = favoriteSearchResults(input.value, Number(input.dataset.rank));
    return;
  }
  if (input.id === 'people-search') {
    state.peopleQuery = input.value;
    app.querySelector('#people-results').innerHTML = peopleResults();
    return;
  }
  if (input.id !== 'recipe-search' && input.id !== 'pantry-search') return;
  state[input.id === 'recipe-search' ? 'query' : 'pantry'] = input.value;
  app.querySelector('#recipe-results').innerHTML = exploreResults();
});

document.addEventListener('change', event => {
  const filter = { 'recipe-country': 'country', 'recipe-category': 'category' }[event.target.id];
  if (!filter) return;
  state[filter] = event.target.value;
  app.querySelector('#recipe-results').innerHTML = exploreResults();
});

app.addEventListener('submit', event => {
  if (event.target.id !== 'restaurant-search') return;
  event.preventDefault();
  const data = new FormData(event.target);
  const city = String(data.get('city') ?? '').trim();
  const term = String(data.get('term') ?? '').trim();
  searchForRestaurants(city, term);
});

const collectionType = {
  book: { values: state.books, key: 'books', view: 'cookbooks' },
  list: { values: state.lists, key: 'restaurant-lists', view: 'restaurants' }
};

dialog.addEventListener('submit', event => {
  event.preventDefault();
  const target = event.target;
  const { form: type, id } = target.dataset;
  const [entity, operation] = type.split('-');
  const data = new FormData(target);
  const get = name => (data.get(name) ?? '').trim();
  const lines = name => get(name).split('\n').map(line => line.trim()).filter(Boolean);
  const selected = data.getAll('item');
  const error = message => { target.querySelector('.form-error').textContent = message; };
  const collection = collectionType[entity];

  if (type === 'comment') {
    const comment = get('comment');
    if (!comment) return error('Enter a comment.');
    const parentId = get('parent') || undefined;
    if (parentId && !commentsFor(id).some(entry => entry.id === parentId)) return error('This comment is unavailable.');
    const entry = { id: newId(), authorId: foodGlobeOwner.id, text: comment, parentId };
    state.comments[id] = [...(state.comments[id] ?? []), entry];
    save('comments', state.comments);
    const feedButton = [...app.querySelectorAll('[data-action="open-comments"]')].find(control => control.dataset.id === id);
    if (feedButton) feedButton.querySelector('.post-count').textContent = commentsFor(id).length;
    commentsDialog(id);
    focusCommentField();
    return;
  } else if (type === 'recipe') {
    if (!get('name') || !lines('ingredients').length || !lines('steps').length) return error('Enter a name, at least one ingredient and one step.');
    const existing = recipesByUser.find(item => item.id === id);
    const tags = [...new Set(get('tags').split(/[\s,]+/).map(normalizeRecipeTag).filter(tag => tag && tag.length <= 35))].slice(0, 6);
    const recipe = { id: existing?.id ?? newId(), name: get('name'), description: get('description'), country: get('country'),
      time: get('time'), tags, ingredients: lines('ingredients'), steps: lines('steps') };
    if (existing) Object.assign(existing, recipe);
    else {
      recipesByUser.push(recipe);
      catalog.push(recipe);
    }
    save('recipes', recipesByUser);
    navigate('profile');
    state.tab = 'ingredients';
    recipeDialog(recipe.id);
  } else if (type === 'place' || type === 'rate-place') {
    const rateOnly = type === 'rate-place';
    const existing = placeById(id);
    const rating = get('rating');
    if (!/^[0-5]$/.test(rating) || (rateOnly && rating === '0')) return error('Choose a star rating or status.');
    const name = rateOnly ? existing?.name : get('name');
    const city = rateOnly ? existing?.city : get('city');
    if (!name || !city) return error('Enter a restaurant name and city.');
    const place = { ...existing, id: existing?.id ?? newId(), name, city, description: get('description') };
    persistRestaurant(place, Number(rating));
    state.restaurantTab = rating === '0' ? 'want' : 'visited';
    navigate('restaurants');
    dialog.close();
  } else if (operation === 'items') {
    collection.values.find(entry => entry.id === id).items = selected;
    save(collection.key, collection.values);
    render();
    collectionDialog(entity, id);
  } else if (operation === 'membership') {
    collection.values.forEach(entry => {
      if (selected.includes(entry.id) !== entry.items.includes(id)) toggle(entry.items, id);
    });
    save(collection.key, collection.values);
    render();
    if (entity === 'book') recipeDialog(id);
    else placeDialog(id);
  } else {
    if (!get('name')) return error('Fill in the required fields.');
    const existing = collection.values.find(item => item.id === id);
    const entry = { id: existing?.id ?? newId(), name: get('name'), description: get('description'), items: existing?.items ?? [] };
    if (existing) Object.assign(existing, entry);
    else collection.values.push(entry);
    save(collection.key, collection.values);
    if (type === 'list') state.restaurantTab = 'lists';
    navigate(collection.view);
    collectionDialog(type, entry.id);
  }
  notify('Changes saved');
});

render();
const sharedRecipe = new URLSearchParams(location.hash.slice(1)).get('recipe');
if (recipeById(sharedRecipe)) recipeDialog(sharedRecipe);
