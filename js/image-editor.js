const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const preview = document.querySelector('.img-upload__preview img');
const defaultPreview = preview.src;
const effectPreviews = document.querySelectorAll('.effects__preview');
const scaleValue = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const effectsList = document.querySelector('.effects__list');
const effectLevel = document.querySelector('.img-upload__effect-level');
const effectValue = effectLevel.querySelector('.effect-level__value');
const slider = effectLevel.querySelector('.effect-level__slider');

let currentEffect = 'none';
let imageUrl = '';

const setImagePreview = (file) => {
  if (imageUrl) {
    URL.revokeObjectURL(imageUrl);
  }

  imageUrl = file ? URL.createObjectURL(file) : '';
  preview.src = imageUrl || defaultPreview;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = imageUrl ? `url("${imageUrl}")` : '';
  });
};

const setScale = (scale) => {
  const clampedScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
  scaleValue.value = `${clampedScale}%`;
  preview.style.transform = `scale(${clampedScale / 100})`;
};

smallerButton.addEventListener('click', () => {
  setScale(parseInt(scaleValue.value, 10) - SCALE_STEP);
});

biggerButton.addEventListener('click', () => {
  setScale(parseInt(scaleValue.value, 10) + SCALE_STEP);
});

window.noUiSlider.create(slider, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
  handleAttributes: [{ 'aria-label': 'Глубина эффекта' }],
});

slider.noUiSlider.on('update', ([value]) => {
  const effect = EFFECTS[currentEffect];

  if (effect) {
    effectValue.value = Number(value);
    preview.style.filter = `${effect.filter}(${effectValue.value}${effect.unit})`;
  }
});

const setEffect = (effectName) => {
  currentEffect = effectName;
  const effect = EFFECTS[effectName];

  effectLevel.classList.toggle('hidden', !effect);

  if (!effect) {
    effectValue.value = '';
    preview.style.filter = '';
    return;
  }

  slider.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    step: effect.step,
    start: effect.max,
  });
};

effectsList.addEventListener('change', (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
});

const resetImageEditor = () => {
  setImagePreview();
  setScale(MAX_SCALE);
  setEffect('none');
};

resetImageEditor();

export { setImagePreview, resetImageEditor };
