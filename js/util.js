const DEFAULT_DELAY = 500;
const messageTemplates = {
  success: document.querySelector('#success').content.firstElementChild,
  error: document.querySelector('#error').content.firstElementChild,
};

const isEscapeKey = (evt) => evt.key === 'Escape';

const showMessage = (type) => {
  const message = messageTemplates[type].cloneNode(true);

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onMessageKeydown, true);
  };

  function onMessageKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  const onMessageClick = (evt) => {
    if (evt.target === message || evt.target.closest('button')) {
      closeMessage();
    }
  };

  message.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onMessageKeydown, true);
  document.body.appendChild(message);
};

// Функция взята из интернета и доработана
// Источник - https://www.freecodecamp.org/news/javascript-debounce-example
function debounce(callback, timeoutDelay = DEFAULT_DELAY) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
}

export { showMessage, debounce, isEscapeKey };
