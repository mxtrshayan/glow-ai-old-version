// -- Fallback Data -----------------------------------------
function getFallback(skinTone, event, timeOfDay) {
  // Try same skin tone, any time
  const skinData = makeupDatabase[skinTone];
  if (skinData && skinData[event]) {
    const times = Object.keys(skinData[event]);
    if (times.length > 0) return skinData[event][times[0]];
  }
  // Try medium skin for event
  if (makeupDatabase.medium && makeupDatabase.medium[event]) {
    const times = Object.keys(makeupDatabase.medium[event]);
    return makeupDatabase.medium[event][times[0]];
  }
  // Ultimate fallback
  return makeupDatabase.medium.everyday.day;
}

// -- Lookup Function ---------------------------------------
function getLookData(skinTone, event, timeOfDay) {
  const skin = skinTone || 'medium';
  const skinData = makeupDatabase[skin] || makeupDatabase.medium;
  const eventData = skinData[event] || skinData.everyday;
  return eventData[timeOfDay] || getFallback(skin, event, timeOfDay);
}

// -- Color Picker ------------------------------------------
const colorInput = document.getElementById('outfit_color');
// No color picker in legacy version - removed that section

// -- Form Submit -------------------------------------------
const form = document.getElementById('makeupForm');
const loadingOverlay = document.getElementById('loadingOverlay');
const resultsContainer = document.getElementById('resultsContainer');
const retryBtn = document.getElementById('retryBtn');
const resultsSubtitle = document.getElementById('resultsSubtitle');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const event = document.getElementById('event').value;
  const timeOfDay = document.getElementById('time_of_day').value;

  if (!event || !timeOfDay) {
    alert('Please select an Event Type and Time of Day.');
    return;
  }

  const skinTone = document.querySelector('input[name="skin_tone"]:checked');
  const skinValue = skinTone ? skinTone.value : 'medium';

  // Show loading briefly
  form.style.display = 'none';
  loadingOverlay.style.display = 'block';
  resultsContainer.style.display = 'none';

  setTimeout(function() {
    const data = getLookData(skinValue, event, timeOfDay);
    loadingOverlay.style.display = 'none';
    resultsContainer.style.display = 'block';
    displayResults(data, skinValue, event, timeOfDay);
    resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 1200);
});

