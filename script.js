/* =============================================================
   matcha: cafe — site script
   builds drink cards, marquee, hours table, status pill, etc.
   ============================================================= */

/* ---------- DRINK DATA ----------
   Each drink has a 3-color recipe [bottom, mid/body, top-foam]
   plus optional flags: milk (M badge), heart (♥ badge),
   ice (ice cubes in bottom layer), foam (white top foam),
   mug (hot-latte mug shape instead of tall glass).
*/
const SIG = [
  { name: "Матча клубника",          price: 60000, c:["#e85d75","#fff7e7","#7fc04a"], milk:true },
  { name: "Матча манго",             price: 60000, c:["#f4a52d","#fff7e7","#7fc04a"], milk:true },
  { name: "Матча вишня",             price: 55000, c:["#cf3b53","#fff0e0","#7fc04a"], milk:true },
  { name: "Матча кокосовая вода",    price: 70000, c:["#eaf5d8","#f4f8e8","#84d05a"], heart:true },
  { name: "Матча-бамбл",             price: 75000, c:["#f0a635","#fff5d8","#7fc04a"], heart:true },
  { name: "Матча-тоник",             price: 55000, c:["#e8f3da","#f0f7d8","#84d05a"], ice:true },
  { name: "Матча лотус",             price: 60000, c:["#d99c5e","#fff2dc","#7fc04a"], milk:true },
  { name: "Матча юдзу лимонад",      price: 55000, c:["#f4d046","#fff7c8","#7fc04a"], heart:true },
  { name: "Матча личи грейпфрут",    price: 55000, c:["#f08068","#fff0e6","#84d05a"] },
  { name: "Матча с банановой пенкой",price: 55000, c:["#7fc04a","#f4e9a8","#fff5c8"], milk:true, heart:true, foam:true },
  { name: "Матча Убе",               price: 60000, c:["#a774d4","#fce6ff","#7fc04a"], milk:true },
  { name: "Матча Mont Blanc",        price: 65000, c:["#fff7e0","#fff7e0","#7fc04a"], heart:true, foam:true },
];
const LATTE = [
  { name: "Матча латте",      price: 40000, c:["#fff5dc","#fff5dc","#84d05a"], milk:true, heart:true, mug:true },
  { name: "Ходжича латте",    price: 40000, c:["#fff5dc","#fff5dc","#a07549"], milk:true, heart:true, mug:true },
  { name: "Матча айс латте",  price: 50000, c:["#fff5dc","#fff5dc","#84d05a"], milk:true, heart:true, ice:true },
  { name: "Ходжича айс латте",price: 50000, c:["#fff5dc","#fff5dc","#a07549"], milk:true, heart:true, ice:true },
  { name: "Ходжича крем-чиз", price: 60000, c:["#a07549","#a07549","#fff5e8"], milk:true, foam:true },
];
const TEA = [
  { name: "Гречишный чай с пенкой", price: 45000, c:["#caa05a","#caa05a","#fff5e0"], heart:true, foam:true },
  { name: "Виноград-персик",        price: 45000, c:["#7d3970","#a3577a","#f4a96a"] },
  { name: "Клубника-грейпфрут",     price: 45000, c:["#cf3b53","#e85d75","#f08068"] },
  { name: "Манго-маракуйя",         price: 45000, c:["#f4a52d","#f4d046","#f6b85a"] },
];

function fmt(n) {
  return n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' UZS';
}

function badgeHTML(d) {
  let h = '';
  if (d.milk)  h += '<span class="badge" title="Можем заменить молоко на безлактозное">M</span>';
  if (d.heart) h += '<span class="badge" title="Сахарозаменитель / сироп агавы">♥</span>';
  return h || '&nbsp;';
}

function drinkHTML(d) {
  const cls = ['drink', 'has-photo'];
  if (d.foam) cls.push('has-foam');
  if (d.ice)  cls.push('has-ice');
  if (d.mug)  cls.push('is-mug');
  return `
    <article class="${cls.join(' ')}">
      <div class="drink-photo-wrap">
        <img class="drink-photo" src="assets/drinks/${d.name}.jpg" alt="${d.name}" loading="lazy"/>
      </div>
      <div class="name">${d.name}</div>
      <div class="price">${fmt(d.price)}</div>
      <div class="badges">${badgeHTML(d)}</div>
    </article>
  `;
}

