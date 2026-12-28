(function (root) {
  'use strict';

  // 22 bespoke inline SVG icons matching "Quốc Lộ Sương Mù · Đèn Hậu Huyết Nguyệt" palette.
  // Pure layered vector primitives (no <defs> IDs) so repeated renders never collide in DOM.
  const ICONS = {
    blackwuchang:
      '<circle cx="20" cy="20" r="17" fill="#180a0c" stroke="#991b1b" stroke-width="1.2" opacity="0.9"/>' +
      '<path d="M12 16 L15 6 L25 6 L28 16 Z" fill="#1f2937" stroke="#64748b" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<rect x="10" y="15.5" width="20" height="3.2" rx="1.4" fill="#0f172a" stroke="#94a3b8" stroke-width="1"/>' +
      '<rect x="17" y="7" width="6" height="8" rx="0.8" fill="#dc2626"/>' +
      '<path d="M20 8.5 L20 13.5 M18.4 10.5 L21.6 10.5" stroke="#fde68a" stroke-width="1.2" stroke-linecap="round"/>' +
      '<ellipse cx="14" cy="25" rx="4.5" ry="2.7" transform="rotate(-24 14 25)" fill="none" stroke="#94a3b8" stroke-width="2"/>' +
      '<ellipse cx="20" cy="28" rx="4.5" ry="2.7" transform="rotate(14 20 28)" fill="none" stroke="#e2e8f0" stroke-width="2"/>' +
      '<ellipse cx="26.5" cy="25" rx="4.5" ry="2.7" transform="rotate(-22 26.5 25)" fill="none" stroke="#94a3b8" stroke-width="2"/>' +
      '<path d="M8 28 L11 26 M29 24 L32 22" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/>' +
      '<circle cx="17" cy="21" r="1.1" fill="#ef4444"/><circle cx="23" cy="21" r="1.1" fill="#ef4444"/>',

    godshard:
      '<circle cx="20" cy="20" r="15.5" fill="none" stroke="#7c2d12" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      '<ellipse cx="20" cy="20" rx="16.5" ry="6.2" transform="rotate(-22 20 20)" fill="none" stroke="#f59e0b" stroke-width="1.8" opacity="0.9"/>' +
      '<ellipse cx="20" cy="20" rx="13" ry="4.4" transform="rotate(24 20 20)" fill="none" stroke="#ef4444" stroke-width="1.4" opacity="0.85"/>' +
      '<polygon points="20,5 28,17 24,33 20,36 16,32 12,17" fill="#dc2626" stroke="#fde68a" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<polygon points="20,5 25,18 20,36 17,19" fill="#fbbf24" opacity="0.82"/>' +
      '<polygon points="20,9 23.5,18 20,28 18,18" fill="#fffbeb" opacity="0.9"/>' +
      '<circle cx="20" cy="18" r="2.2" fill="#ffffff" opacity="0.9"/>' +
      '<circle cx="8" cy="11" r="1.2" fill="#fde047"/><circle cx="32" cy="12" r="1" fill="#fca5a5"/><circle cx="31" cy="29" r="1.2" fill="#fbbf24"/>',

    blackheart:
      '<path d="M20 35 C9 27 5 19 6.5 13 C8 7.5 14 6.5 18 11 L20 13.5 L22 11 C26 6.5 32 7.5 33.5 13 C35 19 31 27 20 35 Z" fill="#141114" stroke="#4c1d24" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M20 32.5 C12 26 8.5 19.5 9.5 14 C10.6 10 14.5 9.2 17.5 12.6 L20 15.6 L20 32.5 Z" fill="#271b22"/>' +
      '<path d="M18 13 L16 20 L21 23 L19 30" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M21 23 L26 20 L28 15 M16 20 L11 22" fill="none" stroke="#f59e0b" stroke-width="1.2" stroke-linecap="round" opacity="0.9"/>' +
      '<path d="M18 13 L16 20 L21 23 L19 30" fill="none" stroke="#fecaca" stroke-width="0.7" stroke-linecap="round"/>' +
      '<path d="M11 12.5 C12 10.5 14 10.2 15.5 11.4" fill="none" stroke="#64748b" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>',

    obsession:
      '<rect x="15" y="4.5" width="10" height="4.2" rx="1.2" fill="#475569" stroke="#94a3b8" stroke-width="1.1"/>' +
      '<rect x="16.5" y="8.7" width="7" height="4.3" fill="#0f766e" stroke="#5eead4" stroke-width="1"/>' +
      '<path d="M14 13 H26 L29 21 V32 A3.5 3.5 0 0 1 25.5 35.5 H14.5 A3.5 3.5 0 0 1 11 32 V21 Z" fill="#091a1c" stroke="#5eead4" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M12.3 21.5 H27.7 V31.5 A2.5 2.5 0 0 1 25.2 34 H14.8 A2.5 2.5 0 0 1 12.3 31.5 Z" fill="#0d9488" opacity="0.88"/>' +
      '<circle cx="20" cy="27.5" r="4.5" fill="#dc2626" opacity="0.92"/>' +
      '<path d="M16 27.5 C18 24 22 24 24 27.5 C22 30.5 18 30.5 16 27.5 Z" fill="#fde68a" opacity="0.6"/>' +
      '<line x1="15" y1="16" x2="15" y2="30" stroke="#ccfbf1" stroke-width="1.1" stroke-linecap="round" opacity="0.55"/>' +
      '<circle cx="23.5" cy="18" r="1.2" fill="#99f6e4"/><circle cx="17.5" cy="19" r="0.9" fill="#5eead4"/>',

    baiguishi:
      '<path d="M7 33 L13 27" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M6.5 33.5 L12.5 27.5" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="2 2"/>' +
      '<path d="M11 24 L17 30 L19.5 27.5 L13.5 21.5 Z" fill="#450a0a" stroke="#f59e0b" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<circle cx="15" cy="25.7" r="2" fill="#ef4444"/><circle cx="15" cy="25.7" r="0.8" fill="#fef08a"/>' +
      '<path d="M16 22 C21 15 26 9 34 5 C33 13 27 20 19 26 Z" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M16.5 21.8 L19.5 20.5 L20.2 17.5 L23 16.8 L24 13.5 L27 13 L28.2 9.8 L31.2 9 L34 5" fill="none" stroke="#ef4444" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<path d="M19 24.5 C25 19.5 30 13.5 33 7.5" fill="none" stroke="#f8fafc" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/>' +
      '<circle cx="11" cy="11" r="1.5" fill="#dc2626" opacity="0.8"/><circle cx="31" cy="24" r="1.3" fill="#ef4444" opacity="0.75"/>',

    pickup:
      '<path d="M4 27 C2 20 7 18 9 21 M36 27 C38 20 33 18 31 21" fill="none" stroke="#581c87" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M5 32 C3 26 6 24 8 28 M35 32 C37 26 34 24 32 28" fill="none" stroke="#991b1b" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M10 17 L13 9 H27 L30 17 Z" fill="#1f2937" stroke="#94a3b8" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M13 15.5 L15 11 H25 L27 15.5 Z" fill="#0f172a" stroke="#ef4444" stroke-width="0.9"/>' +
      '<rect x="7" y="17" width="26" height="11" rx="2.5" fill="#27272a" stroke="#d97706" stroke-width="1.2"/>' +
      '<rect x="14.5" y="19.5" width="11" height="6" rx="1" fill="#09090b" stroke="#64748b" stroke-width="0.9"/>' +
      '<path d="M16.5 19.5 V25.5 M20 19.5 V25.5 M23.5 19.5 V25.5" stroke="#52525b" stroke-width="1"/>' +
      '<circle cx="10.8" cy="22.5" r="2.2" fill="#ef4444"/><circle cx="29.2" cy="22.5" r="2.2" fill="#ef4444"/>' +
      '<circle cx="10.8" cy="22.5" r="1" fill="#fde68a"/><circle cx="29.2" cy="22.5" r="1" fill="#fde68a"/>' +
      '<rect x="8.5" y="28" width="5.5" height="5" rx="1.2" fill="#09090b" stroke="#52525b" stroke-width="1"/>' +
      '<rect x="26" y="28" width="5.5" height="5" rx="1.2" fill="#09090b" stroke="#52525b" stroke-width="1"/>',

    radio:
      '<line x1="12" y1="14" x2="22" y2="4.5" stroke="#cbd5e1" stroke-width="1.7" stroke-linecap="round"/>' +
      '<circle cx="22.3" cy="4.2" r="1.6" fill="#ef4444"/>' +
      '<path d="M25.5 7 A5 5 0 0 1 28 11 M28.5 5 A8.5 8.5 0 0 1 32 11.5" fill="none" stroke="#f59e0b" stroke-width="1.3" stroke-linecap="round"/>' +
      '<rect x="6" y="13.5" width="28" height="20" rx="3" fill="#29221d" stroke="#d97706" stroke-width="1.3"/>' +
      '<rect x="9" y="17" width="13" height="13" rx="1.5" fill="#120f0c" stroke="#57534e" stroke-width="1"/>' +
      '<line x1="11" y1="19.5" x2="20" y2="19.5" stroke="#78716c" stroke-width="1.1"/>' +
      '<line x1="11" y1="22.2" x2="20" y2="22.2" stroke="#78716c" stroke-width="1.1"/>' +
      '<line x1="11" y1="24.9" x2="20" y2="24.9" stroke="#78716c" stroke-width="1.1"/>' +
      '<line x1="11" y1="27.6" x2="20" y2="27.6" stroke="#78716c" stroke-width="1.1"/>' +
      '<rect x="24" y="17" width="7.5" height="6" rx="1" fill="#451a03" stroke="#f59e0b" stroke-width="1"/>' +
      '<line x1="27" y1="17.5" x2="27" y2="22.5" stroke="#ef4444" stroke-width="1.3"/>' +
      '<circle cx="27.8" cy="27.2" r="2.6" fill="#44403c" stroke="#a8a29e" stroke-width="1"/>' +
      '<circle cx="25.2" cy="15.3" r="1.1" fill="#ef4444"/>',

    crossbow:
      '<path d="M5 24 L27 16 L30 22 L10 29 Z" fill="#27272a" stroke="#a1a1aa" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M9 28 L7.5 34.5 L12.5 33.5 L14 26.5 Z" fill="#451a03" stroke="#b45309" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<rect x="14" y="18" width="12" height="4.2" rx="1" transform="rotate(-19.5 20 20)" fill="#7f1d1d" stroke="#ef4444" stroke-width="1"/>' +
      '<path d="M27.5 16.5 L33 13 L31.5 16.5 L36.5 15 L32 19 L35 22 L30 20.5 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="0.9" stroke-linejoin="round"/>' +
      '<circle cx="31.5" cy="17.2" r="1.8" fill="#ffffff" opacity="0.9"/>' +
      '<path d="M12 19 L17 17" stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round"/>' +
      '<circle cx="20" cy="23.5" r="1.3" fill="#fde68a"/>',

    cleaver:
      '<path d="M8 31 L14.5 24.5" stroke="#7c2d12" stroke-width="4.4" stroke-linecap="round"/>' +
      '<circle cx="9" cy="30" r="1.1" fill="#d97706"/>' +
      '<path d="M12.5 22 L28.5 6 L34.5 12 L26 24.5 L24 22.8 L22 25 L19.5 27.5 Z" fill="#334155" stroke="#cbd5e1" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M19.5 27.5 L22 25 L24 22.8 L26 24.5 L34.5 12" fill="none" stroke="#f8fafc" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<circle cx="29" cy="11.5" r="1.6" fill="#0f172a" stroke="#94a3b8" stroke-width="0.9"/>' +
      '<path d="M14.5 21.5 L27 9" stroke="#ef4444" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>' +
      '<path d="M23.5 26 C22.5 28.5 23.5 31 25 31 C26.5 31 27 28.8 25.5 26.8 Z" fill="#dc2626"/>' +
      '<circle cx="19" cy="31.5" r="1.3" fill="#ef4444"/>',

    lantern:
      '<path d="M4 29 Q12 24 20 27 Q28 30 36 25" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" opacity="0.35"/>' +
      '<line x1="20" y1="3" x2="20" y2="8.5" stroke="#d97706" stroke-width="1.8" stroke-linecap="round"/>' +
      '<rect x="14.5" y="7.5" width="11" height="3.2" rx="1" fill="#451a03" stroke="#f59e0b" stroke-width="1"/>' +
      '<polygon points="14.5,10.7 25.5,10.7 30,20 25.5,29.3 14.5,29.3 10,20" fill="#d97706" stroke="#fde68a" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<polygon points="16.5,11.5 23.5,11.5 26.5,20 23.5,28.5 16.5,28.5 13.5,20" fill="#fbbf24" opacity="0.85"/>' +
      '<ellipse cx="20" cy="20" rx="3.4" ry="5.5" fill="#fffbeb" opacity="0.92"/>' +
      '<rect x="14.5" y="29.3" width="11" height="3.2" rx="1" fill="#451a03" stroke="#f59e0b" stroke-width="1"/>' +
      '<path d="M20 32.5 L20 37 M17.5 32.5 L16.5 36 M22.5 32.5 L23.5 36" stroke="#dc2626" stroke-width="1.4" stroke-linecap="round"/>',

    butterfly:
      '<line x1="8" y1="34" x2="31" y2="11" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M20 19 C13 9 5 11 7 19 C8.5 23.5 14 23.5 20 20 Z" fill="#06b6d4" stroke="#a5f3fc" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M20 19 C27 9 35 11 33 19 C31.5 23.5 26 23.5 20 20 Z" fill="#06b6d4" stroke="#a5f3fc" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M19.5 21 C13 22 9 27 13 30.5 C16.5 32.5 19.5 28 20 22 Z" fill="#1e3a8a" stroke="#67e8f9" stroke-width="1.1"/>' +
      '<path d="M20.5 21 C27 22 31 27 27 30.5 C23.5 32.5 20.5 28 20 22 Z" fill="#1e3a8a" stroke="#67e8f9" stroke-width="1.1"/>' +
      '<circle cx="12.5" cy="17" r="2.2" fill="#0f172a"/><circle cx="12.5" cy="17" r="1" fill="#f472b6"/>' +
      '<circle cx="27.5" cy="17" r="2.2" fill="#0f172a"/><circle cx="27.5" cy="17" r="1" fill="#f472b6"/>' +
      '<ellipse cx="20" cy="21" rx="1.6" ry="5.5" fill="#1e1b4b" stroke="#fde68a" stroke-width="1"/>',

    lighter:
      '<path d="M20 5 C17 8.5 15 11.2 15 13.8 C15 16.5 17.2 18.2 20 18.2 C22.8 18.2 25 16.5 25 13.8 C25 11.2 23 8.5 20 5 Z" fill="#ec4899" stroke="#fbcfe8" stroke-width="1"/>' +
      '<path d="M20 10 C18.5 11.8 17.8 13 17.8 14.3 C17.8 15.6 18.8 16.6 20 16.6 C21.2 16.6 22.2 15.6 22.2 14.3 C22.2 13 21.5 11.8 20 10 Z" fill="#fff1f2"/>' +
      '<path d="M12.5 20 L6.5 12 L10.5 9 L16.5 17.5 Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<rect x="17" y="18" width="6" height="4.2" rx="0.8" fill="#cbd5e1" stroke="#475569" stroke-width="0.9"/>' +
      '<rect x="12" y="21.5" width="16" height="14" rx="2.2" fill="#475569" stroke="#e2e8f0" stroke-width="1.2"/>' +
      '<rect x="14.2" y="23.5" width="3.5" height="10" rx="0.8" fill="#94a3b8" opacity="0.55"/>' +
      '<path d="M20.5 29 C18.2 27.2 18.2 25 20.5 26.2 C22.8 25 22.8 27.2 20.5 29 Z" fill="#f472b6"/>',

    sunglasses:
      '<path d="M5 17 L9 12.5 M35 17 L31 12.5" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M5 16.5 H35" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M5.5 17.5 H17.5 L16 25.5 A4.5 4.5 0 0 1 11.5 28 H9.5 A4.5 4.5 0 0 1 5.5 23.5 Z" fill="#0f172a" stroke="#5eead4" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M22.5 17.5 H34.5 V23.5 A4.5 4.5 0 0 1 30.5 28 H28.5 A4.5 4.5 0 0 1 24 25.5 Z" fill="#0f172a" stroke="#5eead4" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M17.5 19.5 Q20 17.5 22.5 19.5" fill="none" stroke="#e2e8f0" stroke-width="1.8"/>' +
      '<path d="M8 20 L12 20 L9 25.5 Z M25 20 L29 20 L26 25.5 Z" fill="#2dd4bf" opacity="0.55"/>' +
      '<path d="M32 10 L33 12.8 L35.8 13.8 L33 14.8 L32 17.6 L31 14.8 L28.2 13.8 L31 12.8 Z" fill="#e0f2fe"/>',

    vending_coin:
      '<circle cx="20" cy="20" r="14.5" fill="#78350f" stroke="#fde68a" stroke-width="1.6"/>' +
      '<circle cx="20" cy="20" r="11.2" fill="#b45309" stroke="#f59e0b" stroke-width="1.2"/>' +
      '<circle cx="20" cy="20" r="8.6" fill="#18120c" stroke="#ef4444" stroke-width="1"/>' +
      '<text x="20" y="24" text-anchor="middle" fill="#fde047" font-family="Consolas, monospace" font-size="11.5" font-weight="900">06</text>' +
      '<circle cx="20" cy="6.8" r="1.2" fill="#fef08a"/><circle cx="20" cy="33.2" r="1.2" fill="#fef08a"/>' +
      '<circle cx="6.8" cy="20" r="1.2" fill="#fef08a"/><circle cx="33.2" cy="20" r="1.2" fill="#fef08a"/>',

    empty_whale_scale:
      '<path d="M20 5 C30 9 34 18 29 28 C26 32.5 22.5 34.5 20 35.5 C17.5 34.5 14 32.5 11 28 C6 18 10 9 20 5 Z" fill="#0e7490" stroke="#a5f3fc" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M20 8 C26.5 11.5 29.2 18.5 25.5 26 C23.5 29.8 21.5 31.8 20 32.5 C18.5 31.8 16.5 29.8 14.5 26 C10.8 18.5 13.5 11.5 20 8 Z" fill="#22d3ee" opacity="0.5"/>' +
      '<path d="M20 11 V31 M14 17 Q20 21 26 17 M15.5 23.5 Q20 26.5 24.5 23.5" fill="none" stroke="#e0f2fe" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/>' +
      '<path d="M5 24 Q10 21 15 24 M26 12 Q31 9 36 12" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>',

    blood_tear:
      '<path d="M4.5 16.5 C10 8.5 30 8.5 35.5 16.5 C30 24.5 10 24.5 4.5 16.5 Z" fill="#1b0d10" stroke="#ef4444" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="20" cy="16.5" r="5.6" fill="#991b1b" stroke="#fca5a5" stroke-width="1"/>' +
      '<circle cx="20" cy="16.5" r="2.7" fill="#090707"/>' +
      '<circle cx="22" cy="14.6" r="1.2" fill="#ffffff" opacity="0.9"/>' +
      '<path d="M20 22.8 C16.8 27 16 30.2 16 32 C16 34.4 17.8 36 20 36 C22.2 36 24 34.4 24 32 C24 30.2 23.2 27 20 22.8 Z" fill="#dc2626" stroke="#fecaca" stroke-width="1"/>' +
      '<path d="M18.4 31.2 C18.4 30 19 28.8 19.6 28" fill="none" stroke="#fee2e2" stroke-width="1" stroke-linecap="round"/>',

    diesheng_blade:
      '<path d="M7 33 L12.5 27.5 M33 33 L27.5 27.5" stroke="#991b1b" stroke-width="3.6" stroke-linecap="round"/>' +
      '<path d="M11 26 L15 30 M29 26 L25 30" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M12 27 L31 6 L33.5 8.5 L15 29 Z" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<path d="M28 27 L9 6 L6.5 8.5 L25 29 Z" fill="#111827" stroke="#e2e8f0" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<line x1="15" y1="26" x2="31.5" y2="7.5" stroke="#f8fafc" stroke-width="0.9" opacity="0.75"/>' +
      '<line x1="25" y1="26" x2="8.5" y2="7.5" stroke="#f8fafc" stroke-width="0.9" opacity="0.75"/>' +
      '<circle cx="20" cy="18" r="2.2" fill="#dc2626" opacity="0.85"/>',

    corpse_umbrella:
      '<line x1="20" y1="5.5" x2="20" y2="33" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M20 33 C20 35.8 16.5 36.2 15.8 33.8" fill="none" stroke="#a8a29e" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M5 20.5 C8 10 32 10 35 20.5 Q27.5 18 20 21.5 Q12.5 18 5 20.5 Z" fill="#d6cbb8" stroke="#78716c" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<path d="M20 12.2 L12.5 19.6 M20 12.2 L27.5 19.6 M20 12.2 V21.2" stroke="#57534e" stroke-width="1"/>' +
      '<rect x="7" y="21" width="3.8" height="8" rx="0.5" fill="#fafaf9" stroke="#991b1b" stroke-width="0.9"/>' +
      '<rect x="29.2" y="21" width="3.8" height="8" rx="0.5" fill="#fafaf9" stroke="#991b1b" stroke-width="0.9"/>' +
      '<line x1="8.9" y1="22.8" x2="8.9" y2="27.2" stroke="#dc2626" stroke-width="0.9"/>' +
      '<line x1="31.1" y1="22.8" x2="31.1" y2="27.2" stroke="#dc2626" stroke-width="0.9"/>',

    demon_bracelet:
      '<circle cx="20" cy="18.5" r="11" fill="none" stroke="#dc2626" stroke-width="3"/>' +
      '<circle cx="20" cy="18.5" r="11" fill="none" stroke="#fde68a" stroke-width="1" stroke-dasharray="3 3"/>' +
      '<circle cx="9.2" cy="18.5" r="2.1" fill="#7f1d1d" stroke="#fca5a5" stroke-width="0.9"/>' +
      '<circle cx="30.8" cy="18.5" r="2.1" fill="#7f1d1d" stroke="#fca5a5" stroke-width="0.9"/>' +
      '<path d="M16.5 27.5 L15 24 L18.2 26.2 M23.5 27.5 L25 24 L21.8 26.2" fill="#f87171" stroke="#7f1d1d" stroke-width="0.8"/>' +
      '<path d="M20 35.5 C15 31.8 14.5 27.2 17.6 26.6 C19 26.4 19.6 27.4 20 28 C20.4 27.4 21 26.4 22.4 26.6 C25.5 27.2 25 31.8 20 35.5 Z" fill="#ef4444" stroke="#fecaca" stroke-width="1.1"/>' +
      '<circle cx="18.5" cy="29.5" r="0.8" fill="#fef08a"/><circle cx="21.5" cy="29.5" r="0.8" fill="#fef08a"/>',

    fire_dragon_sword:
      '<path d="M18 28 C11 24 11 16 17 11 C15 16 17 19 20 22 Z" fill="#ea580c" opacity="0.85"/>' +
      '<path d="M22 28 C29 24 29 14 23 7 C25 14 23 18 20 22 Z" fill="#f59e0b" opacity="0.9"/>' +
      '<path d="M20 4.5 L23 12.5 L22 26.5 H18 L17 12.5 Z" fill="#fef08a" stroke="#ef4444" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<line x1="20" y1="7" x2="20" y2="25" stroke="#ffffff" stroke-width="1.1" opacity="0.85"/>' +
      '<path d="M11 27.5 L15 25 H25 L29 27.5 L25 30 H15 Z" fill="#b91c1c" stroke="#fbbf24" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<rect x="18.2" y="29.5" width="3.6" height="5.5" rx="0.8" fill="#450a0a" stroke="#f59e0b" stroke-width="1"/>' +
      '<circle cx="20" cy="36" r="1.8" fill="#fbbf24"/>',

    silent_vanish:
      '<path d="M7 18 C3 14 6 9 11 12 C10 7 15 6 16.5 11" fill="none" stroke="#a855f7" stroke-width="2" stroke-linecap="round" opacity="0.72"/>' +
      '<circle cx="8" cy="11" r="2.2" fill="#5eead4" opacity="0.45"/>' +
      '<circle cx="13" cy="8.5" r="1.8" fill="#c084fc" opacity="0.5"/>' +
      '<path d="M12 19 H29 V23.5 H19.5 L17.5 31 H12.5 L14.5 23.5 H12 Z" fill="#1e1b2e" stroke="#a78bfa" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<rect x="29" y="19.5" width="5.5" height="3.2" rx="1" fill="#312e81" stroke="#5eead4" stroke-width="1"/>' +
      '<line x1="15" y1="21.2" x2="26.5" y2="21.2" stroke="#67e8f9" stroke-width="1" opacity="0.8"/>' +
      '<path d="M21 24 L21 26.8 L19.2 26.8" fill="none" stroke="#c4b5fd" stroke-width="1.1" stroke-linecap="round"/>',

    flesh_revolver:
      '<circle cx="20" cy="20" r="14" fill="#3b0e18" stroke="#be123c" stroke-width="1.6"/>' +
      '<path d="M10 12 Q20 15 30 12 M10 28 Q20 25 30 28" fill="none" stroke="#881337" stroke-width="1.5" stroke-linecap="round"/>' +
      '<circle cx="20" cy="20" r="2.6" fill="#090708" stroke="#fda4af" stroke-width="1"/>' +
      '<circle cx="20" cy="11.5" r="2.7" fill="#0f090a" stroke="#fca5a5" stroke-width="0.9"/><circle cx="20" cy="11.5" r="1.2" fill="#ef4444"/>' +
      '<circle cx="27.4" cy="15.8" r="2.7" fill="#0f090a" stroke="#fca5a5" stroke-width="0.9"/><circle cx="27.4" cy="15.8" r="1.2" fill="#ef4444"/>' +
      '<circle cx="27.4" cy="24.2" r="2.7" fill="#0f090a" stroke="#fca5a5" stroke-width="0.9"/><circle cx="27.4" cy="24.2" r="1.2" fill="#ef4444"/>' +
      '<circle cx="20" cy="28.5" r="2.7" fill="#0f090a" stroke="#fca5a5" stroke-width="0.9"/><circle cx="20" cy="28.5" r="1.2" fill="#ef4444"/>' +
      '<circle cx="12.6" cy="24.2" r="2.7" fill="#0f090a" stroke="#fca5a5" stroke-width="0.9"/><circle cx="12.6" cy="24.2" r="1.2" fill="#ef4444"/>' +
      '<circle cx="12.6" cy="15.8" r="2.7" fill="#0f090a" stroke="#fca5a5" stroke-width="0.9"/><circle cx="12.6" cy="15.8" r="1.2" fill="#ef4444"/>',

    ghost_buddha_relic:
      '<circle cx="20" cy="20" r="17" fill="#1b0d0b" stroke="#991b1b" stroke-width="1.4" stroke-dasharray="3 2.5"/>' +
      '<path d="M10 11 L13 18 M30 11 L27 18 M20 4.5 L20 9.5" stroke="#09090b" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M10 11 L13 18 M30 11 L27 18 M20 4.5 L20 9.5" stroke="#ef4444" stroke-width="0.9" stroke-linecap="round"/>' +
      '<path d="M7.5 23 L10.5 14 L12.8 18 L11 26 Z" fill="#7c2d12" stroke="#fca5a5" stroke-width="0.9" stroke-linejoin="round"/>' +
      '<path d="M32.5 23 L29.5 14 L27.2 18 L29 26 Z" fill="#7c2d12" stroke="#fca5a5" stroke-width="0.9" stroke-linejoin="round"/>' +
      '<ellipse cx="20" cy="20" rx="8.5" ry="10.2" fill="#7f2b1e" stroke="#f59e0b" stroke-width="1.3"/>' +
      '<path d="M14 29 Q20 35 26 29 L29 35 H11 Z" fill="#5b1e16" stroke="#fde68a" stroke-width="1" stroke-linejoin="round"/>' +
      '<circle cx="16.4" cy="18.6" r="2.2" fill="none" stroke="#ffffff" stroke-width="1.5"/>' +
      '<circle cx="23.6" cy="18.6" r="2.2" fill="none" stroke="#ffffff" stroke-width="1.5"/>' +
      '<path d="M17.5 24.4 Q20 23.2 22.5 24.4" fill="none" stroke="#fde68a" stroke-width="1.2" stroke-linecap="round"/>' +
      '<circle cx="20" cy="14" r="1.4" fill="#fbbf24"/><path d="M18.2 31.5 H21.8 M20 30 V33.5" stroke="#09090b" stroke-width="1.3" stroke-linecap="round"/>'
  };

  const FALLBACK_ICON =
    '<polygon points="20,6 32,20 20,34 8,20" fill="#27201a" stroke="#f59e0b" stroke-width="1.5"/>' +
    '<circle cx="20" cy="20" r="4.5" fill="#dc2626"/>';

  function getIconSvg(id, extraClass) {
    const body = ICONS[id] || FALLBACK_ICON;
    const cls = extraClass ? `oddity-svg ${extraClass}` : 'oddity-svg';
    return `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true" focusable="false">${body}</svg>`;
  }

  const OddityIcons = {
    ICONS,
    IDS: Object.keys(ICONS),
    getIconSvg
  };

  root.SHGame = root.SHGame || {};
  root.SHGame.OddityIcons = OddityIcons;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = OddityIcons;
  }
})(typeof window !== 'undefined' ? window : globalThis);
