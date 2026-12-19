// Lightweight, reusable top-bound flipbook for collection detail pages.
(function () {
  document.querySelectorAll('[data-flipbook]').forEach((flipbook) => {
    const instance = flipbook.closest('.flipbook-instance');
    const dataElement = instance && instance.querySelector('[data-flipbook-pages]');
    const sheet = flipbook.querySelector('.flipbook-sheet');
    const currentImage = sheet && sheet.querySelector('img');
    const underlay = flipbook.querySelector('.flipbook-underlay');
    const underlayImage = underlay && underlay.querySelector('img');
    const rightButton = flipbook.querySelector('.right-arrow');
    const leftButton = flipbook.querySelector('.left-arrow');

    if (!dataElement || !sheet || !currentImage || !underlay || !underlayImage || !rightButton || !leftButton) {
      console.error('Could not initialize flipbook: required elements are missing.');
      return;
    }

    let pages;
    try {
      pages = JSON.parse(dataElement.textContent);
    } catch (error) {
      console.error('Could not initialize flipbook: page data is invalid JSON.', error);
      return;
    }

    if (!Array.isArray(pages) || pages.length === 0 || pages.some((page) => !page.src || !page.alt)) {
      console.error('Could not initialize flipbook: each page needs a source and alt text.');
      return;
    }

    let currentIndex = 0;
    let pendingIndex = null;
    let animationTimer = null;

    const preloadAdjacentPages = () => {
      [currentIndex - 1, currentIndex + 1].forEach((index) => {
        if (index < 0 || index >= pages.length) return;
        const image = new Image();
        image.src = pages[index].src;
      });
    };

    const finishTurn = () => {
      if (pendingIndex === null) return;
      if (animationTimer !== null) {
        window.clearTimeout(animationTimer);
        animationTimer = null;
      }

      currentIndex = pendingIndex;
      pendingIndex = null;
      underlay.hidden = false;
      sheet.hidden = true;
      sheet.classList.add('is-resetting');
      currentImage.src = pages[currentIndex].src;
      currentImage.alt = pages[currentIndex].alt;
      underlayImage.src = pages[currentIndex].src;
      underlayImage.alt = pages[currentIndex].alt;
      sheet.classList.remove('is-turning-forward', 'is-turning-backward');
      sheet.classList.remove('is-cover-turn');
      sheet.style.animation = 'none';
      sheet.style.removeProperty('transform');
      preloadAdjacentPages();
      window.requestAnimationFrame(() => sheet.classList.remove('is-resetting'));
    };

    const turnPage = (direction) => {
      if (pendingIndex !== null) return;

      const nextIndex = currentIndex + direction;
      if (nextIndex < 0 || nextIndex >= pages.length) return;

      pendingIndex = nextIndex;
      sheet.hidden = false;
      sheet.classList.remove('is-resetting');
      sheet.style.removeProperty('animation');
      if (direction > 0) {
        underlayImage.src = pages[nextIndex].src;
        underlayImage.alt = '';
      } else {
        currentImage.src = pages[nextIndex].src;
        currentImage.alt = pages[nextIndex].alt;
        underlayImage.src = pages[currentIndex].src;
        underlayImage.alt = pages[currentIndex].alt;
      }
      underlay.hidden = false;
      sheet.classList.remove('is-turning-forward', 'is-turning-backward');
      if (direction < 0) {
        sheet.style.transform = 'rotateX(180deg)';
      } else {
        sheet.style.removeProperty('transform');
      }
      sheet.classList.toggle(
        'is-cover-turn',
        (currentIndex === 0 && direction > 0) || (nextIndex === 0 && direction < 0)
      );

      window.requestAnimationFrame(() => {
        sheet.classList.add(direction > 0 ? 'is-turning-forward' : 'is-turning-backward');
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          window.requestAnimationFrame(finishTurn);
        } else {
          animationTimer = window.setTimeout(finishTurn, 800);
        }
      });
    };

    sheet.addEventListener('transitionend', (event) => {
      if (event.target === sheet && event.propertyName === 'transform') finishTurn();
    });
    sheet.addEventListener('animationend', (event) => {
      if (event.target === sheet) finishTurn();
    });

    rightButton.addEventListener('click', () => turnPage(1));
    leftButton.addEventListener('click', () => turnPage(-1));

    flipbook.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowUp' || event.key === 'PageDown') {
        event.preventDefault();
        turnPage(1);
      } else if (event.key === 'ArrowDown' || event.key === 'PageUp') {
        event.preventDefault();
        turnPage(-1);
      }
    });

    currentImage.src = pages[0].src;
    currentImage.alt = pages[0].alt;
    preloadAdjacentPages();
  });
})();
