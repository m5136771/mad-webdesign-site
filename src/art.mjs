// Flat pictures for the sample phone, one per trade. 320 x 190.
const wrap = (trade, inner) =>
  `<svg class="art" data-for="${trade}" viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;

const pine = (x, h, w) =>
  `<rect x="${x - 3}" y="${150 - h}" width="6" height="${h}" fill="#7A4B2A"/><ellipse cx="${x}" cy="${150 - h}" rx="${w}" ry="${w * 0.62}" fill="#1F5C3A"/><ellipse cx="${x + w * 0.35}" cy="${150 - h - w * 0.45}" rx="${w * 0.66}" ry="${w * 0.45}" fill="#2B7449"/>`;

const checks = Array.from({ length: 4 }, (_, row) =>
  Array.from({ length: 11 }, (_, col) =>
    (row + col) % 2 ? '' : `<rect x="${col * 32 - 16}" y="${row * 32 + 86}" width="32" height="32" fill="#D7372F"/>`).join('')).join('');

export const art = {
  cleaning: wrap('cleaning', `
    <rect width="320" height="190" fill="#BFE3F2"/>
    <rect x="58" y="18" width="204" height="150" fill="#fff"/>
    <rect x="68" y="28" width="184" height="130" fill="#8CC4DB"/>
    <path d="M68 28h100l54 66-72 58-82-100z" fill="#E9F8FF"/>
    <g transform="rotate(-39 186 123)"><rect x="134" y="118" width="104" height="11" rx="2" fill="#163459"/><rect x="180" y="128" width="12" height="64" rx="6" fill="#F2B705"/></g>
    <rect x="46" y="164" width="228" height="12" fill="#fff"/>
    <rect y="176" width="320" height="14" fill="#7DB3C9"/>`),
  food: wrap('food', `
    <rect width="320" height="190" fill="#F6D9A8"/>
    <rect y="86" width="320" height="104" fill="#fff"/>${checks}
    <circle cx="160" cy="98" r="66" fill="#fff"/><circle cx="160" cy="98" r="48" fill="#F1F1EC"/>
    <path d="M120 92a40 26 0 0 1 80 0z" fill="#fff" stroke="#E2DFD3" stroke-width="2"/>
    <path d="M118 94h84c0 24-18 34-42 34s-42-10-42-34z" fill="#5A2A1B"/>
    <circle cx="144" cy="104" r="4" fill="#8A4630"/><circle cx="164" cy="111" r="4" fill="#8A4630"/><circle cx="182" cy="102" r="4" fill="#8A4630"/>
    <path d="M176 82c8-14 22-14 26-6-6 10-18 12-26 6z" fill="#2F8F4E"/>
    <g fill="#163459"><rect x="62" y="56" width="5" height="96" rx="2"/><rect x="54" y="42" width="3" height="30"/><rect x="63" y="42" width="3" height="30"/><rect x="72" y="42" width="3" height="30"/><rect x="54" y="68" width="21" height="6" rx="3"/><path d="M250 42c12 8 14 40 6 60h-6z"/><rect x="250" y="96" width="6" height="56" rx="2"/></g>`),
  yard: wrap('yard', `
    <rect width="320" height="190" fill="#CBE8F4"/><circle cx="258" cy="42" r="20" fill="#FFC72C"/>
    ${pine(40, 104, 30)}${pine(86, 82, 24)}${pine(284, 92, 27)}
    <path d="M150 78l46-32 46 32v64h-92z" fill="#fff"/><path d="M140 82l56-40 56 40-6 7-50-35-50 35z" fill="#B23A2E"/><rect x="186" y="104" width="20" height="38" fill="#163459"/><rect x="160" y="98" width="16" height="18" fill="#8CC4DB"/><rect x="216" y="98" width="16" height="18" fill="#8CC4DB"/>
    <rect y="140" width="320" height="50" fill="#4FA34F"/>
    <path d="M60 140h34L42 190h-60zM128 140h34l-10 50h-64zM196 140h34l32 50h-64zM264 140h34l76 50h-64z" fill="#6DBB5E"/>`),
  painting: wrap('painting', `
    <rect width="320" height="190" fill="#F3EEE6"/>
    <path d="M0 0h196v34h-10v30h12v32h-14v34h10v34H0z" fill="#E4572E"/>
    <rect y="164" width="320" height="26" fill="#C9B79C"/><rect y="156" width="320" height="10" fill="#fff"/>
    <rect x="172" y="50" width="34" height="78" rx="5" fill="#F0815F"/><rect x="180" y="50" width="6" height="78" fill="#F7A88F"/>
    <path d="M189 50V38h50v62h28" fill="none" stroke="#163459" stroke-width="6" stroke-linejoin="round"/><rect x="262" y="92" width="58" height="16" rx="8" fill="#163459"/>`),
  salon: wrap('salon', `
    <rect width="320" height="190" fill="#6B2D5C"/>
    <circle cx="118" cy="88" r="66" fill="#F2A7B8"/><circle cx="118" cy="88" r="54" fill="#FBE6EA"/><path d="M80 116l62-74 12 8-64 76z" fill="#fff"/>
    <g transform="rotate(18 246 96)"><rect x="222" y="34" width="20" height="124" rx="4" fill="#FFC72C"/>${Array.from({ length: 13 }, (_, i) => `<rect x="240" y="${40 + i * 9}" width="28" height="4" rx="2" fill="#FFC72C"/>`).join('')}</g>
    <rect y="172" width="320" height="18" fill="#4B1D40"/>`),
};
