import { resetImageEditor } from './image-editor.js';

const MAX_HASHTAGS = 5;
const MAX_DESCRIPTION_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const cancelButton = form.querySelector('.img-upload__cancel');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');

const pristine = new window.Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-error',
}, false);

const getHashtags = (value) => value.trim().toLowerCase().split(/\s+/).filter(Boolean);

pristine.addValidator(hashtagsInput,
  (value) => getHashtags(value).every((hashtag) => HASHTAG_PATTERN.test(hashtag)),
  'Хэштег начинается с # и содержит от 1 до 19 букв или цифр после #.', 3, true);

pristine.addValidator(hashtagsInput,
  (value) => getHashtags(value).length <= MAX_HASHTAGS,
  'Можно указать не больше пяти хэштегов.', 2, true);

pristine.addValidator(hashtagsInput,
  (value) => {
    const hashtags = getHashtags(value);
    return new Set(hashtags).size === hashtags.length;
  },
  'Хэштеги не должны повторяться.', 1, true);

pristine.addValidator(descriptionInput,
  (value) => value.length <= MAX_DESCRIPTION_LENGTH,
  'Комментарий должен содержать не больше 140 символов.');

const closeEditor = () => {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  form.reset();
  resetImageEditor();
  pristine.reset();
};

fileInput.addEventListener('change', () => {
  if (fileInput.files.length) {
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }
});

cancelButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeEditor();
});

document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape' && !overlay.classList.contains('hidden')
    && document.activeElement !== hashtagsInput && document.activeElement !== descriptionInput) {
    evt.preventDefault();
    closeEditor();
  }
});

form.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});
