import { getData } from './api.js';
import { renderPictures } from './render.js';
import './upload-form.js';

getData()
  .then(renderPictures)
  .catch(() => {
    const message = document.createElement('p');
    message.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
    document.querySelector('.pictures').before(message);
  });
