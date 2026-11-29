// Screenshot galleries: clicking a thumbnail shows it as the main image
document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    const main = gallery.querySelector('.gallery-main');
    const buttons = gallery.querySelectorAll('.gallery-thumbs button');

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            main.src = button.dataset.src;
            main.alt = button.dataset.alt;
            buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
        });
    });
});
