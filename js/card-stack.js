// Sticky card stacking effect for module cards
class CardStack {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
    if (!this.container) return;

    this.cards = this.container.querySelectorAll('.module-card');
    this.init();
  }

  init() {
    // Set initial styles for cards
    this.cards.forEach((card, index) => {
      card.style.position = 'sticky';
      card.style.top = `${60 + index * 20}px`;
      card.setAttribute('data-card-index', index);
    });

    // Listen to scroll events
    window.addEventListener('scroll', () => this.handleScroll());
  }

  handleScroll() {
    const containerRect = this.container.getBoundingClientRect();
    const containerTop = containerRect.top;
    const containerHeight = containerRect.height;
    const viewportHeight = window.innerHeight;

    this.cards.forEach((card, index) => {
      const cardRect = card.getBoundingClientRect();
      const cardDistanceFromTop = cardRect.top - containerTop;

      // Calculate scale based on how far the card has scrolled past
      let scale = 1;
      let opacity = 1;
      let zIndex = this.cards.length - index;

      // If card is above viewport, scale it down
      if (cardDistanceFromTop < 0) {
        const scrollAmount = Math.abs(cardDistanceFromTop);
        const maxScroll = viewportHeight * 0.5;
        const progress = Math.min(scrollAmount / maxScroll, 1);
        const targetScale = Math.max(0.85, 1 - progress * 0.15);
        scale = targetScale;
        zIndex = index;
      }

      // Apply transforms
      card.style.transform = `scale(${scale})`;
      card.style.opacity = opacity;
      card.style.zIndex = zIndex;
      card.style.transformOrigin = 'center top';
      card.style.transition = 'transform 0.3s cubic-bezier(0.23, 1, 0.320, 1)';
    });
  }
}

// Initialize card stack when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new CardStack('.me-content-horizontal');
  });
} else {
  new CardStack('.me-content-horizontal');
}
