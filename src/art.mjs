// Pictures for the sample phone, one per trade. Each sample has its own idea,
// so the pictures share nothing but the drawing size. Painting has none: its
// services are the paint chips, drawn in CSS.
const wrap = (trade, box, inner, align = 'xMidYMid') =>
  `<svg class="art" data-for="${trade}" viewBox="0 0 ${box}" preserveAspectRatio="${align} slice" aria-hidden="true">${inner}</svg>`;

// Folded linen on a shelf
const towel = (y, w, color, fold) =>
  `<rect x="${128 - w / 2}" y="${y}" width="${w}" height="25" rx="11" fill="${color}"/><path d="M${128 - w / 2 + 12} ${y + 12.5}H${128 + w / 2 - 3}" stroke="${fold}" stroke-width="2" stroke-linecap="round"/>`;

// Trees and shrubs as a garden designer draws them on a plan
const tree = (x, y, r, color) =>
  `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${color}"/>${Array.from({ length: 10 }, (_, i) => `<path d="M0 0V${-r}" transform="rotate(${i * 36})" stroke="#173F29" stroke-opacity=".45"/>`).join('')}<circle r="2.5" fill="#173F29"/></g>`;

const strand = (i) => {
  const x = -34 + i * 13;
  const colors = ['#3B1D23', '#5B2C30', '#7C4240', '#A2624F', '#C58A6A'];
  return `<path d="M${x} -10C${x + 62} 70 ${x - 48} 130 ${x + 22} 210S${x + 40} 330 ${x - 6} 420" fill="none" stroke="${colors[(i * 3) % 5]}" stroke-width="14"/>`;
};

const slice = (angle) =>
  `<g transform="rotate(${angle}) translate(0 -46)"><ellipse rx="17" ry="13" fill="#C8452F"/><ellipse rx="11" ry="8" fill="#E3775A"/></g>`;

export const art = {
  cleaning: wrap('cleaning', '320 190', `
    <rect width="320" height="190" fill="#DDE5E3"/>
    <rect y="152" width="320" height="9" fill="#B99B78"/><rect y="161" width="320" height="29" fill="#CBD6D3"/>
    ${towel(127, 128, '#F9FAF9', '#D5DCDA')}${towel(101, 122, '#8FA9A6', '#77928E')}${towel(75, 126, '#F9FAF9', '#D5DCDA')}${towel(49, 117, '#C9D5D2', '#ACBDB9')}
    <g transform="translate(-30 0)"><path d="M248 112c2-26-4-46-12-64M250 112c0-24 8-40 18-52" fill="none" stroke="#5F7A66" stroke-width="2.5"/>
    <g fill="#7E9A84"><ellipse cx="236" cy="50" rx="6" ry="12" transform="rotate(-22 236 50)"/><ellipse cx="250" cy="70" rx="5" ry="11" transform="rotate(38 250 70)"/><ellipse cx="234" cy="76" rx="5" ry="11" transform="rotate(-48 234 76)"/><ellipse cx="268" cy="60" rx="5" ry="11" transform="rotate(34 268 60)"/><ellipse cx="262" cy="86" rx="5" ry="10" transform="rotate(58 262 86)"/></g>
    <path d="M232 110h36l-4 42h-28z" fill="#F9FAF9"/></g>`),
  food: wrap('food', '320 190', `
    <circle cx="160" cy="132" r="126" fill="#EFE7DA"/><circle cx="160" cy="132" r="94" fill="#FBF7EF"/>
    <g transform="translate(160 132)"><circle r="68" fill="#D9A441"/><circle r="68" fill="none" stroke="#C48B2C" stroke-width="5"/>
    ${[-62, -20, 24, 66, 180].map(slice).join('')}
    <circle r="21" fill="#F7F1E3"/><g fill="#4E7A3F"><ellipse cx="-5" cy="-4" rx="5" ry="12" transform="rotate(-40)"/><ellipse cx="6" cy="-3" rx="5" ry="12" transform="rotate(42)"/><ellipse cx="-32" cy="22" rx="4" ry="9" transform="rotate(20 -32 22)"/><ellipse cx="36" cy="18" rx="4" ry="9" transform="rotate(-50 36 18)"/></g></g>`, 'xMidYMin'),
  yard: wrap('yard', '320 190', `
    <rect width="320" height="190" fill="#A9C48B"/>
    <path d="M0 0h320v190H0z" fill="none"/><g stroke="#9BB87C" stroke-width="13">${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 27} 0V190"/>`).join('')}</g>
    <path d="M-10 150C70 168 96 96 168 104S262 60 330 74V108C268 96 236 138 170 136S76 204-10 184z" fill="#E9E1CF"/>
    <rect x="176" y="-6" width="108" height="48" fill="#F4F1E8" stroke="#173F29" stroke-width="1.5"/><path d="M176 18h108M230-6v24" stroke="#173F29" stroke-opacity=".5"/>
    <path d="M0 0h118c4 34-26 44-54 42S14 66 0 60z" fill="#7A9C5C"/>
    ${tree(38, 32, 27, '#4F8053')}${tree(88, 22, 18, '#6E9A5B')}${tree(54, 112, 21, '#5E8F58')}${tree(292, 154, 31, '#4F8053')}${tree(238, 166, 18, '#6E9A5B')}${tree(150, 70, 13, '#6E9A5B')}${tree(140, 172, 13, '#5E8F58')}`),
  salon: wrap('salon', '110 400', `<rect width="110" height="400" fill="#4A232A"/>${Array.from({ length: 14 }, (_, i) => strand(i)).join('')}`),
};
