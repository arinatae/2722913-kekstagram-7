import { openBigPicture } from './big-picture.js';

const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesList = document.querySelector('.pictures__list');

const createPicture = (photo) => {
  const picture = pictureTemplate.cloneNode(true);

  const image = picture.querySelector('.picture__img');
  image.src = photo.url;
  image.alt = photo.description;

  picture.querySelector('.picture__likes').textContent = photo.likes;
  picture.querySelector('.picture__comments').textContent = photo.comments.length;

  const onPictureClick = (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  };

  picture.addEventListener('click', onPictureClick);
  return picture;
};

const renderPictures = (photos) => {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.appendChild(createPicture(photo));
  });

  picturesList.replaceChildren(fragment);
};

export { renderPictures };
