import type { KeyboardLayout, KeyDef } from '@/types';

const row0: KeyDef[] = [
  { code: 'Backquote',   label: '`', shiftLabel: '~',  finger: 'left-pinky',  col: 0,  row: 0 },
  { code: 'Digit1',      label: '1', shiftLabel: '!',  finger: 'left-pinky',  col: 1,  row: 0 },
  { code: 'Digit2',      label: '2', shiftLabel: '@',  finger: 'left-ring',   col: 2,  row: 0 },
  { code: 'Digit3',      label: '3', shiftLabel: '#',  finger: 'left-middle', col: 3,  row: 0 },
  { code: 'Digit4',      label: '4', shiftLabel: '$',  finger: 'left-index',  col: 4,  row: 0 },
  { code: 'Digit5',      label: '5', shiftLabel: '%',  finger: 'left-index',  col: 5,  row: 0 },
  { code: 'Digit6',      label: '6', shiftLabel: '^',  finger: 'right-index', col: 6,  row: 0 },
  { code: 'Digit7',      label: '7', shiftLabel: '&',  finger: 'right-index', col: 7,  row: 0 },
  { code: 'Digit8',      label: '8', shiftLabel: '*',  finger: 'right-middle',col: 8,  row: 0 },
  { code: 'Digit9',      label: '9', shiftLabel: '(',  finger: 'right-ring',  col: 9,  row: 0 },
  { code: 'Digit0',      label: '0', shiftLabel: ')',  finger: 'right-pinky', col: 10, row: 0 },
  { code: 'Minus',       label: '-', shiftLabel: '_',  finger: 'right-pinky', col: 11, row: 0 },
  { code: 'Equal',       label: '=', shiftLabel: '+',  finger: 'right-pinky', col: 12, row: 0 },
  { code: 'Backspace',   label: '⌫',                   finger: 'right-pinky', col: 13, row: 0, width: 2, isSpecial: true },
];

const row1: KeyDef[] = [
  { code: 'Tab',         label: 'Tab',                 finger: 'left-pinky',  col: 0,   row: 1, width: 1.5, isSpecial: true },
  { code: 'KeyQ',        label: 'Q', shiftLabel: 'Q',  finger: 'left-pinky',  col: 1.5, row: 1 },
  { code: 'KeyW',        label: 'W', shiftLabel: 'W',  finger: 'left-ring',   col: 2.5, row: 1 },
  { code: 'KeyE',        label: 'E', shiftLabel: 'E',  finger: 'left-middle', col: 3.5, row: 1 },
  { code: 'KeyR',        label: 'R', shiftLabel: 'R',  finger: 'left-index',  col: 4.5, row: 1 },
  { code: 'KeyT',        label: 'T', shiftLabel: 'T',  finger: 'left-index',  col: 5.5, row: 1 },
  { code: 'KeyY',        label: 'Y', shiftLabel: 'Y',  finger: 'right-index', col: 6.5, row: 1 },
  { code: 'KeyU',        label: 'U', shiftLabel: 'U',  finger: 'right-index', col: 7.5, row: 1 },
  { code: 'KeyI',        label: 'I', shiftLabel: 'I',  finger: 'right-middle',col: 8.5, row: 1 },
  { code: 'KeyO',        label: 'O', shiftLabel: 'O',  finger: 'right-ring',  col: 9.5, row: 1 },
  { code: 'KeyP',        label: 'P', shiftLabel: 'P',  finger: 'right-pinky', col: 10.5,row: 1 },
  { code: 'BracketLeft', label: '[', shiftLabel: '{',  finger: 'right-pinky', col: 11.5,row: 1 },
  { code: 'BracketRight',label: ']', shiftLabel: '}',  finger: 'right-pinky', col: 12.5,row: 1 },
  { code: 'Backslash',   label: '\\',shiftLabel: '|',  finger: 'right-pinky', col: 13.5,row: 1, width: 1.5 },
];

