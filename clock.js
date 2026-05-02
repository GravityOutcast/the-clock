const ROW_H  = 36;   
const PAD    = 10;   
const COL_H  = 300;  
const CENTER = COL_H / 2;


  const config = [
  { role: 'ht', digits: [0,1,2],                   label: ''  },
  { role: 'ho', digits: [0,1,2,3,4,5,6,7,8,9],    label: ''    },
  { role: 'mt', digits: [0,1,2,3,4,5],             label: '' },
  { role: 'mo', digits: [0,1,2,3,4,5,6,7,8,9],    label: ''    },
  { role: 'st', digits: [0,1,2,3,4,5],             label: '' },
  { role: 'so', digits: [0,1,2,3,4,5,6,7,8,9],    label: ''    },
  ];

const barMap = {}; 

const clockEl  = document.getElementById('clock');
const labelsEl = document.getElementById('labels');

config.forEach((cfg, idx) => {


if (idx === 2 || idx === 4) {
const sep = document.createElement('div');
sep.className = 'sep';
sep.innerHTML = '<div class="sep-dot"></div><div class="sep-dot"></div>';
clockEl.appendChild(sep);


const lsep = document.createElement('div');
lsep.className = 'lbl-sep';
labelsEl.appendChild(lsep);


}

/* Column wrapper */
const wrap = document.createElement('div');
wrap.className = 'col-wrap';

/* Fixed gold ring */
const indicator = document.createElement('div');
indicator.className = 'indicator';
wrap.appendChild(indicator);

/* Sliding bar */
const bar = document.createElement('div');
bar.className = 'bar';

const numEls = [];
cfg.digits.forEach(d => {
const num = document.createElement('div');
num.className = 'num';
num.textContent = d;
bar.appendChild(num);
numEls.push(num);
});

/* Default position: first digit centred */
bar.style.top = (CENTER - PAD - ROW_H / 2) + 'px';

wrap.appendChild(bar);
clockEl.appendChild(wrap);
barMap[cfg.role] = { bar, numEls };

/* Label */
const lbl = document.createElement('div');
lbl.className = 'lbl';
lbl.textContent = cfg.label;
labelsEl.appendChild(lbl);
});

/* ── Update a single column ─────────────────────────────────── */
/**

- @param {string} role  - column identifier (e.g. ‘ht’)
- @param {number} idx   - index into that column’s digits array
  */
  function setDigit(role, idx) {
  const { bar, numEls } = barMap[role];

/* Slide so that digit[idx] sits exactly at the centre */
const top = CENTER - PAD - (idx * ROW_H) - ROW_H / 2;
bar.style.top = top + 'px';

/* Highlight the active digit */
numEls.forEach((el, i) => el.classList.toggle('active', i === idx));
}

/* ── Tick ───────────────────────────────────────────────────── */
function tick() {
const now = new Date();

const h = now.getHours()  .toString().padStart(2, '0');
const m = now.getMinutes().toString().padStart(2, '0');
const s = now.getSeconds().toString().padStart(2, '0');

setDigit('ht', parseInt(h[0], 10));
setDigit('ho', parseInt(h[1], 10));
setDigit('mt', parseInt(m[0], 10));
setDigit('mo', parseInt(m[1], 10));
setDigit('st', parseInt(s[0], 10));
setDigit('so', parseInt(s[1], 10));
}

tick();
setInterval(tick, 1000);