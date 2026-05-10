const {
  useEffect,
  useMemo,
  useState
} = React;
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@400;500;600;700&family=Caveat:wght@700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --amber: #E8A838;
    --amber-soft: #FFF3D6;
    --terra: #C4622D;
    --forest: #315F2B;
    --forest-soft: #E7F3E3;
    --navy: #1B1714;
    --cream: #FAF6EE;
    --paper: #FFFFFF;
    --line: rgba(27, 23, 20, 0.08);
    --text: #1A1410;
    --muted: #8A796A;
    --danger: #C53030;
    --radius: 18px;
    --shadow: 0 14px 40px rgba(26, 20, 16, 0.08);
  }

  html, body, #root { height: 100%; background: var(--cream); }
  body {
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
    -webkit-font-smoothing: antialiased;
  }

  button, input, textarea, select { font: inherit; }

  .app-shell {
    min-height: 100%;
    display: flex;
    background:
      radial-gradient(circle at top left, rgba(232,168,56,0.15), transparent 28%),
      radial-gradient(circle at bottom right, rgba(196,98,45,0.12), transparent 24%),
      var(--cream);
  }

  .sidebar {
    width: 248px;
    flex-shrink: 0;
    background: var(--navy);
    color: white;
    display: flex;
    flex-direction: column;
    padding: 28px 0;
  }

  .sidebar-logo {
    padding: 0 24px 24px;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .sidebar-logo-text {
    font-family: 'Caveat', cursive;
    font-size: 30px;
    color: var(--amber);
  }
  .sidebar-logo-sub {
    font-size: 11px;
    letter-spacing: 1.6px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.42);
  }

  .sidebar-nav {
    flex: 1;
    padding: 18px 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 24px;
    cursor: pointer;
    color: rgba(255,255,255,0.58);
    border-left: 3px solid transparent;
    transition: 0.2s ease;
  }
  .nav-item:hover { color: rgba(255,255,255,0.92); background: rgba(255,255,255,0.04); }
  .nav-item.active {
    color: var(--amber);
    border-left-color: var(--amber);
    background: rgba(232,168,56,0.08);
  }
  .nav-icon { width: 22px; text-align: center; }

  .sidebar-user {
    padding: 20px 24px 0;
    border-top: 1px solid rgba(255,255,255,0.08);
    display: flex;
    gap: 12px;
    align-items: center;
  }
  .user-avatar {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, var(--amber), var(--terra));
    color: white;
    font-weight: 700;
  }
  .user-name { font-weight: 600; font-size: 14px; color: rgba(255,255,255,0.92); }
  .user-email { font-size: 12px; color: rgba(255,255,255,0.45); }

  .main-content {
    flex: 1;
    overflow-y: auto;
    padding: 36px 40px 48px;
  }
  .page { display: flex; flex-direction: column; gap: 24px; }
  .page-header { display: flex; justify-content: space-between; gap: 18px; align-items: flex-start; }
  .page-title { font-family: 'Playfair Display', serif; font-size: 34px; line-height: 1.1; }
  .page-subtitle { margin-top: 6px; font-size: 15px; color: var(--muted); }

  .card, .panel, .stat-card, .city-card, .note-card, .community-card, .invoice-card {
    background: var(--paper);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    border: 1px solid rgba(27, 23, 20, 0.04);
  }
  .card, .panel, .invoice-card { padding: 22px; }

  .auth-screen {
    min-height: 100%;
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
  }
  .auth-left {
    background: linear-gradient(180deg, #201814, #15110F);
    color: white;
    padding: 64px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .auth-title {
    font-family: 'Playfair Display', serif;
    font-size: 54px;
    line-height: 1.05;
  }
  .auth-title em { color: var(--amber); font-style: italic; }
  .auth-copy {
    margin-top: 18px;
    max-width: 420px;
    color: rgba(255,255,255,0.64);
    line-height: 1.7;
  }
  .dest-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 34px; }
  .dest-chip {
    padding: 8px 14px;
    border-radius: 999px;
    border: 1px solid rgba(255,255,255,0.12);
    color: rgba(255,255,255,0.74);
    font-size: 13px;
  }
  .auth-right {
    padding: 54px 60px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .auth-box {
    width: min(100%, 520px);
    background: rgba(255,255,255,0.8);
    border-radius: 24px;
    padding: 30px;
    box-shadow: 0 18px 50px rgba(26,20,16,0.08);
    backdrop-filter: blur(14px);
  }
  .auth-logo {
    font-family: 'Caveat', cursive;
    font-size: 30px;
    color: var(--amber);
    margin-bottom: 16px;
  }
  .auth-form-title {
    font-family: 'Playfair Display', serif;
    font-size: 30px;
  }
  .auth-form-sub {
    color: var(--muted);
    font-size: 14px;
    margin: 8px 0 22px;
  }
  .tab-switcher {
    display: inline-flex;
    background: rgba(0,0,0,0.04);
    padding: 4px;
    border-radius: 12px;
    margin-bottom: 20px;
  }
  .tab-btn {
    padding: 8px 18px;
    border: none;
    border-radius: 10px;
    background: transparent;
    cursor: pointer;
    color: var(--muted);
  }
  .tab-btn.active {
    background: var(--paper);
    color: var(--text);
    box-shadow: 0 6px 16px rgba(26,20,16,0.06);
  }

  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .form-group { margin-bottom: 14px; }
  .form-label {
    display: block;
    margin-bottom: 8px;
    font-size: 13px;
    font-weight: 600;
    color: var(--muted);
  }
  .form-input, .search-input, .form-select {
    width: 100%;
    padding: 12px 14px;
    border-radius: 12px;
    border: 1px solid rgba(27, 23, 20, 0.14);
    background: white;
    color: var(--text);
    outline: none;
  }
  .form-input:focus, .search-input:focus, .form-select:focus {
    border-color: rgba(232,168,56,0.82);
    box-shadow: 0 0 0 3px rgba(232,168,56,0.12);
  }

  .btn {
    border: none;
    border-radius: 12px;
    padding: 12px 16px;
    cursor: pointer;
    transition: 0.2s ease;
    font-weight: 600;
  }
  .btn:hover { transform: translateY(-1px); }
  .btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
  .btn-primary { background: linear-gradient(135deg, var(--amber), var(--terra)); color: white; }
  .btn-dark { background: var(--navy); color: white; }
  .btn-outline { background: white; color: var(--text); border: 1px solid rgba(27, 23, 20, 0.12); }
  .btn-ghost { background: transparent; color: var(--terra); }
  .btn-danger { background: rgba(197,48,48,0.08); color: var(--danger); border: 1px solid rgba(197,48,48,0.14); }
  .btn-sm { padding: 9px 12px; font-size: 13px; }
  .btn-lg { width: 100%; }

  .error-text, .success-text {
    margin: 10px 0 14px;
    font-size: 13px;
    border-radius: 10px;
    padding: 10px 12px;
  }
  .error-text { background: rgba(197,48,48,0.08); color: var(--danger); }
  .success-text { background: rgba(49,95,43,0.1); color: var(--forest); }

  .stats-row, .three-grid, .two-grid {
    display: grid;
    gap: 18px;
  }
  .stats-row { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .two-grid { grid-template-columns: 1.2fr 0.8fr; }
  .three-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }

  .stat-card { padding: 20px; }
  .stat-value {
    margin-top: 8px;
    font-family: 'Playfair Display', serif;
    font-size: 30px;
  }
  .stat-label { margin-top: 6px; font-size: 13px; color: var(--muted); }

  .section-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: 24px;
  }

  .trips-grid, .city-grid, .community-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 18px;
  }

  .trip-card, .city-card, .community-card {
    overflow: hidden;
  }
  .trip-cover, .city-cover {
    height: 140px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 56px;
  }
  .trip-body, .city-body, .community-body { padding: 18px; }
  .trip-name, .city-name {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
  }
  .trip-meta, .city-meta, .meta-row {
    margin-top: 8px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    color: var(--muted);
    font-size: 13px;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
  }
  .badge-amber { background: var(--amber-soft); color: #8B5A18; }
  .badge-green { background: var(--forest-soft); color: var(--forest); }
  .badge-blue { background: #E8F0FF; color: #2756A8; }

  .search-bar-wrap {
    position: relative;
  }
  .search-input { padding-left: 42px; }
  .search-icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--muted);
  }
  .tag-filter { display: flex; gap: 8px; flex-wrap: wrap; }
  .tag {
    padding: 8px 12px;
    border-radius: 999px;
    background: white;
    border: 1px solid rgba(27, 23, 20, 0.1);
    color: var(--muted);
    cursor: pointer;
    font-size: 13px;
  }
  .tag.active { background: var(--amber-soft); color: #8B5A18; border-color: rgba(232,168,56,0.35); }

  .stop-card {
    padding: 18px;
    border-radius: var(--radius);
    background: white;
    border: 1px solid rgba(27, 23, 20, 0.06);
    box-shadow: var(--shadow);
  }
  .stop-title {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
  }
  .activity-row, .invoice-row, .note-row, .check-row {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid var(--line);
  }
  .activity-row:last-child, .invoice-row:last-child, .note-row:last-child, .check-row:last-child { border-bottom: none; }

  .progress {
    width: 100%;
    height: 10px;
    border-radius: 999px;
    overflow: hidden;
    background: rgba(27,23,20,0.08);
  }
  .progress > span {
    display: block;
    height: 100%;
    background: linear-gradient(90deg, var(--amber), var(--terra));
  }

  .empty-state {
    padding: 40px 28px;
    text-align: center;
    background: white;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
  }
  .empty-state-icon { font-size: 42px; margin-bottom: 12px; }
  .empty-state-title { font-family: 'Playfair Display', serif; font-size: 26px; }
  .empty-state-text { margin-top: 8px; color: var(--muted); }

  .invoice-hero {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 18px;
  }
  .total-line {
    display: flex;
    justify-content: space-between;
    gap: 14px;
    padding: 9px 0;
    border-bottom: 1px solid var(--line);
  }
  .total-line:last-child { border-bottom: none; }

  @media (max-width: 1100px) {
    .stats-row, .two-grid, .three-grid, .invoice-hero { grid-template-columns: 1fr 1fr; }
    .auth-screen { grid-template-columns: 1fr; }
  }
  @media (max-width: 780px) {
    .app-shell { flex-direction: column; }
    .sidebar { width: 100%; }
    .main-content { padding: 24px 18px 36px; }
    .stats-row, .two-grid, .three-grid, .invoice-hero, .form-grid { grid-template-columns: 1fr; }
    .auth-left, .auth-right { padding: 28px 18px; }
  }
`;
const STORAGE_KEYS = {
  users: "traveloop.india.users",
  session: "traveloop.india.session",
  trips: "traveloop.india.trips"
};
const formatCurrency = value => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
}).format(Number(value) || 0);
const uid = () => Math.random().toString(36).slice(2, 10);
const fmtDate = value => value ? new Date(value).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric"
}) : "--";
const diffDays = (a, b) => {
  if (!a || !b) return 0;
  return Math.max(1, Math.ceil((new Date(b) - new Date(a)) / 86400000));
};
const totalBudget = stops => stops.reduce((sum, stop) => {
  const stay = (stop.stayPerNight || 0) * (stop.nights || 1);
  const activities = (stop.activities || []).reduce((acc, item) => acc + (item.cost || 0), 0);
  return sum + stay + activities;
}, 0);
const canUseStorage = () => typeof window !== "undefined" && !!window.localStorage;
const readStorage = (key, fallback) => {
  if (!canUseStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const writeStorage = (key, value) => {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
};
const CITIES = [{
  id: 1,
  name: "Jaipur",
  country: "India",
  emoji: "🏰",
  cost: "mid",
  popularity: 96,
  color: "#F7D7A3"
}, {
  id: 2,
  name: "Varanasi",
  country: "India",
  emoji: "🛕",
  cost: "mid",
  popularity: 94,
  color: "#F9C7AE"
}, {
  id: 3,
  name: "Goa",
  country: "India",
  emoji: "🏖️",
  cost: "mid",
  popularity: 95,
  color: "#BFE9DE"
}, {
  id: 4,
  name: "Mumbai",
  country: "India",
  emoji: "🌆",
  cost: "high",
  popularity: 97,
  color: "#CBD8F4"
}, {
  id: 5,
  name: "Delhi",
  country: "India",
  emoji: "🏛️",
  cost: "high",
  popularity: 93,
  color: "#E5D7CC"
}, {
  id: 6,
  name: "Udaipur",
  country: "India",
  emoji: "🛶",
  cost: "mid",
  popularity: 91,
  color: "#D8E5F8"
}, {
  id: 7,
  name: "Rishikesh",
  country: "India",
  emoji: "🌄",
  cost: "low",
  popularity: 89,
  color: "#D7F0C2"
}, {
  id: 8,
  name: "Kochi",
  country: "India",
  emoji: "⛵",
  cost: "low",
  popularity: 88,
  color: "#D3EEF7"
}, {
  id: 9,
  name: "Shillong",
  country: "India",
  emoji: "⛰️",
  cost: "mid",
  popularity: 87,
  color: "#E6DAF7"
}, {
  id: 10,
  name: "Srinagar",
  country: "India",
  emoji: "🏞️",
  cost: "high",
  popularity: 90,
  color: "#D8ECFF"
}, {
  id: 11,
  name: "Mysuru",
  country: "India",
  emoji: "🏯",
  cost: "mid",
  popularity: 86,
  color: "#F8D9D7"
}, {
  id: 12,
  name: "Puducherry",
  country: "India",
  emoji: "🌊",
  cost: "low",
  popularity: 85,
  color: "#E0F0D8"
}];
const ACTIVITIES_DB = {
  Jaipur: [{
    name: "Amber Fort Visit",
    type: "sightseeing",
    cost: 800,
    duration: "3h",
    icon: "🏰"
  }, {
    name: "City Palace Walk",
    type: "culture",
    cost: 700,
    duration: "2h",
    icon: "🏛️"
  }, {
    name: "Johari Bazaar Food Trail",
    type: "food",
    cost: 1200,
    duration: "3h",
    icon: "🍽️"
  }, {
    name: "Block Printing Workshop",
    type: "culture",
    cost: 1500,
    duration: "2h",
    icon: "🎨"
  }],
  Varanasi: [{
    name: "Sunrise Ghat Boat Ride",
    type: "culture",
    cost: 900,
    duration: "2h",
    icon: "⛵"
  }, {
    name: "Kashi Corridor Visit",
    type: "sightseeing",
    cost: 0,
    duration: "2h",
    icon: "🛕"
  }, {
    name: "Old City Street Food Walk",
    type: "food",
    cost: 1000,
    duration: "3h",
    icon: "🍢"
  }, {
    name: "Evening Ganga Aarti",
    type: "culture",
    cost: 300,
    duration: "2h",
    icon: "✨"
  }],
  Goa: [{
    name: "North Goa Beach Circuit",
    type: "leisure",
    cost: 1500,
    duration: "5h",
    icon: "🏖️"
  }, {
    name: "Fontainhas Heritage Walk",
    type: "culture",
    cost: 700,
    duration: "2h",
    icon: "🏘️"
  }, {
    name: "Spice Plantation Lunch Tour",
    type: "food",
    cost: 1800,
    duration: "4h",
    icon: "🌿"
  }, {
    name: "Sunset Cruise on Mandovi",
    type: "leisure",
    cost: 1200,
    duration: "2h",
    icon: "⛵"
  }],
  Mumbai: [{
    name: "Gateway & Colaba Walk",
    type: "sightseeing",
    cost: 600,
    duration: "3h",
    icon: "🌆"
  }, {
    name: "Kala Ghoda Gallery Hop",
    type: "culture",
    cost: 900,
    duration: "3h",
    icon: "🎨"
  }, {
    name: "Street Food Crawl",
    type: "food",
    cost: 1200,
    duration: "3h",
    icon: "🍽️"
  }, {
    name: "Marine Drive Sunset",
    type: "leisure",
    cost: 0,
    duration: "2h",
    icon: "🌅"
  }],
  Delhi: [{
    name: "Humayun's Tomb Visit",
    type: "culture",
    cost: 600,
    duration: "2h",
    icon: "🏛️"
  }, {
    name: "Old Delhi Food Walk",
    type: "food",
    cost: 1300,
    duration: "3h",
    icon: "🍢"
  }, {
    name: "Lodhi Garden Morning Trail",
    type: "nature",
    cost: 0,
    duration: "2h",
    icon: "🌿"
  }, {
    name: "Dilli Haat Craft Stop",
    type: "leisure",
    cost: 250,
    duration: "2h",
    icon: "🛍️"
  }],
  default: [{
    name: "Heritage City Walk",
    type: "sightseeing",
    cost: 600,
    duration: "3h",
    icon: "🚶"
  }, {
    name: "Local Food Trail",
    type: "food",
    cost: 1000,
    duration: "3h",
    icon: "🍽️"
  }, {
    name: "Museum or Palace Visit",
    type: "culture",
    cost: 500,
    duration: "2h",
    icon: "🏛️"
  }, {
    name: "Scenic Day Excursion",
    type: "nature",
    cost: 1800,
    duration: "8h",
    icon: "🌿"
  }]
};
const PACKING_DEFAULTS = {
  "Clothing": ["T-shirts (5x)", "Pants / Jeans (2x)", "Light ethnic wear", "Walking shoes"],
  "Documents": ["ID proof", "Hotel confirmations", "Train / flight tickets", "Emergency contacts"],
  "Health": ["Prescription meds", "Sunscreen", "Hand sanitiser", "Basic first-aid kit"],
  "Electronics": ["Phone + charger", "Power bank", "Earphones", "Travel adapter"]
};
const COMMUNITY_POSTS = [{
  id: "c1",
  user: "Aarav M.",
  avatar: "A",
  trip: "Rajasthan Heritage Loop",
  desc: "Eight days across Jaipur, Jodhpur, and Udaipur with palace stays and food stops.",
  cities: ["Jaipur", "Jodhpur", "Udaipur"],
  days: 8,
  budget: 42000,
  likes: 42,
  comments: 8,
  shared: "3 days ago"
}, {
  id: "c2",
  user: "Priya K.",
  avatar: "P",
  trip: "North India Spiritual Trail",
  desc: "A slow route through Varanasi, Rishikesh, and Haridwar with sunrise rituals and local cafés.",
  cities: ["Varanasi", "Rishikesh", "Haridwar"],
  days: 10,
  budget: 36000,
  likes: 67,
  comments: 19,
  shared: "1 week ago"
}, {
  id: "c3",
  user: "Neeraj T.",
  avatar: "N",
  trip: "Coastal India Escape",
  desc: "Goa and Kochi packed into one relaxed sea-facing itinerary with ferries and spice gardens.",
  cities: ["Goa", "Kochi"],
  days: 7,
  budget: 31000,
  likes: 53,
  comments: 11,
  shared: "2 weeks ago"
}, {
  id: "c4",
  user: "Sana R.",
  avatar: "S",
  trip: "Kashmir Summer Route",
  desc: "Srinagar with short valley escapes, houseboat nights, and a balanced photography budget.",
  cities: ["Srinagar", "Gulmarg", "Pahalgam"],
  days: 6,
  budget: 47000,
  likes: 39,
  comments: 7,
  shared: "3 weeks ago"
}];
const createChecklist = () => Object.fromEntries(Object.entries(PACKING_DEFAULTS).map(([category, items]) => [category, Object.fromEntries(items.map(item => [item, false]))]));
const createDefaultTrips = () => [{
  id: "t1",
  name: "Rajasthan & Ganga Trail",
  description: "A cultural route through Jaipur, Varanasi, and Delhi",
  startDate: "2026-07-01",
  endDate: "2026-07-10",
  colorIndex: 0,
  emoji: "🕌",
  stops: [{
    id: "s1",
    city: "Jaipur",
    country: "India",
    emoji: "🏰",
    nights: 3,
    stayPerNight: 4200,
    activities: [{
      name: "Amber Fort Visit",
      cost: 800,
      icon: "🏰"
    }, {
      name: "Johari Bazaar Food Trail",
      cost: 1200,
      icon: "🍽️"
    }]
  }, {
    id: "s2",
    city: "Varanasi",
    country: "India",
    emoji: "🛕",
    nights: 2,
    stayPerNight: 3600,
    activities: [{
      name: "Sunrise Ghat Boat Ride",
      cost: 900,
      icon: "⛵"
    }, {
      name: "Evening Ganga Aarti",
      cost: 300,
      icon: "✨"
    }]
  }, {
    id: "s3",
    city: "Delhi",
    country: "India",
    emoji: "🏛️",
    nights: 3,
    stayPerNight: 4800,
    activities: [{
      name: "Old Delhi Food Walk",
      cost: 1300,
      icon: "🍢"
    }, {
      name: "Humayun's Tomb Visit",
      cost: 600,
      icon: "🏛️"
    }]
  }],
  notes: [{
    id: "n1",
    text: "Book the Jaipur fort slots early and keep one sunrise open for the Varanasi ghats.",
    date: new Date().toISOString()
  }],
  checklist: createChecklist(),
  shared: true
}];
const mockAiReply = topic => {
  const text = (topic || "").toLowerCase();
  if (text.includes("goa")) return "Keep your Goa stays split between the north and south if you want both nightlife and slower beach mornings.";
  if (text.includes("varanasi")) return "For Varanasi, keep one sunrise free for the ghats and one evening free for the aarti. That gives the city space to breathe.";
  if (text.includes("food")) return "Plan one focused food trail rather than many random stops. You’ll spend less and still cover the signature dishes well.";
  return "Build your route around one anchor activity per day, then fill the gaps with nearby local food and flexible evening walks.";
};
function AuthScreen({
  onAuth,
  onResetPassword
}) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    country: "India",
    additionalInfo: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const submit = () => {
    setError("");
    setSuccess("");
    if (!form.email || !form.password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (tab === "signup" && !form.firstName) {
      setError("Please enter your first name.");
      return;
    }
    if (tab === "signup" && form.password.length < 6) {
      setError("Please use at least 6 characters for the password.");
      return;
    }
    const result = onAuth({
      ...form,
      mode: tab
    });
    if (!result.ok) setError(result.message);
  };
  const resetPassword = () => {
    setError("");
    setSuccess("");
    if (!form.email) {
      setError("Enter your email first so we know which account to update.");
      return;
    }
    const nextPassword = window.prompt("Enter your new password");
    if (!nextPassword) return;
    if (nextPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    const result = onResetPassword(form.email, nextPassword);
    if (result.ok) setSuccess("Password updated. Sign in with your new password.");else setError(result.message);
  };
  return React.createElement(React.Fragment, null, React.createElement("style", null, CSS), React.createElement("div", {
    className: "auth-screen"
  }, React.createElement("div", {
    className: "auth-left"
  }, React.createElement("div", {
    className: "auth-title"
  }, "Plan Indian trips that ", React.createElement("em", null, "feel like you.")), React.createElement("div", {
    className: "auth-copy"
  }, "Build personalized multi-city itineraries, track your budget in INR, save notes, and compare routes across India in one place."), React.createElement("div", {
    className: "dest-chips"
  }, ["🏰 Jaipur", "🛕 Varanasi", "🏖️ Goa", "🌆 Mumbai", "🏛️ Delhi", "🛶 Udaipur"].map(item => React.createElement("div", {
    key: item,
    className: "dest-chip"
  }, item)))), React.createElement("div", {
    className: "auth-right"
  }, React.createElement("div", {
    className: "auth-box"
  }, React.createElement("div", {
    className: "auth-logo"
  }, "\u2708 Traveloop"), React.createElement("div", {
    className: "auth-form-title"
  }, tab === "login" ? "Welcome back" : "Create your account"), React.createElement("div", {
    className: "auth-form-sub"
  }, tab === "login" ? "Sign in to manage your Indian travel plans" : "Register and start building your next route"), React.createElement("div", {
    className: "tab-switcher"
  }, React.createElement("button", {
    className: `tab-btn ${tab === "login" ? "active" : ""}`,
    onClick: () => {
      setTab("login");
      setError("");
      setSuccess("");
    }
  }, "Sign In"), React.createElement("button", {
    className: `tab-btn ${tab === "signup" ? "active" : ""}`,
    onClick: () => {
      setTab("signup");
      setError("");
      setSuccess("");
    }
  }, "Register")), tab === "signup" ? React.createElement(React.Fragment, null, React.createElement("div", {
    className: "form-grid"
  }, React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "First Name *"), React.createElement("input", {
    className: "form-input",
    value: form.firstName,
    onChange: e => setForm({
      ...form,
      firstName: e.target.value
    })
  })), React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "Last Name"), React.createElement("input", {
    className: "form-input",
    value: form.lastName,
    onChange: e => setForm({
      ...form,
      lastName: e.target.value
    })
  }))), React.createElement("div", {
    className: "form-grid"
  }, React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "Email *"), React.createElement("input", {
    className: "form-input",
    type: "email",
    value: form.email,
    onChange: e => setForm({
      ...form,
      email: e.target.value
    })
  })), React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "Phone Number"), React.createElement("input", {
    className: "form-input",
    value: form.phone,
    onChange: e => setForm({
      ...form,
      phone: e.target.value
    })
  }))), React.createElement("div", {
    className: "form-grid"
  }, React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "City"), React.createElement("input", {
    className: "form-input",
    placeholder: "Jaipur",
    value: form.city,
    onChange: e => setForm({
      ...form,
      city: e.target.value
    })
  })), React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "Country"), React.createElement("input", {
    className: "form-input",
    value: form.country,
    onChange: e => setForm({
      ...form,
      country: e.target.value
    })
  }))), React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "Additional Information"), React.createElement("textarea", {
    className: "form-input",
    style: {
      minHeight: 78
    },
    value: form.additionalInfo,
    onChange: e => setForm({
      ...form,
      additionalInfo: e.target.value
    })
  }))) : null, React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "Password *"), React.createElement("input", {
    className: "form-input",
    type: "password",
    value: form.password,
    onChange: e => setForm({
      ...form,
      password: e.target.value
    })
  })), error ? React.createElement("div", {
    className: "error-text"
  }, error) : null, success ? React.createElement("div", {
    className: "success-text"
  }, success) : null, React.createElement("button", {
    className: "btn btn-dark btn-lg",
    onClick: submit
  }, tab === "login" ? "Sign In →" : "Register →"), tab === "login" ? React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: 16
    }
  }, React.createElement("span", {
    style: {
      cursor: "pointer",
      color: "var(--muted)",
      textDecoration: "underline"
    },
    onClick: resetPassword
  }, "Forgot password?")) : null))));
}
function TripCard({
  trip,
  onOpen
}) {
  const cover = CITIES.find(city => city.name === trip.stops?.[0]?.city)?.color || "#F6E8CE";
  return React.createElement("div", {
    className: "trip-card card"
  }, React.createElement("div", {
    className: "trip-cover",
    style: {
      background: cover
    }
  }, trip.emoji), React.createElement("div", {
    className: "trip-body"
  }, React.createElement("div", {
    className: "trip-name"
  }, trip.name), React.createElement("div", {
    className: "trip-meta"
  }, React.createElement("span", null, fmtDate(trip.startDate)), React.createElement("span", null, diffDays(trip.startDate, trip.endDate), " days")), React.createElement("div", {
    className: "meta-row"
  }, React.createElement("span", {
    className: "badge badge-amber"
  }, "\uD83C\uDFD9\uFE0F ", trip.stops.length, " cities"), React.createElement("span", {
    className: "badge badge-green"
  }, formatCurrency(totalBudget(trip.stops)))), React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: onOpen
  }, "View itinerary"))));
}
function Dashboard({
  trips,
  user,
  setPage,
  setSelectedTrip
}) {
  const totalSpend = trips.reduce((sum, trip) => sum + totalBudget(trip.stops), 0);
  const totalCities = trips.reduce((sum, trip) => sum + trip.stops.length, 0);
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "Good day, ", React.createElement("em", {
    style: {
      color: "var(--terra)",
      fontStyle: "italic"
    }
  }, user.name.split(" ")[0]), " \uD83D\uDC4B"), React.createElement("div", {
    className: "page-subtitle"
  }, "Your India travel overview is ready.")), React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => setPage("my-trips")
  }, "+ Plan New Trip")), React.createElement("div", {
    className: "stats-row"
  }, [{
    label: "Total Trips",
    value: trips.length,
    icon: "🗺️"
  }, {
    label: "Cities Planned",
    value: totalCities,
    icon: "🏛️"
  }, {
    label: "Shared Itineraries",
    value: trips.filter(trip => trip.shared).length,
    icon: "🌐"
  }, {
    label: "Est. Budget",
    value: formatCurrency(totalSpend),
    icon: "💰"
  }].map(item => React.createElement("div", {
    key: item.label,
    className: "stat-card"
  }, React.createElement("div", null, item.icon), React.createElement("div", {
    className: "stat-value"
  }, item.value), React.createElement("div", {
    className: "stat-label"
  }, item.label)))), React.createElement("div", {
    className: "section-heading"
  }, React.createElement("div", {
    className: "section-title"
  }, "Your Trips"), React.createElement("button", {
    className: "btn btn-ghost",
    onClick: () => setPage("my-trips")
  }, "View all")), React.createElement("div", {
    className: "trips-grid"
  }, trips.map(trip => React.createElement(TripCard, {
    key: trip.id,
    trip: trip,
    onOpen: () => {
      setSelectedTrip(trip.id);
      setPage("itinerary");
    }
  }))));
}
function MyTrips({
  trips,
  setTrips,
  setPage,
  setSelectedTrip,
  onDelete
}) {
  const [form, setForm] = useState({
    name: "",
    startDate: "",
    endDate: "",
    description: "",
    emoji: "🧳"
  });
  const createTrip = () => {
    if (!form.name) return;
    const trip = {
      id: uid(),
      name: form.name,
      description: form.description,
      startDate: form.startDate,
      endDate: form.endDate,
      colorIndex: 0,
      emoji: form.emoji,
      stops: [],
      notes: [],
      checklist: createChecklist(),
      shared: false
    };
    setTrips(prev => [trip, ...prev]);
    setSelectedTrip(trip.id);
    setPage("itinerary");
    setForm({
      name: "",
      startDate: "",
      endDate: "",
      description: "",
      emoji: "🧳"
    });
  };
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "My Trips"), React.createElement("div", {
    className: "page-subtitle"
  }, "Create, open, or remove your planned India routes."))), React.createElement("div", {
    className: "two-grid"
  }, React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "section-title"
  }, "Create a trip"), React.createElement("div", {
    className: "page-subtitle"
  }, "Start with a name, dates, and a short travel brief."), React.createElement("div", {
    className: "form-group",
    style: {
      marginTop: 16
    }
  }, React.createElement("label", {
    className: "form-label"
  }, "Trip Name"), React.createElement("input", {
    className: "form-input",
    value: form.name,
    onChange: e => setForm({
      ...form,
      name: e.target.value
    })
  })), React.createElement("div", {
    className: "form-grid"
  }, React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "Start Date"), React.createElement("input", {
    className: "form-input",
    type: "date",
    value: form.startDate,
    onChange: e => setForm({
      ...form,
      startDate: e.target.value
    })
  })), React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "End Date"), React.createElement("input", {
    className: "form-input",
    type: "date",
    value: form.endDate,
    onChange: e => setForm({
      ...form,
      endDate: e.target.value
    })
  }))), React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "Description"), React.createElement("textarea", {
    className: "form-input",
    style: {
      minHeight: 88
    },
    value: form.description,
    onChange: e => setForm({
      ...form,
      description: e.target.value
    })
  })), React.createElement("button", {
    className: "btn btn-primary",
    onClick: createTrip
  }, "Create Trip")), React.createElement("div", {
    className: "trips-grid"
  }, trips.map(trip => React.createElement("div", {
    key: trip.id,
    className: "card"
  }, React.createElement("div", {
    className: "trip-name"
  }, trip.emoji, " ", trip.name), React.createElement("div", {
    className: "trip-meta"
  }, React.createElement("span", null, fmtDate(trip.startDate), " \u2192 ", fmtDate(trip.endDate)), React.createElement("span", null, formatCurrency(totalBudget(trip.stops)))), React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 16
    }
  }, React.createElement("button", {
    className: "btn btn-outline btn-sm",
    onClick: () => {
      setSelectedTrip(trip.id);
      setPage("itinerary");
    }
  }, "Open"), React.createElement("button", {
    className: "btn btn-danger btn-sm",
    onClick: () => onDelete(trip.id)
  }, "Delete")))))));
}
function ItineraryBuilder({
  trip,
  trips,
  setSelectedTrip,
  saveTrip
}) {
  const [stopForm, setStopForm] = useState({
    city: "",
    nights: 2
  });
  if (!trip) {
    return React.createElement("div", {
      className: "empty-state"
    }, React.createElement("div", {
      className: "empty-state-icon"
    }, "\uD83D\uDCC5"), React.createElement("div", {
      className: "empty-state-title"
    }, "No trip selected"), React.createElement("div", {
      className: "empty-state-text"
    }, "Choose a trip to start building the itinerary."));
  }
  const addStop = () => {
    const city = CITIES.find(item => item.name === stopForm.city);
    if (!city) return;
    const stayPerNight = city.cost === "high" ? 5200 : city.cost === "mid" ? 3800 : 2400;
    const activities = (ACTIVITIES_DB[city.name] || ACTIVITIES_DB.default).slice(0, 2);
    saveTrip({
      ...trip,
      stops: [...trip.stops, {
        id: uid(),
        city: city.name,
        country: city.country,
        emoji: city.emoji,
        nights: Number(stopForm.nights) || 2,
        stayPerNight,
        activities
      }]
    });
    setStopForm({
      city: "",
      nights: 2
    });
  };
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, trip.emoji, " ", trip.name), React.createElement("div", {
    className: "page-subtitle"
  }, fmtDate(trip.startDate), " \u2192 ", fmtDate(trip.endDate), " \xB7 ", trip.stops.length, " cities"))), React.createElement("div", {
    className: "two-grid"
  }, React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "section-title"
  }, "Add a stop"), React.createElement("div", {
    className: "form-grid",
    style: {
      marginTop: 16
    }
  }, React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "City"), React.createElement("select", {
    className: "form-select",
    value: stopForm.city,
    onChange: e => setStopForm({
      ...stopForm,
      city: e.target.value
    })
  }, React.createElement("option", {
    value: ""
  }, "Choose a city"), CITIES.map(city => React.createElement("option", {
    key: city.id,
    value: city.name
  }, city.name)))), React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "Nights"), React.createElement("input", {
    className: "form-input",
    type: "number",
    min: "1",
    value: stopForm.nights,
    onChange: e => setStopForm({
      ...stopForm,
      nights: e.target.value
    })
  }))), React.createElement("button", {
    className: "btn btn-primary",
    onClick: addStop,
    disabled: !stopForm.city
  }, "Add Stop"), trips.length > 1 ? React.createElement("div", {
    style: {
      marginTop: 22
    }
  }, React.createElement("div", {
    className: "form-label"
  }, "Switch Trip"), React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap"
    }
  }, trips.map(item => React.createElement("button", {
    key: item.id,
    className: "btn btn-outline btn-sm",
    onClick: () => setSelectedTrip(item.id)
  }, item.emoji, " ", item.name)))) : null), React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, trip.stops.length === 0 ? React.createElement("div", {
    className: "empty-state"
  }, React.createElement("div", {
    className: "empty-state-icon"
  }, "\uD83E\uDDED"), React.createElement("div", {
    className: "empty-state-title"
  }, "No stops yet"), React.createElement("div", {
    className: "empty-state-text"
  }, "Add Indian cities to start shaping this route.")) : trip.stops.map(stop => React.createElement("div", {
    key: stop.id,
    className: "stop-card"
  }, React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      gap: 12
    }
  }, React.createElement("div", null, React.createElement("div", {
    className: "stop-title"
  }, stop.emoji, " ", stop.city), React.createElement("div", {
    className: "page-subtitle"
  }, stop.nights, " nights \xB7 ", formatCurrency(stop.stayPerNight), "/night")), React.createElement("div", {
    style: {
      fontWeight: 700,
      color: "var(--forest)"
    }
  }, formatCurrency(stop.stayPerNight * stop.nights + stop.activities.reduce((sum, a) => sum + a.cost, 0)))), React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, (stop.activities || []).map((activity, index) => React.createElement("div", {
    key: index,
    className: "activity-row"
  }, React.createElement("div", null, activity.icon, " ", activity.name), React.createElement("div", null, formatCurrency(activity.cost))))))))));
}
function CitySearch({
  trip,
  saveTrip
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [aiQuery, setAiQuery] = useState("");
  const [aiResult, setAiResult] = useState("");
  const filtered = CITIES.filter(city => {
    const match = city.name.toLowerCase().includes(query.toLowerCase()) || city.country.toLowerCase().includes(query.toLowerCase());
    return filter === "all" ? match : match && city.cost === filter;
  });
  const addToTrip = city => {
    if (!trip || !saveTrip) return;
    if (trip.stops.some(stop => stop.city === city.name)) return;
    const stayPerNight = city.cost === "high" ? 5200 : city.cost === "mid" ? 3800 : 2400;
    saveTrip({
      ...trip,
      stops: [...trip.stops, {
        id: uid(),
        city: city.name,
        country: city.country,
        emoji: city.emoji,
        nights: 2,
        stayPerNight,
        activities: (ACTIVITIES_DB[city.name] || ACTIVITIES_DB.default).slice(0, 2)
      }]
    });
  };
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "Explore Indian Cities"), React.createElement("div", {
    className: "page-subtitle"
  }, "Find destinations and add them to the active trip."))), React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "form-label"
  }, "Ask AI About Cities"), React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, React.createElement("input", {
    className: "form-input",
    placeholder: "e.g. best spiritual route in North India",
    value: aiQuery,
    onChange: e => setAiQuery(e.target.value)
  }), React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => setAiResult(mockAiReply(aiQuery))
  }, "Ask \u2728")), aiResult ? React.createElement("div", {
    className: "success-text"
  }, aiResult) : null), React.createElement("div", {
    className: "search-bar-wrap"
  }, React.createElement("span", {
    className: "search-icon"
  }, "\uD83D\uDD0D"), React.createElement("input", {
    className: "search-input",
    placeholder: "Search cities...",
    value: query,
    onChange: e => setQuery(e.target.value)
  })), React.createElement("div", {
    className: "tag-filter"
  }, ["all", "low", "mid", "high"].map(tag => React.createElement("div", {
    key: tag,
    className: `tag ${filter === tag ? "active" : ""}`,
    onClick: () => setFilter(tag)
  }, tag === "all" ? "All" : tag.toUpperCase()))), React.createElement("div", {
    className: "city-grid"
  }, filtered.map(city => React.createElement("div", {
    key: city.id,
    className: "city-card"
  }, React.createElement("div", {
    className: "city-cover",
    style: {
      background: city.color
    }
  }, city.emoji), React.createElement("div", {
    className: "city-body"
  }, React.createElement("div", {
    className: "city-name"
  }, city.name), React.createElement("div", {
    className: "city-meta"
  }, React.createElement("span", null, city.country), React.createElement("span", null, city.popularity, "% popular")), React.createElement("div", {
    className: "meta-row"
  }, React.createElement("span", {
    className: "badge badge-amber"
  }, city.cost)), React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: () => addToTrip(city),
    disabled: !trip
  }, "Add to trip")))))));
}
function ActivitySearch({
  trip,
  saveTrip
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const all = useMemo(() => Object.entries(ACTIVITIES_DB).flatMap(([city, activities]) => activities.map(item => ({
    ...item,
    city: city === "default" ? "Any City" : city
  }))), []);
  const filtered = all.filter(item => {
    const match = item.name.toLowerCase().includes(query.toLowerCase()) || item.city.toLowerCase().includes(query.toLowerCase());
    return filter === "all" ? match : match && item.type === filter;
  });
  const addActivity = activity => {
    if (!trip || !trip.stops.length) return;
    const target = trip.stops[0];
    saveTrip({
      ...trip,
      stops: trip.stops.map(stop => stop.id === target.id ? {
        ...stop,
        activities: [...stop.activities, activity]
      } : stop)
    });
  };
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "Activities"), React.createElement("div", {
    className: "page-subtitle"
  }, "Browse Indian experiences and add them into the current route."))), React.createElement("div", {
    className: "search-bar-wrap"
  }, React.createElement("span", {
    className: "search-icon"
  }, "\uD83D\uDD0D"), React.createElement("input", {
    className: "search-input",
    placeholder: "Search activities...",
    value: query,
    onChange: e => setQuery(e.target.value)
  })), React.createElement("div", {
    className: "tag-filter"
  }, ["all", "sightseeing", "culture", "food", "nature", "leisure"].map(tag => React.createElement("div", {
    key: tag,
    className: `tag ${filter === tag ? "active" : ""}`,
    onClick: () => setFilter(tag)
  }, tag))), React.createElement("div", {
    className: "panel"
  }, filtered.map((item, index) => React.createElement("div", {
    key: `${item.city}-${item.name}-${index}`,
    className: "activity-row"
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      fontWeight: 600
    }
  }, item.icon, " ", item.name), React.createElement("div", {
    className: "page-subtitle",
    style: {
      marginTop: 2
    }
  }, item.city, " \xB7 ", item.type, " \xB7 ", item.duration)), React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      alignItems: "center"
    }
  }, React.createElement("div", {
    style: {
      fontWeight: 700,
      color: "var(--forest)"
    }
  }, formatCurrency(item.cost)), React.createElement("button", {
    className: "btn btn-outline btn-sm",
    onClick: () => addActivity(item),
    disabled: !trip || !trip.stops.length
  }, "Add"))))));
}
function Budget({
  trip,
  trips,
  setSelectedTrip
}) {
  if (!trip) {
    return React.createElement("div", {
      className: "empty-state"
    }, React.createElement("div", {
      className: "empty-state-icon"
    }, "\uD83D\uDCB0"), React.createElement("div", {
      className: "empty-state-title"
    }, "No trip selected"), React.createElement("div", {
      className: "empty-state-text"
    }, "Choose a trip to inspect the budget."), React.createElement("div", {
      style: {
        marginTop: 14,
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        justifyContent: "center"
      }
    }, trips.map(item => React.createElement("button", {
      key: item.id,
      className: "btn btn-outline btn-sm",
      onClick: () => setSelectedTrip(item.id)
    }, item.name))));
  }
  const days = diffDays(trip.startDate, trip.endDate);
  const stay = trip.stops.reduce((sum, stop) => sum + stop.stayPerNight * stop.nights, 0);
  const acts = trip.stops.reduce((sum, stop) => sum + stop.activities.reduce((acc, item) => acc + item.cost, 0), 0);
  const meals = days * 1200;
  const transport = Math.max(1, trip.stops.length) * 2500;
  const total = stay + acts + meals + transport;
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "Budget: ", trip.name), React.createElement("div", {
    className: "page-subtitle"
  }, "Estimated cost breakdown in INR."))), React.createElement("div", {
    className: "two-grid"
  }, React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "section-title"
  }, "Trip totals"), React.createElement("div", {
    className: "stat-value",
    style: {
      marginTop: 14
    }
  }, formatCurrency(total)), React.createElement("div", {
    className: "page-subtitle"
  }, formatCurrency(Math.round(total / Math.max(days, 1))), " per day"), React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, [["Accommodation", stay], ["Activities", acts], ["Meals", meals], ["Transport", transport]].map(([label, value]) => React.createElement("div", {
    key: label,
    className: "total-line"
  }, React.createElement("span", null, label), React.createElement("strong", null, formatCurrency(value)))))), React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "section-title"
  }, "Per stop"), trip.stops.map(stop => {
    const amount = stop.stayPerNight * stop.nights + stop.activities.reduce((sum, item) => sum + item.cost, 0);
    return React.createElement("div", {
      key: stop.id,
      className: "activity-row"
    }, React.createElement("div", null, stop.emoji, " ", stop.city), React.createElement("div", null, formatCurrency(amount)));
  }))));
}
function Checklist({
  trip,
  saveTrip
}) {
  if (!trip) return React.createElement("div", {
    className: "empty-state"
  }, React.createElement("div", {
    className: "empty-state-title"
  }, "No trip selected"));
  const items = Object.values(trip.checklist).flatMap(group => Object.values(group));
  const done = items.filter(Boolean).length;
  const total = items.length;
  const percent = total ? Math.round(done / total * 100) : 0;
  const toggle = (category, label) => {
    saveTrip({
      ...trip,
      checklist: {
        ...trip.checklist,
        [category]: {
          ...trip.checklist[category],
          [label]: !trip.checklist[category][label]
        }
      }
    });
  };
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "Packing Checklist"), React.createElement("div", {
    className: "page-subtitle"
  }, done, "/", total, " packed"))), React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "progress"
  }, React.createElement("span", {
    style: {
      width: `${percent}%`
    }
  })), React.createElement("div", {
    className: "page-subtitle",
    style: {
      marginTop: 10
    }
  }, percent, "% complete")), React.createElement("div", {
    className: "two-grid"
  }, Object.entries(trip.checklist).map(([category, values]) => React.createElement("div", {
    key: category,
    className: "panel"
  }, React.createElement("div", {
    className: "section-title"
  }, category), React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, Object.entries(values).map(([label, checked]) => React.createElement("div", {
    key: label,
    className: "check-row"
  }, React.createElement("span", null, label), React.createElement("button", {
    className: `btn btn-sm ${checked ? "btn-primary" : "btn-outline"}`,
    onClick: () => toggle(category, label)
  }, checked ? "Packed" : "Mark packed"))))))));
}
function Notes({
  trip,
  saveTrip
}) {
  const [draft, setDraft] = useState("");
  if (!trip) return React.createElement("div", {
    className: "empty-state"
  }, React.createElement("div", {
    className: "empty-state-title"
  }, "No trip selected"));
  const addNote = () => {
    if (!draft.trim()) return;
    saveTrip({
      ...trip,
      notes: [{
        id: uid(),
        text: draft.trim(),
        date: new Date().toISOString()
      }, ...trip.notes]
    });
    setDraft("");
  };
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "Trip Notes"), React.createElement("div", {
    className: "page-subtitle"
  }, trip.notes.length, " notes for ", trip.name))), React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "New Note"), React.createElement("textarea", {
    className: "form-input",
    style: {
      minHeight: 100
    },
    value: draft,
    onChange: e => setDraft(e.target.value)
  })), React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, React.createElement("button", {
    className: "btn btn-primary",
    onClick: addNote
  }, "Save Note"), React.createElement("button", {
    className: "btn btn-outline",
    onClick: () => setDraft(mockAiReply(trip.stops.map(stop => stop.city).join(", ")))
  }, "Get AI Travel Tip"))), React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, trip.notes.map(note => React.createElement("div", {
    key: note.id,
    className: "note-card"
  }, React.createElement("div", {
    className: "page-subtitle"
  }, fmtDate(note.date)), React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, note.text)))));
}
function SharedView({
  trip,
  saveTrip
}) {
  if (!trip) return React.createElement("div", {
    className: "empty-state"
  }, React.createElement("div", {
    className: "empty-state-title"
  }, "No trip selected"));
  const shareUrl = `https://traveloop.app/trip/${trip.id}`;
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "Share Plan"), React.createElement("div", {
    className: "page-subtitle"
  }, "Control whether this itinerary is private or public."))), React.createElement("div", {
    className: "two-grid"
  }, React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "section-title"
  }, trip.shared ? "Publicly visible" : "Private itinerary"), React.createElement("div", {
    className: "page-subtitle",
    style: {
      marginTop: 8
    }
  }, shareUrl), React.createElement("div", {
    style: {
      marginTop: 16,
      display: "flex",
      gap: 10
    }
  }, React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => saveTrip({
      ...trip,
      shared: !trip.shared
    })
  }, trip.shared ? "Make Private" : "Make Public"), React.createElement("button", {
    className: "btn btn-outline",
    onClick: () => navigator.clipboard?.writeText(shareUrl)
  }, "Copy Link"))), React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "section-title"
  }, "Trip preview"), trip.stops.map(stop => React.createElement("div", {
    key: stop.id,
    className: "activity-row"
  }, React.createElement("div", null, stop.emoji, " ", stop.city), React.createElement("div", null, stop.nights, " nights"))))));
}
function Community() {
  const [query, setQuery] = useState("");
  const posts = COMMUNITY_POSTS.filter(post => post.trip.toLowerCase().includes(query.toLowerCase()) || post.desc.toLowerCase().includes(query.toLowerCase()) || post.cities.some(city => city.toLowerCase().includes(query.toLowerCase())));
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "Community"), React.createElement("div", {
    className: "page-subtitle"
  }, "See routes, budgets, and tips shared by other travellers in India."))), React.createElement("div", {
    className: "search-bar-wrap"
  }, React.createElement("span", {
    className: "search-icon"
  }, "\uD83D\uDD0D"), React.createElement("input", {
    className: "search-input",
    placeholder: "Search by route or city",
    value: query,
    onChange: e => setQuery(e.target.value)
  })), React.createElement("div", {
    className: "community-grid"
  }, posts.map(post => React.createElement("div", {
    key: post.id,
    className: "community-card"
  }, React.createElement("div", {
    className: "community-body"
  }, React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      alignItems: "center"
    }
  }, React.createElement("div", {
    className: "user-avatar"
  }, post.avatar), React.createElement("div", null, React.createElement("div", {
    style: {
      fontWeight: 700
    }
  }, post.user), React.createElement("div", {
    className: "page-subtitle"
  }, post.shared))), React.createElement("div", {
    className: "trip-name",
    style: {
      marginTop: 14,
      fontSize: 24
    }
  }, post.trip), React.createElement("div", {
    className: "page-subtitle",
    style: {
      marginTop: 8
    }
  }, post.desc), React.createElement("div", {
    className: "meta-row",
    style: {
      marginTop: 12
    }
  }, post.cities.map(city => React.createElement("span", {
    key: city,
    className: "badge badge-amber"
  }, "\uD83D\uDCCD ", city)), React.createElement("span", {
    className: "badge badge-green"
  }, "\u23F1 ", post.days, " days"), React.createElement("span", {
    className: "badge badge-blue"
  }, "\uD83D\uDCB0 ", formatCurrency(post.budget))))))));
}
function ExpenseInvoice({
  trip,
  trips,
  setSelectedTrip
}) {
  const [paid, setPaid] = useState(false);
  if (!trip) {
    return React.createElement("div", {
      className: "empty-state"
    }, React.createElement("div", {
      className: "empty-state-title"
    }, "No trip selected"), React.createElement("div", {
      style: {
        marginTop: 12,
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        justifyContent: "center"
      }
    }, trips.map(item => React.createElement("button", {
      key: item.id,
      className: "btn btn-outline btn-sm",
      onClick: () => setSelectedTrip(item.id)
    }, item.name))));
  }
  const lines = [];
  trip.stops.forEach(stop => {
    lines.push({
      category: "Hotel",
      description: `Stay in ${stop.city}`,
      qty: `${stop.nights} nights`,
      unitCost: stop.stayPerNight,
      total: stop.stayPerNight * stop.nights
    });
    stop.activities.forEach(activity => lines.push({
      category: "Activity",
      description: `${activity.name} · ${stop.city}`,
      qty: "1",
      unitCost: activity.cost,
      total: activity.cost
    }));
  });
  const subtotal = lines.reduce((sum, item) => sum + item.total, 0);
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + tax;
  const overallBudget = totalBudget(trip.stops) + diffDays(trip.startDate, trip.endDate) * 1200 + trip.stops.length * 2500;
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "Expense Invoice"), React.createElement("div", {
    className: "page-subtitle"
  }, "Billing summary for ", trip.name)), React.createElement("button", {
    className: `btn ${paid ? "btn-outline" : "btn-primary"}`,
    onClick: () => setPaid(value => !value)
  }, paid ? "Marked Paid" : "Mark as Paid")), React.createElement("div", {
    className: "invoice-hero"
  }, React.createElement("div", {
    className: "invoice-card"
  }, React.createElement("div", {
    className: "section-title"
  }, "Line Items"), lines.map((line, index) => React.createElement("div", {
    key: index,
    className: "invoice-row"
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      fontWeight: 700
    }
  }, line.category), React.createElement("div", {
    className: "page-subtitle"
  }, line.description, " \xB7 ", line.qty)), React.createElement("div", null, formatCurrency(line.total))))), React.createElement("div", {
    className: "invoice-card"
  }, React.createElement("div", {
    className: "section-title"
  }, "Summary"), React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, React.createElement("div", {
    className: "total-line"
  }, React.createElement("span", null, "Budget"), React.createElement("strong", null, formatCurrency(overallBudget))), React.createElement("div", {
    className: "total-line"
  }, React.createElement("span", null, "Subtotal"), React.createElement("strong", null, formatCurrency(subtotal))), React.createElement("div", {
    className: "total-line"
  }, React.createElement("span", null, "Tax (5%)"), React.createElement("strong", null, formatCurrency(tax))), React.createElement("div", {
    className: "total-line"
  }, React.createElement("span", null, "Grand Total"), React.createElement("strong", null, formatCurrency(grandTotal)))))));
}
function Profile({
  user,
  setUser,
  trips,
  onLogout,
  onResetPassword
}) {
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    city: user.city || "",
    country: user.country || "India"
  });
  const [message, setMessage] = useState("");
  useEffect(() => {
    setForm({
      name: user.name,
      email: user.email,
      city: user.city || "",
      country: user.country || "India"
    });
  }, [user]);
  const save = () => {
    setUser({
      ...user,
      ...form
    });
    const users = readStorage(STORAGE_KEYS.users, []);
    writeStorage(STORAGE_KEYS.users, users.map(entry => entry.email === user.email ? {
      ...entry,
      ...form
    } : entry));
    setMessage("Profile updated.");
  };
  const reset = () => {
    const nextPassword = window.prompt("Enter a new password for this account");
    if (!nextPassword) return;
    if (nextPassword.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }
    const result = onResetPassword(user.email, nextPassword);
    setMessage(result.message);
  };
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "Profile & Settings"), React.createElement("div", {
    className: "page-subtitle"
  }, "Manage your account details and saved destinations."))), React.createElement("div", {
    className: "two-grid"
  }, React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "section-title"
  }, "Edit Profile"), React.createElement("div", {
    className: "form-group",
    style: {
      marginTop: 16
    }
  }, React.createElement("label", {
    className: "form-label"
  }, "Full Name"), React.createElement("input", {
    className: "form-input",
    value: form.name,
    onChange: e => setForm({
      ...form,
      name: e.target.value
    })
  })), React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "Email"), React.createElement("input", {
    className: "form-input",
    value: form.email,
    onChange: e => setForm({
      ...form,
      email: e.target.value
    })
  })), React.createElement("div", {
    className: "form-grid"
  }, React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "City"), React.createElement("input", {
    className: "form-input",
    value: form.city,
    onChange: e => setForm({
      ...form,
      city: e.target.value
    })
  })), React.createElement("div", {
    className: "form-group"
  }, React.createElement("label", {
    className: "form-label"
  }, "Country"), React.createElement("input", {
    className: "form-input",
    value: form.country,
    onChange: e => setForm({
      ...form,
      country: e.target.value
    })
  }))), message ? React.createElement("div", {
    className: "success-text"
  }, message) : null, React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, React.createElement("button", {
    className: "btn btn-primary",
    onClick: save
  }, "Save Changes"), React.createElement("button", {
    className: "btn btn-outline",
    onClick: reset
  }, "Reset Password"), React.createElement("button", {
    className: "btn btn-danger",
    onClick: onLogout
  }, "Sign Out"))), React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "section-title"
  }, "Saved Destinations"), React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, trips.flatMap(trip => trip.stops).slice(0, 8).map((stop, index) => React.createElement("div", {
    key: `${stop.city}-${index}`,
    className: "activity-row"
  }, React.createElement("div", null, stop.emoji, " ", stop.city, ", ", stop.country), React.createElement("div", null, formatCurrency(stop.stayPerNight))))))));
}
function AdminDashboard({
  trips
}) {
  const totalCities = trips.reduce((sum, trip) => sum + trip.stops.length, 0);
  const totalActivities = trips.reduce((sum, trip) => sum + trip.stops.reduce((acc, stop) => acc + stop.activities.length, 0), 0);
  const totalBudgets = trips.reduce((sum, trip) => sum + totalBudget(trip.stops), 0);
  const topCities = Object.entries(trips.flatMap(trip => trip.stops).reduce((map, stop) => ({
    ...map,
    [stop.city]: (map[stop.city] || 0) + 1
  }), {})).sort((a, b) => b[1] - a[1]).slice(0, 5);
  return React.createElement("div", {
    className: "page"
  }, React.createElement("div", {
    className: "page-header"
  }, React.createElement("div", null, React.createElement("div", {
    className: "page-title"
  }, "Analytics Dashboard"), React.createElement("div", {
    className: "page-subtitle"
  }, "Platform-wide overview of Indian routes and budgets."))), React.createElement("div", {
    className: "stats-row"
  }, [{
    label: "Total Trips",
    value: trips.length,
    icon: "🗺️"
  }, {
    label: "Cities Planned",
    value: totalCities,
    icon: "🏛️"
  }, {
    label: "Activities Added",
    value: totalActivities,
    icon: "🎯"
  }, {
    label: "Total Est. Budget",
    value: formatCurrency(totalBudgets),
    icon: "💰"
  }].map(item => React.createElement("div", {
    key: item.label,
    className: "stat-card"
  }, React.createElement("div", null, item.icon), React.createElement("div", {
    className: "stat-value"
  }, item.value), React.createElement("div", {
    className: "stat-label"
  }, item.label)))), React.createElement("div", {
    className: "panel"
  }, React.createElement("div", {
    className: "section-title"
  }, "Top Indian Destinations"), React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, topCities.map(([city, count]) => React.createElement("div", {
    key: city,
    className: "activity-row"
  }, React.createElement("div", null, city), React.createElement("div", null, count, "x"))))));
}
function TraveloopApp() {
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.session, null));
  const [page, setPage] = useState("dashboard");
  const [trips, setTrips] = useState(() => readStorage(STORAGE_KEYS.trips, createDefaultTrips()));
  const [selectedTrip, setSelectedTrip] = useState(null);
  useEffect(() => {
    if (trips.length && !selectedTrip) setSelectedTrip(trips[0].id);
  }, [trips, selectedTrip]);
  useEffect(() => {
    writeStorage(STORAGE_KEYS.trips, trips);
  }, [trips]);
  useEffect(() => {
    if (user) writeStorage(STORAGE_KEYS.session, user);else if (canUseStorage()) window.localStorage.removeItem(STORAGE_KEYS.session);
  }, [user]);
  const currentTrip = trips.find(trip => trip.id === selectedTrip);
  const saveTrip = updatedTrip => setTrips(prev => prev.map(trip => trip.id === updatedTrip.id ? updatedTrip : trip));
  const deleteTrip = id => {
    setTrips(prev => prev.filter(trip => trip.id !== id));
    if (selectedTrip === id) setSelectedTrip(null);
  };
  const handleAuth = payload => {
    const users = readStorage(STORAGE_KEYS.users, []);
    if (payload.mode === "signup") {
      const existing = users.find(entry => entry.email.toLowerCase() === payload.email.toLowerCase());
      if (existing) return {
        ok: false,
        message: "An account with this email already exists."
      };
      const nextUser = {
        id: uid(),
        name: `${payload.firstName} ${payload.lastName}`.trim() || payload.email.split("@")[0],
        email: payload.email.toLowerCase(),
        city: payload.city,
        country: payload.country,
        phone: payload.phone,
        additionalInfo: payload.additionalInfo,
        password: payload.password
      };
      writeStorage(STORAGE_KEYS.users, [...users, nextUser]);
      setUser(nextUser);
      return {
        ok: true
      };
    }
    const existing = users.find(entry => entry.email.toLowerCase() === payload.email.toLowerCase());
    if (!existing || existing.password !== payload.password) return {
      ok: false,
      message: "Incorrect email or password."
    };
    setUser(existing);
    return {
      ok: true
    };
  };
  const handlePasswordReset = (email, nextPassword) => {
    const users = readStorage(STORAGE_KEYS.users, []);
    const matchIndex = users.findIndex(entry => entry.email.toLowerCase() === email.toLowerCase());
    if (matchIndex === -1) return {
      ok: false,
      message: "No account found for that email."
    };
    const nextUsers = [...users];
    nextUsers[matchIndex] = {
      ...nextUsers[matchIndex],
      password: nextPassword
    };
    writeStorage(STORAGE_KEYS.users, nextUsers);
    if (user && user.email.toLowerCase() === email.toLowerCase()) setUser(nextUsers[matchIndex]);
    return {
      ok: true,
      message: "Password updated successfully."
    };
  };
  if (!user) return React.createElement(AuthScreen, {
    onAuth: handleAuth,
    onResetPassword: handlePasswordReset
  });
  const navItems = [{
    id: "dashboard",
    icon: "🏠",
    label: "Dashboard"
  }, {
    id: "my-trips",
    icon: "🗺️",
    label: "My Trips"
  }, {
    id: "itinerary",
    icon: "📅",
    label: "Itinerary Builder"
  }, {
    id: "city-search",
    icon: "🔍",
    label: "Explore Cities"
  }, {
    id: "activity-search",
    icon: "🎯",
    label: "Activities"
  }, {
    id: "budget",
    icon: "💰",
    label: "Budget"
  }, {
    id: "checklist",
    icon: "✅",
    label: "Packing List"
  }, {
    id: "notes",
    icon: "📝",
    label: "Trip Notes"
  }, {
    id: "shared",
    icon: "🌐",
    label: "Share Plan"
  }, {
    id: "community",
    icon: "👥",
    label: "Community"
  }, {
    id: "invoice",
    icon: "🧾",
    label: "Expense Invoice"
  }, {
    id: "profile",
    icon: "👤",
    label: "Profile"
  }, {
    id: "admin",
    icon: "📊",
    label: "Analytics"
  }];
  return React.createElement(React.Fragment, null, React.createElement("style", null, CSS), React.createElement("div", {
    className: "app-shell"
  }, React.createElement("aside", {
    className: "sidebar"
  }, React.createElement("div", {
    className: "sidebar-logo"
  }, React.createElement("div", {
    className: "sidebar-logo-text"
  }, "\u2708 Traveloop"), React.createElement("div", {
    className: "sidebar-logo-sub"
  }, "Plan \xB7 Explore \xB7 India")), React.createElement("div", {
    className: "sidebar-nav"
  }, navItems.map(item => React.createElement("div", {
    key: item.id,
    className: `nav-item ${page === item.id ? "active" : ""}`,
    onClick: () => setPage(item.id)
  }, React.createElement("span", {
    className: "nav-icon"
  }, item.icon), item.label))), React.createElement("div", {
    className: "sidebar-user"
  }, React.createElement("div", {
    className: "user-avatar"
  }, user.name?.[0]?.toUpperCase() || "U"), React.createElement("div", null, React.createElement("div", {
    className: "user-name"
  }, user.name), React.createElement("div", {
    className: "user-email"
  }, user.email)))), React.createElement("main", {
    className: "main-content"
  }, page === "dashboard" && React.createElement(Dashboard, {
    trips: trips,
    user: user,
    setPage: setPage,
    setSelectedTrip: setSelectedTrip
  }), page === "my-trips" && React.createElement(MyTrips, {
    trips: trips,
    setTrips: setTrips,
    setPage: setPage,
    setSelectedTrip: setSelectedTrip,
    onDelete: deleteTrip
  }), page === "itinerary" && React.createElement(ItineraryBuilder, {
    trip: currentTrip,
    trips: trips,
    setSelectedTrip: setSelectedTrip,
    saveTrip: saveTrip
  }), page === "city-search" && React.createElement(CitySearch, {
    trip: currentTrip,
    saveTrip: saveTrip
  }), page === "activity-search" && React.createElement(ActivitySearch, {
    trip: currentTrip,
    saveTrip: saveTrip
  }), page === "budget" && React.createElement(Budget, {
    trip: currentTrip,
    trips: trips,
    setSelectedTrip: setSelectedTrip
  }), page === "checklist" && React.createElement(Checklist, {
    trip: currentTrip,
    saveTrip: saveTrip
  }), page === "notes" && React.createElement(Notes, {
    trip: currentTrip,
    saveTrip: saveTrip
  }), page === "shared" && React.createElement(SharedView, {
    trip: currentTrip,
    saveTrip: saveTrip
  }), page === "community" && React.createElement(Community, null), page === "invoice" && React.createElement(ExpenseInvoice, {
    trip: currentTrip,
    trips: trips,
    setSelectedTrip: setSelectedTrip
  }), page === "profile" && React.createElement(Profile, {
    user: user,
    setUser: setUser,
    trips: trips,
    onLogout: () => setUser(null),
    onResetPassword: handlePasswordReset
  }), page === "admin" && React.createElement(AdminDashboard, {
    trips: trips
  }))));
}

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(React.createElement(TraveloopApp));
