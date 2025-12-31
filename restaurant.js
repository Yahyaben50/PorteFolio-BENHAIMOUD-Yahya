const screens = document.querySelectorAll('.screen');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close');

screens.forEach(screen => {
    screen.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = screen.src;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Fermer en cliquant sur le fond
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});
