import { openImageEditor, resetImageEditor } from './image-editor.js';
import { sendData } from './api.js';
import { isEscapeKey, showMessage } from './util.js';

const MAX_HASHTAGS = 5;
const MAX_DESCRIPTION_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const submitButton = form.querySelector('.img-upload__submit');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');

const pristine = new window.Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-error',
}, false);

let uploadController = null;
let hashtagError = '';

const validateHashtags = (value) => {
  const hashtags = value.toLowerCase().match(/\S+/g) || [];
  const uniqueHashtags = new Set();
  hashtagError = '';

  if (hashtags.length > MAX_HASHTAGS) {
    hashtagError = 'Можно указать не больше пяти хэштегов.';
    return false;
  }

  return hashtags.every((hashtag) => {
    if (!HASHTAG_PATTERN.test(hashtag)) {
      hashtagError = 'Хэштег начинается с # и содержит от 1 до 19 букв или цифр после #.';
      return false;
    }
    if (uniqueHashtags.has(hashtag)) {
      hashtagError = 'Хэштеги не должны повторяться.';
      return false;
    }
    uniqueHashtags.add(hashtag);
    return true;
  });
};

pristine.addValidator(hashtagsInput, validateHashtags, () => hashtagError);

pristine.addValidator(descriptionInput,
  (value) => value.length <= MAX_DESCRIPTION_LENGTH,
  'Комментарий должен содержать не больше 140 символов.');

const onEditorKeydown = (evt) => {
  const isTextFieldFocused = document.activeElement === hashtagsInput || document.activeElement === descriptionInput;
  if (isEscapeKey(evt) && !isTextFieldFocused) {
    evt.preventDefault();
    form.reset();
  }
};

const onFormReset = () => {
  if (uploadController) {
    uploadController.abort();
    uploadController = null;
  }
  submitButton.disabled = false;
  document.removeEventListener('keydown', onEditorKeydown);
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  resetImageEditor();
  pristine.reset();
};

const onFileInputChange = () => {
  const file = fileInput.files[0];
  if (file) {
    openImageEditor(file);
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onEditorKeydown);
  }
};

const onFormSubmit = async (evt) => {
  evt.preventDefault();

  if (uploadController || !pristine.validate()) {
    return;
  }

  uploadController = new AbortController();
  const { signal } = uploadController;
  submitButton.disabled = true;
  try {
    await sendData(new FormData(form), signal);
  } catch (error) {
    if (!signal.aborted) {
      uploadController = null;
      submitButton.disabled = false;
      showMessage('error');
    }
    return;
  }

  if (!signal.aborted) {
    uploadController = null;
    form.reset();
    showMessage('success');
  }
};

form.addEventListener('reset', onFormReset);
fileInput.addEventListener('change', onFileInputChange);
form.addEventListener('submit', onFormSubmit);
