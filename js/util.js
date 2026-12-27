const showMessage = (type) => {
  const message = document.querySelector(`#${type}`).content.firstElementChild.cloneNode(true);

  function closeMessage() {
    message.remove();
    document.removeEventListener('keydown', onMessageKeydown);
  }

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeMessage();
    }
  }

  message.querySelector('button').addEventListener('click', closeMessage);
  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onMessageKeydown);
  document.body.appendChild(message);
};

export { showMessage };
