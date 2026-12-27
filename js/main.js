import { getData } from './api.js';
import { renderPictures } from './render.js';
import { initializeFilters } from './filters.js';
import './upload-form.js';

getData()
  .then((photos) => {
    renderPictures(photos);
    initializeFilters(photos);
  })
  .catch(() => {
    const message = document.createElement('p');
    message.classList.add('data-error');
    message.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
    document.querySelector('.pictures').before(message);
  });