// -- Retry -------------------------------------------------
retryBtn.addEventListener('click', function() {
  resultsContainer.style.display = 'none';
  form.style.display = 'flex';
  document.getElementById('resultsGrid').innerHTML = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// -- Build Card --------------------------------------------
function buildCard(icon, title, items, tip, showSwatch) {
  showSwatch = showSwatch !== false;
  const card = document.createElement('div');
  card.className = 'result-card';

  let itemsHTML = items
    .filter(function(item) { return item.value && item.value.toString().trim() !== ''; })
    .map(function(item) {
      const color = showSwatch ? extractColor(item.value) : null;
      const swatchHTML = color
        ? '<span class="result-swatch" style="background:' + color + ';"></span>'
        : '<span class="result-dot"><i class="fa-solid fa-circle-small"></i></span>';
      return '<div class="result-item">' + swatchHTML +
        '<span class="result-text"><span class="result-label">' + item.label + ':</span> ' + item.value + '</span></div>';
    }).join('');

  card.innerHTML =
    '<div class="result-card-icon"><i class="' + icon + '"></i></div>' +
    '<h3>' + title + '</h3>' +
    itemsHTML +
    (tip ? '<div class="result-tip">Tip: ' + tip + '</div>' : '');

  return card;
}

// -- Display Results ---------------------------------------
function displayResults(data, skinTone, event, timeOfDay) {
  const resultsGrid = document.getElementById('resultsGrid');
  resultsGrid.innerHTML = '';

  resultsSubtitle.innerHTML =
    capitalize(event) + ' &middot; ' + capitalize(timeOfDay) +
    '<br><span style="font-size:0.9em;opacity:0.8;">Skin: ' + capitalize(skinTone) + '</span>';

  if (data.face) {
    resultsGrid.appendChild(buildCard('fa-solid fa-face-smile', 'Face', [
      { label: 'Foundation', value: data.face.foundation },
      { label: 'Concealer', value: data.face.concealer },
      { label: 'Blush', value: data.face.blush },
      { label: 'Highlight', value: data.face.highlight },
      { label: 'Contour', value: data.face.contour }
    ], data.face.tip));
  }

  if (data.eyes) {
    resultsGrid.appendChild(buildCard('fa-solid fa-eye', 'Eyes', [
      { label: 'Eyeshadow', value: data.eyes.eyeshadow },
      { label: 'Eyeliner', value: data.eyes.eyeliner },
      { label: 'Mascara', value: data.eyes.mascara },
      { label: 'Brows', value: data.eyes.brows }
    ], data.eyes.tip));
  }

  if (data.lips) {
    resultsGrid.appendChild(buildCard('fa-solid fa-heart', 'Lips', [
      { label: 'Liner', value: data.lips.liner },
      { label: 'Lipstick', value: data.lips.lipstick },
      { label: 'Gloss', value: data.lips.gloss }
    ], data.lips.tip));
  }

  if (data.outfit) {
    resultsGrid.appendChild(buildCard('fa-solid fa-shirt', 'Outfit', [
      { label: 'Dressing', value: data.outfit.dressing },
      { label: 'Dupatta', value: data.outfit.dupatta }
    ], null, false));
  }

  if (data.accessories) {
    resultsGrid.appendChild(buildCard('fa-solid fa-gem', 'Accessories', [
      { label: 'Jewellery', value: data.accessories.jewellery },
      { label: 'Bag', value: data.accessories.bag },
      { label: 'Sandals', value: data.accessories.sandals }
    ], null, false));
  }

  if (data.overall_tip) {
    const tipDiv = document.createElement('div');
    tipDiv.style.cssText = 'grid-column:1/-1;text-align:center;padding:1.5rem;background:var(--rose-light);color:var(--text-dark);border-radius:12px;margin-top:1rem;border:1px dashed var(--rose);';
    tipDiv.innerHTML = '<strong>Style Tip:</strong> ' + data.overall_tip;
    resultsGrid.appendChild(tipDiv);
  }
}

// -- Helpers -----------------------------------------------
function extractColor(text) {
  if (!text) return '#E8A0B4';
  const hex = text.match(/#[0-9A-Fa-f]{6}/);
  if (hex) return hex[0];
  const map = {
    'pink': '#F4A7B9', 'rose': '#E8839A', 'nude': '#D4A598',
    'red': '#C0392B', 'berry': '#8E2157', 'coral': '#E8735A',
    'peach': '#FFCBA4', 'brown': '#8B5E3C', 'mauve': '#C4879A',
    'plum': '#6B3A5A', 'gold': '#C9A96E', 'bronze': '#CD7F32',
    'champagne': '#F5E6C8', 'beige': '#E8D5B7', 'taupe': '#8B7B6B',
    'black': '#2C2C2C', 'white': '#F5F5F5', 'silver': '#C0C0C0',
    'copper': '#B87333', 'orange': '#E67E22', 'yellow': '#F4D03F',
    'green': '#27AE60', 'purple': '#8E44AD', 'blue': '#2980B9',
    'ivory': '#FFFFF0', 'caramel': '#C68642', 'terracotta': '#C0724A',
    'maroon': '#800000', 'mustard': '#E1AD01', 'emerald': '#50C878',
    'burgundy': '#800020', 'teal': '#008080', 'rust': '#B7410E'
  };
  const lower = text.toLowerCase();
  for (const k in map) {
    if (lower.indexOf(k) !== -1) return map[k];
  }
  return '#E8A0B4';
}

function capitalize(str) {
  if (!str) return '';
  return str.replace(/_/g, ' ').replace(/\b\w/g, function(c) { return c.toUpperCase(); });
}
