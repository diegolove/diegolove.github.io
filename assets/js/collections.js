// Lightweight, reusable top-bound flipbook for collection detail pages.
(function () {
  document.querySelectorAll('[data-flipbook]').forEach((flipbook) => {
    const instance = flipbook.closest('.flipbook-instance');
    const dataElement = instance && instance.querySelector('[data-flipbook-pages]');
    const sheet = flipbook.querySelector('.flipbook-sheet');
    const currentImage = sheet && sheet.querySelector('img');
    const underlay = flipbook.querySelector('.flipbook-underlay');
    const underlayImage = underlay && underlay.querySelector('img');
    const status = instance && instance.querySelector('[data-flipbook-status]');

    if (!dataElement || !sheet || !currentImage || !underlay || !underlayImage || !status) {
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

    if (!Array.isArray(pages) || pages.length === 0 || pages.some((page) => !page.src || !page.alt || !page.label)) {
      console.error('Could not initialize flipbook: each page needs a source, alt text, and label.');
      return;
    }

    let currentIndex = 0;
    let pendingIndex = null;
    let pointerStartY = null;
    let animationTimer = null;

    const updateStatus = () => {
      status.textContent = `${pages[currentIndex].label} · ${currentIndex + 1} of ${pages.length}`;
    };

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
      sheet.classList.add('is-resetting');
      currentImage.src = pages[currentIndex].src;
      currentImage.alt = pages[currentIndex].alt;
      sheet.classList.remove('is-turning-forward', 'is-turning-backward');
      underlay.hidden = true;
      underlayImage.removeAttribute('src');
      updateStatus();
      preloadAdjacentPages();
      window.requestAnimationFrame(() => sheet.classList.remove('is-resetting'));
    };

    const turnPage = (direction) => {
      if (pendingIndex !== null) return;

      const nextIndex = currentIndex + direction;
      if (nextIndex < 0 || nextIndex >= pages.length) return;

      pendingIndex = nextIndex;
      underlayImage.src = pages[nextIndex].src;
      underlayImage.alt = '';
      underlay.hidden = false;
      sheet.classList.remove('is-turning-forward', 'is-turning-backward');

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

    flipbook.addEventListener('pointerdown', (event) => {
      if ((event.pointerType === 'mouse' && event.button !== 0) || pendingIndex !== null) return;
      pointerStartY = event.clientY;
      flipbook.classList.add('is-dragging');
      flipbook.setPointerCapture(event.pointerId);
    });

    flipbook.addEventListener('pointerup', (event) => {
      if (pointerStartY === null) return;

      const deltaY = event.clientY - pointerStartY;
      const threshold = Math.max(48, flipbook.clientHeight * 0.08);
      pointerStartY = null;
      flipbook.classList.remove('is-dragging');

      if (deltaY <= -threshold) turnPage(1);
      else if (deltaY >= threshold) turnPage(-1);
    });

    const cancelPointer = () => {
      pointerStartY = null;
      flipbook.classList.remove('is-dragging');
    };

    flipbook.addEventListener('pointercancel', cancelPointer);
    flipbook.addEventListener('lostpointercapture', cancelPointer);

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
    updateStatus();
    preloadAdjacentPages();
  });
})();
