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
    "world-cup-2026": [
      {
        src: "../../assets/img/WC2026.png",
        alt: "World Cup 2026 map and bracket artwork."
      },
      {
        src: "../../assets/img/WC2026Back.png",
        alt: "The back of the World Cup 2026 map and bracket."
      }
    ],
    "bryan-reyna": [
      {
        src: "../../assets/img/Reyna.jpg",
        alt: "A cartoon-style illustration of Bryan Reyna celebrating a goal for Atlético Belgrano, over the original image."
      },
      {
        src: "../../assets/img/ReynaZoom1.jpg",
        alt: "A close-up detail of the Bryan Reyna illustration."
      },
      {
        src: "../../assets/img/ReynaZoom2.jpg",
        alt: "A close-up detail of the Bryan Reyna illustration."
      },
      {
        src: "../../assets/img/ReynaZoom3.jpg",
        alt: "A close-up detail of the Bryan Reyna illustration."
      }
    ],
    fivesr: [
      {
        src: "../../assets/img/5-SecondRule.jpg",
        alt: "A four-panel comic of a baby dropping a cookie and germs waiting five seconds to eat it."
      },
      {
        src: "../../assets/img/5-SecondRulePanel1.JPG",
        alt: "Panel 1 from 5 Second Rule."
      },
      {
        src: "../../assets/img/5-SecondRulePanel2.JPG",
        alt: "Panel 2 from 5 Second Rule."
      },
      {
        src: "../../assets/img/5-SecondRulePanel3.JPG",
        alt: "Panel 3 from 5 Second Rule."
      },
      {
        src: "../../assets/img/5-SecondRulePanel4.JPG",
        alt: "Panel 4 from 5 Second Rule."
      }
    ],
    ralliart: [
      {
        src: "../../assets/img/RalliART.png",
        alt: "A cartoon illustration of the artist's 2025 Mitsubishi Mirage RALLIART."
      },
      {
        type: "video",
        src: "../../assets/img/RalliaART_Timelapse.MP4",
        poster: "../../assets/img/RalliART.png",
        alt: "Timelapse video of the RALLIART drawing."
      }
    ],
    "one-true-king": [
      {
        src: "../../assets/img/OneTrueKing.webp",
        alt: "A satirical representation of the Passion of the Christ featuring LeBron James carrying a cross."
      },
      {
        src: "../../assets/img/OneTrueKingZoom1.webp",
        alt: "A close-up detail of One True King."
      },
      {
        src: "../../assets/img/OneTrueKingDigital.jpg",
        alt: "A digital version of One True King."
      }
    ],
    "gaby-n-diego": [
      {
        src: "../../assets/img/GabyNDiego.jpg",
        alt: "A comic book cover of an embracing couple."
      },
      {
        src: "../../assets/img/GabyNDiegoZoom1.PNG",
        alt: "A close-up detail of the Gaby N Diego comic book cover."
      },
      {
        src: "../../assets/img/GabyNDiegoZoom2.webp",
        alt: "Another close-up detail of the Gaby N Diego comic book cover."
      }
    ],
    "shy-guys": [
      {
        src: "../../assets/img/ShyGuys.webp",
        alt: "Seven cute, round characters with big eyes, in different colors, sitting in a green leafy landscape."
      },
      {
        src: "../../assets/img/ShyGuysWide.webp",
        alt: "A wide view of the Shy Guys painting."
      },
      {
        src: "../../assets/img/ShyGuysZoom1.jpg",
        alt: "A close-up detail of the left side of the Shy Guys painting."
      },
      {
        src: "../../assets/img/ShyGuysZoom2.jpg",
        alt: "A close-up detail of the right side of the Shy Guys painting."
      }
    ],
    requiem: [
      "../../assets/img/RequiemCover.png",
      "../../assets/img/RequiemNoCover.png",
      "../../assets/img/RequiemZoom1.jpg",
      "../../assets/img/RequiemZoomArm.PNG",
      "../../assets/img/RequiemZoomShadow.PNG"
    ],
    "tres-tragos-tristes": [
      {
        src: "../../assets/img/TresTragosTristes.jpeg",
        alt: "Three Hispanic women playing instruments in a plaza, painted in an abstract style."
      },
      {
        src: "../../assets/img/TTT1.jpg",
        alt: "A seated woman playing the bongos.",
        panY: true,
        panInitial: 50
      },
      {
        src: "../../assets/img/TTT2.jpg",
        alt: "A woman playing an upright bass with a church steeple in the background.",
        panY: true,
        panInitial: 10
      },
      {
        src: "../../assets/img/TTT3.jpg",
        alt: "A woman playing a trombone.",
        panY: true,
        panInitial: 10
      },
      {
        src: "../../assets/img/TresTragosTristesDigital.png",
        alt: "A digital illustration of three women playing instruments in a colorful plaza."
      }
    ]
  };

  class VerticalImagePan {
    constructor(element) {
      this.element = element;
      this.image = element.querySelector('img');
      this.dragging = false;
      this.lastY = 0;
      this.initialPosition = 50;
      this.position = 50;

      if (!this.image) return;

      element.addEventListener('pointerdown', (event) => {
        if (!this.element.dataset.panY || event.target.closest('button')) return;

        this.dragging = true;
        this.lastY = event.clientY;
        this.element.classList.add('is-panning');
        this.element.setPointerCapture(event.pointerId);
      });

      element.addEventListener('pointermove', (event) => {
        if (!this.dragging) return;

        const deltaY = event.clientY - this.lastY;
        this.lastY = event.clientY;

        const nextPosition = Math.min(
          100,
          Math.max(0, this.position - (deltaY / this.element.clientHeight) * 100)
        );

        this.position = nextPosition;
        this.image.style.objectPosition = `50% ${nextPosition}%`;
      });

      const stopDragging = () => {
        if (!this.dragging) return;
        this.dragging = false;
        this.element.classList.remove('is-panning');
      };

      element.addEventListener('pointerup', stopDragging);
      element.addEventListener('pointercancel', stopDragging);
      element.addEventListener('lostpointercapture', stopDragging);
    }

    setImage(image) {
      this.initialPosition = typeof image === 'string'
        ? 50
        : Number(image.panInitial ?? 50);
      this.position = this.initialPosition;

      if (typeof image !== 'string' && image.panY) {
        this.element.dataset.panY = 'true';
        this.image.style.objectPosition = `50% ${this.position}%`;
      } else {
        delete this.element.dataset.panY;
        this.element.classList.remove('is-panning');
        this.image.style.removeProperty('object-position');
      }
    }
  }

  document.querySelectorAll('[data-image-gallery]').forEach((gallery) => {
    const images = imageGalleries[gallery.dataset.imageGallery];
    const rightButton = gallery.querySelector('.right-arrow');
    const leftButton = gallery.querySelector('.left-arrow');
    const mainImage = gallery.querySelector('img');

    if (!images) {
      console.error(`Unknown image gallery: ${gallery.dataset.imageGallery}`);
      return;
    }
    if (!rightButton || !leftButton || !mainImage) return;

    let currentIndex = 0;
    let updateSequence = 0;
    const verticalPan = new VerticalImagePan(gallery);
    const stagedImage = mainImage.cloneNode(false);
    stagedImage.removeAttribute('loading');
    stagedImage.hidden = true;
    mainImage.after(stagedImage);
    let visibleImage = mainImage;
    const hasVideo = images.some((image) =>
      typeof image !== 'string' && image.type === 'video'
    );
    const mainVideo = hasVideo ? document.createElement('video') : null;

    if (mainVideo) {
      mainVideo.className = 'gallery-video';
      mainVideo.autoplay = true;
      mainVideo.muted = true;
      mainVideo.controls = true;
      mainVideo.playsInline = true;
      mainVideo.preload = 'metadata';
      mainVideo.hidden = true;
      gallery.insertBefore(mainVideo, mainImage.nextSibling);
    }

    const decodedImages = new Map();
    const decodeImage = (src) => {
      if (!decodedImages.has(src)) {
        const preload = new Image();
        preload.src = src;
        decodedImages.set(src, preload.decode());
      }
      return decodedImages.get(src);
    };

    const preloadAdjacentImages = () => {
      const nextIndex = (currentIndex + 1) % images.length;
      const previousIndex = (currentIndex - 1 + images.length) % images.length;
      const adjacentIndexes = [...new Set([nextIndex, previousIndex])];

      adjacentIndexes.forEach((index) => {
        const image = images[index];
        if (typeof image === 'string' || image.type !== 'video') {
          decodeImage(typeof image === 'string' ? image : image.src);
        }
      });
    };

    const updateImage = async () => {
      const sequence = ++updateSequence;
      const image = images[currentIndex];
      const isVideo = typeof image !== 'string' && image.type === 'video';

      if (isVideo && mainVideo) {
        visibleImage.hidden = true;
        stagedImage.hidden = true;
        mainVideo.hidden = false;
        mainVideo.setAttribute('aria-label', image.alt);
        mainVideo.poster = image.poster || '';
        mainVideo.src = image.src;
        mainVideo.load();
      } else {
        if (mainVideo && !mainVideo.hidden) {
          mainVideo.pause();
          mainVideo.removeAttribute('src');
          mainVideo.load();
          mainVideo.hidden = true;
        }

        const src = typeof image === 'string' ? image : image.src;
        await decodeImage(src);
        if (sequence !== updateSequence) return;

        const nextImage = visibleImage === mainImage ? stagedImage : mainImage;
        nextImage.hidden = true;
        nextImage.src = src;
        if (typeof image !== 'string') nextImage.alt = image.alt;
        if (gallery.dataset.imageGallery === 'shy-guys') {
          nextImage.classList.toggle('rectangle-focus', currentIndex === 0);
        }
        await nextImage.decode();
        if (sequence !== updateSequence) return;
        visibleImage.hidden = true;
        nextImage.hidden = false;
        visibleImage = nextImage;
        verticalPan.image = visibleImage;
      }

      verticalPan.setImage(image);
      preloadAdjacentImages();
    };

    const currentImageData = images[0];
    if (typeof currentImageData === 'string' || currentImageData.type !== 'video') {
      decodeImage(typeof currentImageData === 'string'
        ? currentImageData
        : currentImageData.src);
    }
    preloadAdjacentImages();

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
