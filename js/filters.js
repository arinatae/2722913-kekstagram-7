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
      return photos.slice().sort((firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length);
    default:
      return photos;
  }
};

const initializeFilters = (photos) => {
  let activeButton = filters.querySelector(`.${ACTIVE_CLASS}`);
  filters.classList.remove('img-filters--inactive');

  const updatePictures = debounce((filterId) => {
    renderPictures(filterPhotos(photos, filterId));
  });

  const onFiltersClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    if (button !== activeButton) {
      activeButton.classList.remove(ACTIVE_CLASS);
      button.classList.add(ACTIVE_CLASS);
      activeButton = button;
    }
    updatePictures(button.id);
  };

  filters.addEventListener('click', onFiltersClick);
};

export { initializeFilters };