const row2: KeyDef[] = [
  { code: 'CapsLock',    label: 'Caps',                finger: 'left-pinky',  col: 0,   row: 2, width: 1.75, isSpecial: true },
  { code: 'KeyA',        label: 'A', shiftLabel: 'A',  finger: 'left-pinky',  col: 1.75,row: 2 },
  { code: 'KeyS',        label: 'S', shiftLabel: 'S',  finger: 'left-ring',   col: 2.75,row: 2 },
  { code: 'KeyD',        label: 'D', shiftLabel: 'D',  finger: 'left-middle', col: 3.75,row: 2 },
  { code: 'KeyF',        label: 'F', shiftLabel: 'F',  finger: 'left-index',  col: 4.75,row: 2 },
  { code: 'KeyG',        label: 'G', shiftLabel: 'G',  finger: 'left-index',  col: 5.75,row: 2 },
  { code: 'KeyH',        label: 'H', shiftLabel: 'H',  finger: 'right-index', col: 6.75,row: 2 },
  { code: 'KeyJ',        label: 'J', shiftLabel: 'J',  finger: 'right-index', col: 7.75,row: 2 },
  { code: 'KeyK',        label: 'K', shiftLabel: 'K',  finger: 'right-middle',col: 8.75,row: 2 },
  { code: 'KeyL',        label: 'L', shiftLabel: 'L',  finger: 'right-ring',  col: 9.75,row: 2 },
  { code: 'Semicolon',   label: ';', shiftLabel: ':',  finger: 'right-pinky', col: 10.75,row: 2 },
  { code: 'Quote',       label: "'", shiftLabel: '"',  finger: 'right-pinky', col: 11.75,row: 2 },
  { code: 'Enter',       label: '↵',                   finger: 'right-pinky', col: 12.75,row: 2, width: 2.25, isSpecial: true },
];

const row3: KeyDef[] = [
  { code: 'ShiftLeft',   label: 'Shift',               finger: 'left-pinky',  col: 0,   row: 3, width: 2.25, isSpecial: true },
  { code: 'KeyZ',        label: 'Z', shiftLabel: 'Z',  finger: 'left-pinky',  col: 2.25,row: 3 },
  { code: 'KeyX',        label: 'X', shiftLabel: 'X',  finger: 'left-ring',   col: 3.25,row: 3 },
  { code: 'KeyC',        label: 'C', shiftLabel: 'C',  finger: 'left-middle', col: 4.25,row: 3 },
  { code: 'KeyV',        label: 'V', shiftLabel: 'V',  finger: 'left-index',  col: 5.25,row: 3 },
  { code: 'KeyB',        label: 'B', shiftLabel: 'B',  finger: 'left-index',  col: 6.25,row: 3 },
  { code: 'KeyN',        label: 'N', shiftLabel: 'N',  finger: 'right-index', col: 7.25,row: 3 },
  { code: 'KeyM',        label: 'M', shiftLabel: 'M',  finger: 'right-index', col: 8.25,row: 3 },
  { code: 'Comma',       label: ',', shiftLabel: '<',  finger: 'right-middle',col: 9.25,row: 3 },
  { code: 'Period',      label: '.', shiftLabel: '>',  finger: 'right-ring',  col: 10.25,row: 3 },
  { code: 'Slash',       label: '/', shiftLabel: '?',  finger: 'right-pinky', col: 11.25,row: 3 },
  { code: 'ShiftRight',  label: 'Shift',               finger: 'right-pinky', col: 12.25,row: 3, width: 2.75, isSpecial: true },
];

const row4: KeyDef[] = [
  { code: 'Space', label: 'Space', finger: 'thumb', col: 3.75, row: 4, width: 7.5 },
];

export const EN_QWERTY_LAYOUT: KeyboardLayout = {
  id: 'en',
  name: '英文键盘 / 拼音键盘',
  keys: [...row0, ...row1, ...row2, ...row3, ...row4],
};

/** Map from lowercase character → key code */
export const EN_CHAR_TO_CODE: Record<string, string> = {};
for (const key of EN_QWERTY_LAYOUT.keys) {
  if (!key.isSpecial) {
    if (key.label) EN_CHAR_TO_CODE[key.label.toLowerCase()] = key.code;
    if (key.shiftLabel) EN_CHAR_TO_CODE[key.shiftLabel.toLowerCase()] = key.code;
    EN_CHAR_TO_CODE[' '] = 'Space';
  }
}
