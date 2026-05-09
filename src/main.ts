import './style.css';

const displayEl = document.querySelector<HTMLHeadingElement>('#display');
const metaEl = document.querySelector<HTMLParagraphElement>('#meta');

if (!displayEl || !metaEl) {
  throw new Error('Required elements not found');
}

type KeyState = {
  code: string;
  label: string;
};

const activeKeys = new Map<string, KeyState>();

const specialKeyLabels = new Map<string, string>([
  ['MetaLeft', 'Left Cmd'],
  ['MetaRight', 'Right Cmd'],
  ['AltLeft', 'Left Option'],
  ['AltRight', 'Right Option'],
  ['ControlLeft', 'Left Ctrl'],
  ['ControlRight', 'Right Ctrl'],
  ['ContextMenu', 'Context Menu'],
  ['ShiftLeft', 'Left Shift'],
  ['ShiftRight', 'Right Shift'],
  ['Escape', 'Esc'],
  ['Backspace', 'Backspace'],
  ['Tab', 'Tab'],
  ['Enter', 'Enter'],
  ['Space', 'Space'],
  ['ArrowUp', 'Up'],
  ['ArrowDown', 'Down'],
  ['ArrowLeft', 'Left'],
  ['ArrowRight', 'Right']
]);

const normalizePrintableKey = (key: string): string => {
  if (key === ' ') {
    return 'Space';
  }

  if (key.length === 1) {
    return key.toUpperCase();
  }

  return key;
};

const getKeyLabel = (event: KeyboardEvent): string => {
  const preset = specialKeyLabels.get(event.code);

  if (preset) {
    return preset;
  }

  if (event.code.startsWith('Key')) {
    return event.code.slice(3);
  }

  if (event.code.startsWith('Digit')) {
    return event.code.slice(5);
  }

  return normalizePrintableKey(event.key);
};

const render = (): void => {
  if (activeKeys.size === 0) {
    displayEl.textContent = 'Ready';
    metaEl.textContent = 'Focus this page, then press keys';
    return;
  }

  const combo = [...activeKeys.values()].map((item) => item.label).join(' + ');
  const codes = [...activeKeys.values()].map((item) => item.code).join(' / ');

  displayEl.textContent = combo;
  metaEl.textContent = codes;
};

window.addEventListener('keydown', (event) => {
  if (event.code === 'ContextMenu') {
    event.preventDefault();
  }

  activeKeys.set(event.code, {
    code: event.code,
    label: getKeyLabel(event)
  });
  render();
});

window.addEventListener('keyup', (event) => {
  activeKeys.delete(event.code);
  render();
});

window.addEventListener('blur', () => {
  activeKeys.clear();
  render();
});

window.addEventListener('contextmenu', (event) => {
  event.preventDefault();

  if (activeKeys.delete('ContextMenu')) {
    render();
  }
});

render();
