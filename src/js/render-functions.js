import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

const lightbox = GLightbox({
  selector: '.gallery a',
  loop: true,
});

export function createGallery(images) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => `
      <li class="gallery-item">
        <a class="gallery-link" href="${largeImageURL}" data-description='${tags}'>
          <img class="gallery-image" src="${webformatURL}" alt="${tags}" />
        </a>
        <ul class="stats">
          <li><b>Likes</b><span>${likes}</span></li>
          <li><b>Views</b><span>${views}</span></li>
          <li><b>Comments</b><span>${comments}</span></li>
          <li><b>Downloads</b><span>${downloads}</span></li>
        </ul>
      </li>`
    )
    .join('');

  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
}

export function clearGallery() {
  gallery.innerHTML = '';
}

export function showLoader() {
  loader.classList.add('is-visible');
}

export function hideLoader() {
  loader.classList.remove('is-visible');
}
