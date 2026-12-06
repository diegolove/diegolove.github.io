// Axioma — minimal vanilla JS: reveal-on-scroll + mobile nav + work filter
(function () {
  // Reveal on scroll (compositor-friendly: opacity + transform only)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }

  // Mobile nav toggle
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.mobile-nav');
  const close = document.querySelector('.mobile-close');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    if (close) {
      close.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    }
    nav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      })
    );
  }

  // Work filter (work.html)
  const filterButtons = document.querySelectorAll('.work-filters button');
  const grid = document.querySelector('.work-grid');
  if (filterButtons.length && grid) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterButtons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        grid.querySelectorAll('article').forEach((article) => {
          const tags = (article.getAttribute('data-tags') || '').split(',');
          const show = filter === 'all' || tags.includes(filter);
          article.style.display = show ? '' : 'none';
        });
      });
    });
  }

  const imageGalleries = {
    requiem: [
      "../../assets/img/RequiemCover.png",
      "../../assets/img/RequiemNoCover.png",
      "../../assets/img/RequiemZoom1.jpg"
    ],
    "tres-tragos-tristes": [
      {
        src: "../../assets/img/TresTragosTristes.jpeg",
        alt: "Three Hispanic women playing instruments in a plaza, painted in an abstract style."
      },
      {
        src: "../../assets/img/TTT1.jpg",
        alt: "A woman seated in a colorful plaza, holding two cups."
      },
      {
        src: "../../assets/img/TTT2.jpg",
        alt: "A woman playing a guitar in front of a church."
      },
      {
        src: "../../assets/img/TTT3.jpg",
        alt: "A woman playing a wind instrument in a colorful plaza."
      },
      {
        src: "../../assets/img/TresTragosTristesDigital.png",
        alt: "A digital illustration of three women playing instruments in a colorful plaza."
      }
    ]
  };

  document.querySelectorAll('[data-image-gallery]').forEach((gallery) => {
    const images = imageGalleries[gallery.dataset.imageGallery];
    const rightButton = gallery.querySelector('.right-arrow');
    const leftButton = gallery.querySelector('.left-arrow');
    const mainImage = gallery.querySelector('.large-focus');

    if (!images) {
      console.error(`Unknown image gallery: ${gallery.dataset.imageGallery}`);
      return;
    }
    if (!rightButton || !leftButton || !mainImage) return;

    let currentIndex = 0;

    const updateImage = () => {
      const image = images[currentIndex];
      mainImage.src = typeof image === 'string' ? image : image.src;
      if (typeof image !== 'string') mainImage.alt = image.alt;
    };

    rightButton.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % images.length;
      updateImage();
    });

    leftButton.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateImage();
    });
  });

  // Year stamp in footer
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
})();