const DESSERT = [
  { name: "Кукис клубничный йогурт",       price: 40000, weight: "75 г",  img: "assets/cookies-strawberry-yogurt.jpg" },
  { name: "Кукис с матчей и шоколадом",    price: 30000, weight: "95 г",  img: "assets/cookies-matcha-chocolate.jpg" },
  { name: "Малина в шоколаде с матчей",    price: 100000, weight: "100 г", img: "assets/raspberry-chocolate-matcha.jpg" },
  { name: "Рулет с малиной",               price: 35000, weight: "100 г", img: "assets/roll-raspberry.jpg" },
  { name: "Чизкейк Сан-Себастьян с матчей",price: 55000, weight: "140 г", img: "assets/cheesecake-matcha.jpg" },
];

function dessertHTML(d) {
  return `
    <article class="dessert-card">
      <div class="dessert-photo-wrap">
        <img class="dessert-photo" src="${d.img}" alt="${d.name}" loading="lazy" onerror="this.style.display='none'"/>
      </div>
      <div class="dessert-info">
        <div class="dessert-price">${fmt(d.price)}</div>
        <div class="dessert-name">${d.name}</div>
        <div class="dessert-weight">${d.weight}</div>
      </div>
    </article>
  `;
}

document.getElementById('grid-sig').innerHTML   = SIG.map(drinkHTML).join('');
document.getElementById('grid-latte').innerHTML = LATTE.map(drinkHTML).join('');
document.getElementById('grid-tea').innerHTML   = TEA.map(drinkHTML).join('');
document.getElementById('grid-dessert').innerHTML = DESSERT.map(dessertHTML).join('');

/* ---------- MARQUEE ---------- */
const mqWords = [
  "матча Mont Blanc","матча-бамбл","ходжича латте","матча клубника",
  "матча юдзу лимонад","матча Убе","матча на кокосовой воде","матча айс латте",
  "ходжича крем-чиз","манго-маракуйя","матча с банановой пенкой","матча тоник"
];
const track = document.getElementById('marquee-track');
const oneSet = mqWords.map(w => `<span>${w}</span><span class="dot">✦</span>`).join('');
track.innerHTML = oneSet + oneSet; // duplicate for seamless loop

/* ---------- HOURS LIST + STATUS ---------- */
const days = [
  { ru: "Понедельник", en: "Mon" },
  { ru: "Вторник",     en: "Tue" },
  { ru: "Среда",       en: "Wed" },
  { ru: "Четверг",     en: "Thu" },
  { ru: "Пятница",     en: "Fri" },
  { ru: "Суббота",     en: "Sat" },
  { ru: "Воскресенье", en: "Sun" },
];

// Use Tashkent timezone so the highlight is correct for visitors anywhere.
const tzDay = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Tashkent', weekday: 'short'
}).format(new Date());
const tzMap = { Mon:0, Tue:1, Wed:2, Thu:3, Fri:4, Sat:5, Sun:6 };
const todayIdx = tzMap[tzDay] ?? 0;

const hl = document.getElementById('hours-list');
hl.innerHTML = days.map((d, i) => {
  const today = i === todayIdx ? ' class="today"' : '';
  return `<li${today}><span class="day">${d.ru}</span><span class="time">10:00 — 23:00</span></li>`;
}).join('');

// Open / closed status pill — Tashkent time (UTC+5)
function tashkentHourFraction() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Tashkent', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(new Date());
  const h = +parts.find(p => p.type === 'hour').value;
  const m = +parts.find(p => p.type === 'minute').value;
  return h + m / 60;
}
const hr = tashkentHourFraction();
const open = hr >= 10 && hr < 23;
const txt = document.getElementById('status-text');
if (txt) {
  if (open) {
    const closesIn = 23 - hr;
    txt.textContent = closesIn < 1
      ? 'Закроемся через ' + Math.round(closesIn * 60) + ' мин'
      : 'Сейчас открыто · до 23:00';
  } else if (hr < 10) {
    txt.textContent = 'Откроемся в 10:00';
  } else {
    txt.textContent = 'Закрыто · откр. в 10:00';
  }
}

/* ---------- YEAR ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- UZUM links: open Instagram bio (replace with real Uzum URL) ---------- */
function openIGForOrder(e) {
  e.preventDefault();
  window.open('https://www.instagram.com/matcha.uz', '_blank', 'noopener');
}
document.getElementById('uzum-link').addEventListener('click', openIGForOrder);
document.getElementById('uzum-link2').addEventListener('click', openIGForOrder);

/* ---------- MOBILE NAV TOGGLE ---------- */
const navToggle = document.getElementById('nav-toggle');
const mobileNav = document.getElementById('mobile-nav');
if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    mobileNav.setAttribute('aria-hidden', !isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });
}

/* ---------- SCROLL REVEAL ---------- */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll('.scroll-rise').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.scroll-rise').forEach(el => el.classList.add('in'));
}
