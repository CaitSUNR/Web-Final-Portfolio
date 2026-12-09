/*
  Home page Featured Work: on every visit or refresh, both cards show
  two different works picked at random from the case studies and the
  design projects. Without JavaScript the page shows both case studies.
*/
(function () {
  var CASE_STUDIES = [
    { href: "analog.html", img: "images/analog/product.png", w: 612, h: 792, contain: true,
      alt: "Tip Jar app screens", title: "Tip Jar",
      caption: "A mobile app that scans a receipt and walks through the mental math, helping younger diners tip with confidence." },
    { href: "kakeibo.html", img: "images/kakeibo/product-mockup-web.png", w: 960, h: 786, contain: true,
      alt: "Getting There desktop app mockup", title: "Getting There",
      caption: "A Kakeibo-inspired desktop finance app that encourages a college student toward her $6,000 car fund." }
  ];
  var PROJECTS = [
  {
    "href": "work/record-roastery.html",
    "img": "images/work/record-roastery/thumb.jpg",
    "w": 842,
    "h": 559,
    "title": "Record Roastery",
    "caption": "A semester-long brand for a record store and coffee shop, made for music and coffee lovers looking for community."
  },
  {
    "href": "work/vamp-veil.html",
    "img": "images/work/vamp-veil/thumb.jpg",
    "w": 844,
    "h": 561,
    "title": "Vamp Veil Logo",
    "caption": "A logo for a goth bar and night club, combining a bat wing with excluded patterns."
  },
  {
    "href": "work/personal-stationery.html",
    "img": "images/work/personal-stationery/thumb.jpg",
    "w": 900,
    "h": 675,
    "title": "Personal Logo and Stationery Set",
    "caption": "My own CS monogram and stationery set, with swirls, pattern and dark wine colors."
  },
  {
    "href": "work/evening-star-fields.html",
    "bg": "#fff",
    "img": "images/work/evening-star-fields/thumb.jpg",
    "w": 899,
    "h": 674,
    "title": "Evening Star Fields Produce Stickers",
    "caption": "A series of three stone-fruit produce stickers for a fictional farm, with a star for the pit and a halftone skin texture."
  },
  {
    "href": "work/dearg-silin.html",
    "bg": "#f8f8f7",
    "img": "images/work/dearg-silin/thumb.jpg",
    "w": 843,
    "h": 847,
    "title": "Dearg Silin Candy Wrapper",
    "caption": "A candy wrapper typeset in Irish Gaelic, built around the Dearg Due, a vampire-like figure from Irish folklore."
  },
  {
    "href": "work/harriz.html",
    "img": "images/work/harriz/thumb.jpg",
    "w": 900,
    "h": 675,
    "title": "Harriz Typeface",
    "caption": "A Basque-inspired display typeface made with Caitlyn Magtibay and Ziah Rizo, drawing on Basque cards, symbols and stone carving."
  },
  {
    "href": "work/druidic-font.html",
    "img": "images/work/druidic-font/thumb.jpg",
    "w": 900,
    "h": 513,
    "title": "Druidic Font and Specimen Card",
    "caption": "An original typeface inspired by blackletter and gothic type, shown on a specimen card like those on Adobe Fonts."
  },
  {
    "href": "work/futura-poster.html",
    "bg": "linear-gradient(90deg, #e1e4e7, #d6d7da)",
    "img": "images/work/futura-poster/thumb.jpg",
    "w": 582,
    "h": 900,
    "title": "Type Specimen Poster: Futura",
    "caption": "A type specimen poster built from the circle, square and triangle at the heart of Futura."
  },
  {
    "href": "work/xenosonic.html",
    "img": "images/work/xenosonic/thumb.jpg",
    "w": 564,
    "h": 844,
    "title": "Xenosonic Music Festival Poster",
    "caption": "A poster for a fictional techno and house festival in Tokyo, framed by Mt. Fuji and the Tokyo Tower."
  },
  {
    "href": "work/louise-fili.html",
    "img": "images/work/louise-fili/thumb.jpg",
    "w": 558,
    "h": 844,
    "title": "Louise Fili Designer Poster",
    "caption": "A designer poster honoring Louise Fili, with matchbooks of facts about her life and an Italian checkerboard."
  }
];

  var slides = document.querySelectorAll('.featured--rotating .featured__slide');
  if (slides.length < 2) return;

  // Pick two different works at random from everything, avoiding the
  // exact pair shown last time
  var pool = CASE_STUDIES.concat(PROJECTS);
  var last = '';
  try { last = localStorage.getItem('featuredLast') || ''; } catch (e) {}
  var a, b, key, tries = 0;
  do {
    a = Math.floor(Math.random() * pool.length);
    b = Math.floor(Math.random() * (pool.length - 1));
    if (b >= a) b++;
    key = [a, b].sort(function (x, y) { return x - y; }).join(',');
  } while (key === last && ++tries < 10);
  try { localStorage.setItem('featuredLast', key); } catch (e) {}

  function fill(slide, item) {
    var img = slide.querySelector('img');
    slide.href = item.href;
    img.src = item.img;
    img.width = item.w;
    img.height = item.h;
    img.alt = item.alt || '';
    img.classList.toggle('contain', !!item.contain);
    // Works photographed on a plain ground show whole, on a matching color
    img.style.background = item.bg || '';
    if (item.bg) img.classList.add('contain');
    slide.querySelector('.featured__title').textContent = item.title;
    slide.querySelector('.caption').textContent = item.caption;
  }

  fill(slides[0], pool[a]);
  fill(slides[1], pool[b]);
})();
