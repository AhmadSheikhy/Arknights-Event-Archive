const lightbox    = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

document.querySelectorAll('.opimg').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;          // copy the source
    lightboxImg.alt = img.alt;          // keep alt text
    lightbox.showModal();               // opens centered, on top of everything
  });
});

/* Click anywhere in the dialog (i.e. the backdrop or the image) closes it */
lightbox.addEventListener('click', () => lightbox.close());