const restaurantDirectory = (() => {
  const endpoint = 'https://maps.mail.ru/osm/tools/overpass/api/interpreter';
  const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
  const nearby = new Map();
  const cityAliases = {
    'tirane': 'tirana', 'roma': 'rome', 'nyc': 'new york city', 'new york': 'new york city',
    'munchen': 'munich', 'firenze': 'florence', 'wien': 'vienna', 'kiev': 'kyiv',
    'cdmx': 'mexico city', 'athina': 'athens', 'moskva': 'moscow',
    'napoli': 'naples', 'beograd': 'belgrade', 'prishtina': 'pristina', 'prishtine': 'pristina'
  };
  const countryAliases = { uk: 'gb', usa: 'us', 'united states of america': 'us', turkey: 'tr' };
  let cityIndex;

  const normalize = value => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
  const countryName = code => code === 'XK' ? 'Kosovo' : regionNames.of(code);

  async function json(url, timeout) {
    const response = await fetch(url, { signal: AbortSignal.timeout(timeout) });
    if (!response.ok) throw new Error('Restaurant directory request failed');
    return response.json();
  }

  async function citiesFor(text) {
    const [input, ...qualifiers] = text.split(',').map(normalize).filter(Boolean);
    if (!input) return [];
    const query = cityAliases[input] ?? input;
    cityIndex ??= json('./restaurant-cities.json', 8000).catch(error => {
      cityIndex = undefined;
      throw error;
    });

    const matches = [];
    for (const [name, ascii, country, region, lat, lon] of await cityIndex) {
      const names = [normalize(name), normalize(ascii)];
      const exact = names.includes(query) || names.includes(input);
      if (!exact && !names.some(value => value.startsWith(query))) continue;
      const translated = countryName(country);
      if (!qualifiers.every(value => {
        const qualifier = countryAliases[value] ?? value;
        return [normalize(country), normalize(region), normalize(translated)].includes(qualifier);
      })) continue;
      matches.push({ name, label: [name, region, translated].filter(Boolean).join(', '), lat, lon, exact });
    }
    const exact = matches.filter(match => match.exact);
    return (exact.length ? exact : matches).slice(0, 8);
  }

  function distanceKm(origin, lat, lon) {
    const radians = Math.PI / 180;
    const vertical = Math.sin((lat - origin.lat) * radians / 2);
    const horizontal = Math.sin((lon - origin.lon) * radians / 2);
    const a = vertical ** 2 + Math.cos(origin.lat * radians) * Math.cos(lat * radians) * horizontal ** 2;
    return 12742 * Math.asin(Math.sqrt(a));
  }

  function parsePlaces(data, city) {
    if (!Array.isArray(data.elements) || data.remark) throw new Error('Incomplete restaurant results');
    const results = [];
    for (const item of data.elements) {
      const tags = item.tags ?? {};
      const { lat, lon } = item.center ?? item;
      if (!tags.name?.trim() || !Number.isFinite(lat) || !Number.isFinite(lon) ||
          !Number.isSafeInteger(item.id) || !['node', 'way', 'relation'].includes(item.type)) continue;
      const street = tags['addr:street'];
      const address = street ? [street, tags['addr:housenumber']].filter(Boolean).join(' ') : '';
      results.push({
        id: 'osm-' + item.type + '-' + item.id,
        name: tags.name.trim(),
        city: city.label,
        address,
        cuisine: tags.cuisine?.replace(/_/g, ' ').split(';').join(', ') ?? '',
        osmPath: item.type + '/' + item.id,
        distance: distanceKm(city, lat, lon)
      });
    }
    return results.sort((a, b) => a.distance - b.distance);
  }

  async function placesFor(city, term) {
    const key = city.lat + ',' + city.lon;
    if (!nearby.has(key)) {
      const query = '[out:json][timeout:10];nwr(around:3500,' + key + ')["amenity"="restaurant"]["name"];out center 1200;';
      const url = endpoint + '?' + new URLSearchParams({ data: query });
      const places = parsePlaces(await json(url, 16000), city);
      if (nearby.size >= 8) nearby.delete(nearby.keys().next().value);
      nearby.set(key, places);
    }
    const words = normalize(term).split(/\s+/).filter(Boolean);
    return nearby.get(key).filter(place => {
      const text = normalize(place.name + ' ' + place.cuisine);
      return words.every(word => text.includes(word));
    }).slice(0, 40);
  }

  return { citiesFor, placesFor };
})();
