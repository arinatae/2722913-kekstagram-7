import { isEscapeKey } from './util.js';

const COMMENTS_PER_PAGE = 5;
const AVATAR_SIZE = 35;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.social__comment-total-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentsShown = bigPicture.querySelector('.social__comment-shown-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const cancelButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];

const createComment = (comment) => {
  const element = document.createElement('li');
  element.classList.add('social__comment');

  const img = document.createElement('img');
  img.classList.add('social__picture');
  img.src = comment.avatar;
  img.alt = comment.name;
  img.width = AVATAR_SIZE;
  img.height = AVATAR_SIZE;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = comment.message;

  element.appendChild(img);
  element.appendChild(text);
  return element;
};

const showNextComments = () => {
  const start = socialComments.childElementCount;
  const fragment = document.createDocumentFragment();

  currentComments.slice(start, start + COMMENTS_PER_PAGE).forEach((comment) => {
    fragment.appendChild(createComment(comment));
  });
  socialComments.appendChild(fragment);

  const shownCount = socialComments.childElementCount;
  commentsShown.textContent = shownCount;
  commentsLoader.classList.toggle('hidden', shownCount === currentComments.length);
};

const fillBigPicture = (photo) => {
  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;
  likesCount.textContent = photo.likes;
  commentsCount.textContent = photo.comments.length;
  socialCaption.textContent = photo.description;

  currentComments = photo.comments;
  socialComments.replaceChildren();
  showNextComments();
};

const onCommentsLoaderClick = () => showNextComments();

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onBigPictureKeydown);
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);
  cancelButton.removeEventListener('click', onCancelButtonClick);
  currentComments = [];
};

function onCancelButtonClick() {
  closeBigPicture();
}

function onBigPictureKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

const openBigPicture = (photo) => {
  fillBigPicture(photo);
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onBigPictureKeydown);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
  cancelButton.addEventListener('click', onCancelButtonClick);
};

export { openBigPicture };
