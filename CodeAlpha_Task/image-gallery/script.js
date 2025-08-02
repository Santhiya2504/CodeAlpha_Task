const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
const filterButtons = document.querySelectorAll('.filters button');

let currentIndex = 0;
let visibleItems = [];

function updateVisibleItems() {
  visibleItems = Array.from(document.querySelectorAll('.gallery-item')).filter(item => item.style.display !== 'none');
}

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    updateVisibleItems();
    currentIndex = visibleItems.indexOf(item);
    showLightbox(item.querySelector('img').src);
  });
});

function showLightbox(src) {
  lightbox.style.display = 'flex';
  lightboxImg.src = src;
}

function closeLightbox() {
  lightbox.style.display = 'none';
}

function showImage(index) {
  if (visibleItems[index]) {
    lightboxImg.src = visibleItems[index].querySelector('img').src;
  }
}

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  showImage(currentIndex);
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  showImage(currentIndex);
});

closeBtn.addEventListener('click', closeLightbox);

// Filter buttons
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    galleryItems.forEach(item => {
      const category = item.dataset.category;
      item.style.display = (filter === 'all' || filter === category) ? 'block' : 'none';
    });

    updateVisibleItems();
  });
});
