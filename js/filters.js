import { renderPictures } from './render.js';
import { debounce } from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const ACTIVE_CLASS = 'img-filters__button--active';
const filters = document.querySelector('.img-filters');

const getRandomPhotos = (photos) => {
  const remainingPhotos = photos.slice();
  const randomPhotos = [];

  while (randomPhotos.length < RANDOM_PHOTOS_COUNT && remainingPhotos.length > 0) {
    const index = Math.floor(Math.random() * remainingPhotos.length);
    const [photo] = remainingPhotos.splice(index, 1);
    randomPhotos.push(photo);
  }

  return randomPhotos;
};

const filterPhotos = (photos, filterId) => {
  switch (filterId) {
    case 'filter-random':
      return getRandomPhotos(photos);
    case 'filter-discussed':
      return photos.slice().sort((a, b) => b.comments.length - a.comments.length);
    default:
      return photos;
  }
};

const initFilters = (photos) => {
  filters.classList.remove('img-filters--inactive');

  const updatePictures = debounce((filterId) => {
    renderPictures(filterPhotos(photos, filterId));
  });

  filters.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    filters.querySelector(`.${ACTIVE_CLASS}`).classList.remove(ACTIVE_CLASS);
    button.classList.add(ACTIVE_CLASS);
    updatePictures(button.id);
  });
};

export { initFilters };
