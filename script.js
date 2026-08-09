const galleryItems = document.querySelectorAll('.gallery-item');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let visibleItems = Array.from(galleryItems);
let currentIndex = 0;

function openLightbox(index) {
    if (visibleItems.length === 0) return;
    currentIndex = index;
    const image = visibleItems[currentIndex].querySelector('img');
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
        if (!lightbox.classList.contains('active')) {
            lightboxImage.src = '';
        }
    }, 350);
}

function showImage(index) {
    if (visibleItems.length === 0) return;
    if (index < 0) index = visibleItems.length - 1;
    if (index >= visibleItems.length) index = 0;
    currentIndex = index;
    const image = visibleItems[currentIndex].querySelector('img');
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
}

function showNextImage() {
    showImage(currentIndex + 1);
}

function showPreviousImage() {
    showImage(currentIndex - 1);
}

galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
        const index = visibleItems.indexOf(item);
        openLightbox(index);
    });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', showNextImage);
lightboxPrev.addEventListener('click', showPreviousImage);

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('active')) return;
    switch (event.key) {
        case 'ArrowRight':
            showNextImage();
            break;
        case 'ArrowLeft':
            showPreviousImage();
            break;
        case 'Escape':
            closeLightbox();
            break;
    }
});

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selectedCategory = button.dataset.filter;
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');
        visibleItems = Array.from(galleryItems).filter((item) => {
            const category = item.dataset.category;
            return selectedCategory === 'all' || category === selectedCategory;
        });
        galleryItems.forEach((item) => {
            const category = item.dataset.category;
            const shouldShow = selectedCategory === 'all' || category === selectedCategory;
            item.style.display = shouldShow ? '' : 'none';
        });
        if (lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
});
