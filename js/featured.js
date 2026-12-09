/*
  Home page Featured Work: changes on every visit or refresh.
  The first card alternates between the two case studies and the
  second steps through the design projects, so a case study is
  always featured. Without JavaScript the page shows both case studies.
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
  var PROJECTS = 
[
  {
    "href": "work/record-roastery.html",
    "img": "images/work/record-roastery/thumb.jpg",
    "w": 900,
    "h": 611,
    "title": "Record Roastery",
    "caption": "A semester-long brand for a record store and coffee shop, made for music and coffee lovers looking for community."
  },
  {
    "href": "work/vamp-veil.html",
    "img": "images/work/vamp-veil/thumb.jpg",
    "w": 900,
    "h": 617,
    "title": "Vamp Veil Logo",
    "caption": "A logo for a goth bar and night club, combining a bat wing with excluded patterns."
  },
  {
    "href": "work/personal-stationery.html",
    "img": "images/work/personal-stationery/thumb.jpg",
    "w": 900,
    "h": 590,
    "title": "Personal Logo and Stationery Set",
    "caption": "My own CS monogram and stationery set, with swirls, pattern and dark wine colors."
  },
  {
    "href": "work/evening-star-fields.html",
    "img": "images/work/evening-star-fields/thumb.jpg",
    "w": 899,
    "h": 384,
    "title": "Evening Star Fields Produce Stickers",
    "caption": "A series of three stone-fruit produce stickers for a fictional farm, with a star for the pit and a halftone skin texture."
  },
  {
    "href": "work/dearg-silin.html",
    "img": "images/work/dearg-silin/thumb.jpg",
    "w": 900,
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
    "h": 535,
    "title": "Druidic Font and Specimen Card",
    "caption": "An original typeface inspired by blackletter and gothic type, shown on a specimen card like those on Adobe Fonts."
  },
  {
    "href": "work/futura-poster.html",
    "img": "images/work/futura-poster/thumb.jpg",
    "w": 582,
    "h": 900,
    "title": "Type Specimen Poster: Futura",
    "caption": "A type specimen poster built from the circle, square and triangle at the heart of Futura."
  },
  {
    "href": "work/xenosonic.html",
    "img": "images/work/xenosonic/thumb.jpg",
    "w": 595,
    "h": 900,
    "title": "Xenosonic Music Festival Poster",
    "caption": "A poster for a fictional techno and house festival in Tokyo, framed by Mt. Fuji and the Tokyo Tower."
  },
  {
    "href": "work/louise-fili.html",
    "img": "images/work/louise-fili/thumb.jpg",
    "w": 584,
    "h": 900,
    "title": "Louise Fili Designer Poster",
    "caption": "A designer poster honoring Louise Fili, with matchbooks of facts about her life and an Italian checkerboard."
  }
];

  var slides = document.querySelectorAll('.featured--rotating .featured__slide');
  if (slides.length < 2) return;

  var visit = 0;
  try {
    visit = parseInt(localStorage.getItem('featuredVisit') || '0', 10) || 0;
    localStorage.setItem('featuredVisit', String(visit + 1));
  } catch (e) {
    visit = Math.floor(Math.random() * 1000);
  }

  function fill(slide, item) {
    var img = slide.querySelector('img');
    slide.href = item.href;
    img.src = item.img;
    img.width = item.w;
    img.height = item.h;
    img.alt = item.alt || '';
    img.classList.toggle('contain', !!item.contain || item.h > item.w);
    slide.querySelector('.featured__title').textContent = item.title;
    slide.querySelector('.caption').textContent = item.caption;
  }

  fill(slides[0], CASE_STUDIES[visit % CASE_STUDIES.length]);
  fill(slides[1], PROJECTS[visit % PROJECTS.length]);
})();
