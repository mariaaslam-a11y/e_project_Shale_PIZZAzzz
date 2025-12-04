// Auto play is already enabled via data attributes.
// But you can add extra JS for smooth looping if needed:
const pizzaCarousel = document.querySelector('#pizzaCarousel');
const carousel = new bootstrap.Carousel(pizzaCarousel, {
  interval: 1000,  // 1 seconds
  ride: 'carousel'
});

console.log("Pizza gallery ready!");

