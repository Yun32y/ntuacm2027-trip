(() => {
  const T = window.TRIP;
  const $ = (s, r = document) => r.querySelector(s);
  // 文字裡的網址變成連結（「參考影片：網址」顯示成「參考影片」）
  const linkify = h => h.replace(/(參考影片：)?(https:\/\/[^\s，。）<]+)/g, (m, v, u) => `<a href="${u}" target="_blank" rel="noopener">${v ? "參考影片" : "連結"}</a>`);
  const lnk = s => linkify(esc(s));
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get: (k, d) => { try { const v = localStorage.getItem("cm." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set: (k, v) => { localStorage.setItem("cm." + k, JSON.stringify(v)); if (store.onSet) store.onSet(k); }
  };
  const WK = ["日", "一", "二", "三", "四", "五", "六"];
  // 行程分類的手繪小圖（和分頁 icon 同一種線條）
  const ICON = {
    food: `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 H20 Q20 19 12 19 Q4 19 4 12Z M9 9 q1 -2 0 -4 M13 9 q1 -2 0 -4 M17 4 L11 11"/></svg>`,
    cafe: `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9 H16 V15 Q16 19 10.5 19 Q5 19 5 15Z M16 11 q4 0 3.5 3 q-.5 2.5 -3.5 2 M8.5 6.5 q-1 -1.5 0 -3 M12.5 6.5 q-1 -1.5 0 -3"/></svg>`,
    market: `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10 H20 L18 19 H6Z M8 10 L11 5 M16 10 L13 5 M9 13 V16 M12 13 V16 M15 13 V16"/></svg>`,
    temple: `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 20 H18 M7 20 V17 H17 V20 M8.5 17 L9.5 13 H14.5 L15.5 17 M10 13 Q12 6 14 13 M12 7.5 V3"/></svg>`,
    sight: `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19 L9 9 L13 15 L16 11 L21 19Z M7.5 11.5 L9 12.6 L10.5 11.5"/></svg>`,
    shop: `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8 H19 L18 20 H6Z M9 8 Q9 4 12 4 Q15 4 15 8"/></svg>`,
    massage: `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 Q12 21 18 18 M7 15 Q12 17 17 15 Q16 12 12 12 Q8 12 7 15Z M12 12 Q9 8 12 4 Q15 8 12 12"/></svg>`,
    move: `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16 V9 Q3 7 5 7 H15 L19 11 H21 V16 H19 M15 16 H9 M5 16 H3 M7 18 A2 2 0 1 0 7 14 A2 2 0 1 0 7 18Z M17 18 A2 2 0 1 0 17 14 A2 2 0 1 0 17 18Z M5.5 10 H14"/></svg>`,
    stay: `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7 V19.5 M3 12.2 H21 V19.5 M3 17 H21 M6 12.2 V10 Q6 8.8 7.4 8.8 H10 Q11 8.8 11 10 V12.2"/></svg>`,
    free: `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 Q13 11 20 12 Q13 13 12 20 Q11 13 4 12 Q11 11 12 4Z"/></svg>`,
    mine: `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 Q6 14 6 10 Q6 5 12 5 Q18 5 18 10 Q18 14 12 21Z M12 10 h.1"/></svg>`,
  };
  const ELEPHANT = `<svg class="ele" viewBox="0 0 220 150" aria-hidden="true"><defs><filter id="wob"><feTurbulence baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></defs>
    <g filter="url(#wob)" stroke="#2b2522" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M44 74 C42 44 76 30 112 33 C140 36 156 52 154 76 C153 98 142 110 122 111 L64 111 C50 109 45 94 44 74 Z" fill="#c9d1e6"/>
    <path d="M56 104 L56 132 L72 132 L72 108 M98 110 L98 132 L114 132 L114 108 M128 104 L128 132 L144 132 L144 104" fill="#c9d1e6"/>
    <path d="M44 70 C33 73 30 84 35 92" fill="none"/>
    <path d="M150 40 C170 30 192 42 192 64 C192 74 188 80 186 84 C192 98 198 112 190 122 C184 128 176 124 180 116" fill="#c9d1e6"/>
    <path d="M150 42 C132 44 128 80 146 90 C158 88 162 58 150 42 Z" fill="#b8c2dc"/>
    <path d="M84 35 C96 31 114 31 126 36 L122 72 C108 77 96 77 86 72 Z" fill="#4a7254"/>
    </g><circle cx="172" cy="58" r="3.5" fill="#2b2522"/><circle cx="96" cy="48" r="3" fill="#f7e38a"/><circle cx="112" cy="50" r="3" fill="#f7e38a"/><circle cx="104" cy="62" r="3" fill="#f7e38a"/>
    <path d="M178 70 C184 72 186 70 186 68" stroke="#2b2522" stroke-width="3" fill="none" stroke-linecap="round"/></svg><div class="cover-title">清邁</div>`;
  // 手繪 icon：下層色塊錯開一點，上層墨線（index.html 的 #hand 濾鏡讓線條抖一點）
  const HAND = {
    home: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M5.5 11 L12 5.5 L18.5 11 V19.5 H5.5Z" transform="translate(1.2 1)"/><path class="hl" d="M3.5 11.5 L12 4.2 L20.5 11.5 M5.5 10 V19.6 H18.5 V10 M10 19.6 V14.5 H14 V19.6 M16 7.2 V4.6 H17.6 V8.4"/></svg>`,
    days: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M6 4 H17.5 V20 H6Z" transform="translate(1.2 1)"/><path class="hl" d="M6 3.8 H17.5 Q18.6 3.8 18.6 5 V19 Q18.6 20.2 17.5 20.2 H6 Z M9 3.8 V20.2 M11.5 12 H16 M11.5 15 H15 M14.4 3.8 V9 L15.5 8 L16.6 9 V3.8"/></svg>`,
    guide: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M4 6.2 L9 4.2 L15 6.2 L20 4.2 V17.8 L15 19.8 L9 17.8 L4 19.8Z" transform="translate(1.2 1)"/><path class="hl" d="M4 6.2 L9 4.2 L15 6.2 L20 4.2 V17.8 L15 19.8 L9 17.8 L4 19.8 Z M9 4.2 V17.8 M15 6.2 V19.8 M11.2 10.8 Q12 8.6 12.8 10.8 Q12.8 12 12 13 Q11.2 12 11.2 10.8"/></svg>`,
    money: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M5 9.5 H19 V17.8 Q19 20 16.8 20 H7.2 Q5 20 5 17.8Z" transform="translate(1.2 1)"/><path class="hl" d="M5 9.5 H19 V17.8 Q19 20 16.8 20 H7.2 Q5 20 5 17.8 Z M8.2 9.5 Q8 5 12 4.6 Q16 5 15.8 9.5 M12 12.4 V17.4 M10.6 13.4 Q12 12.4 13.4 13.4 Q13.6 14.8 12 14.9 Q10.4 15 10.6 16.4 Q12 17.4 13.4 16.4"/></svg>`,
    more: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M4 8.5 H20 V19 H4Z" transform="translate(1.2 1)"/><path class="hl" d="M4 8.4 H20 V19.6 H4 Z M9.2 8.4 V5.6 H14.8 V8.4 M7.5 8.4 V19.6 M16.5 8.4 V19.6 M6.5 21 V19.6 M17.5 21 V19.6"/></svg>`,
    bed: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M3.5 12 H20.5 V17 H3.5Z" transform="translate(1.2 1)"/><path class="hl" d="M3 7 V19.5 M3 12.2 H21 V19.5 M3 17 H21 M6 12.2 V10 Q6 8.8 7.4 8.8 H10 Q11 8.8 11 10 V12.2"/></svg>`,
    check: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M5 5 H19 V19 H5Z" transform="translate(1.2 1)"/><path class="hl" d="M4.8 5.2 H19 V19.2 H4.8 Z M8 12 L11 15 L16.5 8.8"/></svg>`,
    receipt: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M6 3 H18 V21 L15 19.4 L12 21 L9 19.4 L6 21Z" transform="translate(1.2 1)"/><path class="hl" d="M6 3 H18 V21 L15 19.4 L12 21 L9 19.4 L6 21 Z M9 8 H15 M9 11.5 H15 M9 15 H13"/></svg>`,
    bubble: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M4 6 H20 V15 H11 L7 19 V15 H4Z" transform="translate(1.2 1)"/><path class="hl" d="M4 5.8 H20 V15.2 H11 L7 19 V15.2 H4 Z M8.5 10.5 h.1 M12 10.5 h.1 M15.5 10.5 h.1"/></svg>`,
    sos: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M12 4 A8 8 0 1 1 11.9 4Z" transform="translate(1.2 1)"/><path class="hl" d="M12 3.8 A8.2 8.2 0 1 1 11.9 3.8 Z M12 8 A4 4 0 1 1 11.9 8 Z M6.3 6.3 L9.2 9.2 M17.7 6.3 L14.8 9.2 M6.3 17.7 L9.2 14.8 M17.7 17.7 L14.8 14.8"/></svg>`,
    note: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M5 4 H16 V20 H5Z" transform="translate(1.2 1)"/><path class="hl" d="M5 3.8 H16 V20.2 H5 Z M7.6 3.8 V20.2 M9.8 8 H13.6 M9.8 11 H13.6 M20.5 6.5 L14 17.5 L13.2 20 L15.2 18.4 L21.7 7.3 Z"/></svg>`,
    gift: `<svg class="hi" viewBox="0 0 24 24" aria-hidden="true"><path class="hf" d="M5 10 H19 V20 H5Z" transform="translate(1.2 1)"/><path class="hl" d="M4.5 7.6 H19.5 V10.6 H4.5 Z M5.5 10.6 V20 H18.5 V10.6 M12 7.6 V20 M12 7.6 Q8.2 3.2 6.8 5.3 Q5.9 7.2 12 7.6 Q15.8 3.2 17.2 5.3 Q18.1 7.2 12 7.6"/></svg>`,
  };
  // 首頁插畫：清邁早市的一張桌子（灰藍天空、素帖山和塔、山上的溜索、塔佩門、紅色雙條車（會從中間開到右邊）、蘭納天燈、雞蛋花；粉紅格子桌布上放椰子、咖哩麵 Khao Soi、泰式奶茶）。
  // 參考 NUMA：平塗的深色塊（可可棕、磚紅）壓在淡灰藍、淡粉上，再加白線和深棕線
  const CNX_SCENE = `<svg class="scene" viewBox="0 0 360 222" aria-hidden="true"><defs><filter id="hand"><feTurbulence baseFrequency=".05" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter>
    <clipPath id="cloth"><path d="M0 166 C60 158 120 170 180 162 C240 154 300 168 360 160 V222 H0Z"/></clipPath></defs>
    <rect width="360" height="222" fill="#b9c8ce"/>
    <path d="M0 122 C40 102 70 106 105 94 C140 82 170 98 205 86 C240 74 275 90 315 80 C335 76 350 82 360 84 V170 H0Z" fill="#a3b6bd"/>
    <g class="zip" transform="translate(157.5 35) scale(.55)" filter="url(#hand)" fill="none" stroke="#3f312b" stroke-linecap="round" stroke-linejoin="round">
      <path d="M350 80 V98 M268 108 V124" stroke-width="2"/>
      <path d="M350 82 Q309 100 268 110" stroke-width="1.4"/>
      <g class="rider">
        <path d="M317 95 V101 M317 106 V113 M313 108.5 L317 106.5 L321 108.5 M317 113 L314 118 M317 113 L320.5 117.5" stroke-width="1.6"/>
        <circle cx="317" cy="94.6" r="1.8" fill="#3f312b"/><circle cx="317" cy="103.4" r="2.6" fill="#fbf8f2"/>
        <path d="M315 106.5 h4 v5 h-4z" fill="#a8442f" stroke="none"/>
      </g>
    </g>
    <path d="M238 80 h20 v-3 h-20z M240.5 77 q7.5 -15 15 0z M247 64 l1 -13 l1 13z" fill="#6e3b2a"/>
    <text x="20" y="62" font-family="'Caveat Brush', cursive" font-size="54" fill="#fbf8f2">Chiang Mai</text>
    <g transform="translate(266 30) scale(1)" fill="#fbf8f2"><path transform="rotate(0)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(72)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(144)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(216)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(288)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><circle r="2.6" fill="#e8c36a"/></g><g transform="translate(282 50) scale(0.7)" fill="#fbf8f2"><path transform="rotate(0)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(72)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(144)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(216)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(288)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><circle r="2.6" fill="#e8c36a"/></g><g transform="translate(124 104) scale(0.7)" fill="#fbf8f2"><path transform="rotate(0)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(72)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(144)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(216)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><path transform="rotate(288)" d="M0 0 C3 -7 11 -8 12 -2 C12 3 5 4 0 0Z"/><circle r="2.6" fill="#e8c36a"/></g>
    <g filter="url(#hand)" fill="none" stroke="#fbf8f2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <g class="sway"><path d="M322 0 V18 M310 24 L322 18 L334 24 L334 42 L322 48 L310 42Z M310 33 H334 M322 18 V48 M314 44 V60 M322 48 V66 M330 44 V60"/></g>
      <path d="M296 26 l6 -4 M295 36 h7 M296 46 l6 4"/>
    </g>
    <path d="M14 166 V104 H22 V98 H32 V104 H44 V98 H54 V104 H66 V98 H76 V104 H88 V98 H98 V104 H104 V166Z" fill="#c9846a"/>
    <path d="M36 114 H82 V130 H36Z" fill="#a8442f"/>
    <path d="M49 166 V148 Q59 136 69 148 V166Z" fill="#6e3b2a"/>
    <text x="59" y="126" text-anchor="middle" font-family="'Caveat Brush', cursive" font-size="8" fill="#fbf8f2">Tha Phae Gate</text>
    <g filter="url(#hand)" fill="none" stroke="#fbf8f2" stroke-width="1.1" stroke-linecap="round"><path d="M20 112 h9 M90 110 h8 M22 140 h10 M86 146 h9 M30 152 h8 M70 140 h9 M46 144 h8"/></g>
    <g class="drive"><g transform="translate(0 -14)">
    <path d="M140 128 H190 V150 H140Z M190 134 Q203 133 209 140 L221 143 Q225 144 225 148 V152 H190Z" fill="#a8442f"/>
    <path d="M145 132 H160 V140 H145Z M165 132 H180 V140 H165Z M193 137 H204 L209 142 H193Z" fill="#fbf8f2"/>
    <g filter="url(#hand)" fill="none" stroke="#3f312b" stroke-width="1.2" stroke-linecap="round"><path d="M142 124 H188 M146 124 V128 M184 124 V128 M140 144 H225"/></g>
    <circle cx="156" cy="152" r="6" fill="#3f312b"/><circle cx="210" cy="152" r="6" fill="#3f312b"/><circle cx="156" cy="152" r="2" fill="#fbf8f2"/><circle cx="210" cy="152" r="2" fill="#fbf8f2"/><circle cx="223" cy="146" r="1.6" fill="#e8c36a"/>
    </g></g>
    <path d="M0 166 C60 158 120 170 180 162 C240 154 300 168 360 160 V222 H0Z" fill="#f2d7dc"/>
    <g clip-path="url(#cloth)" filter="url(#hand)" fill="none" stroke="#6e3b2a" stroke-width=".9" opacity=".75">
      <path d="M0 178 C80 172 160 182 240 174 C300 169 340 176 360 173 M0 194 C80 188 160 198 240 190 C300 185 340 192 360 189 M0 211 C80 205 160 215 240 207 C300 202 340 209 360 206"/>
      <path d="M-22.8 160 L-102.0 222 M8.5 160 L-57.8 222 M39.8 160 L-13.6 222 M71.0 160 L30.6 222 M102.3 160 L74.8 222 M133.6 160 L119.0 222 M164.9 160 L163.2 222 M196.2 160 L207.4 222 M227.4 160 L251.6 222 M258.7 160 L295.8 222 M290.0 160 L340.0 222 M321.3 160 L384.2 222 M352.6 160 L428.4 222 M383.8 160 L472.6 222"/>
    </g>
    <g filter="url(#hand)" fill="none" stroke-linecap="round" stroke-linejoin="round">
    </g>
    <g transform="translate(23 0)">
    <path d="M94 202 C80 200 76 186 84 178 C90 172 106 172 112 178 C120 186 116 200 102 202Z" fill="#8fa36b"/>
    <path d="M86 178 Q98 172 110 178 Q98 183 86 178Z" fill="#fbf8f2"/>
    <path d="M118 170 H182 Q180 198 150 200 Q120 198 118 170Z" fill="#fbf8f2"/>
    <path d="M121 170 Q150 164 179 170 Q150 175 121 170Z" fill="#d99a4e"/>
    <path d="M210 160 L236 160 L233 202 H213Z" fill="#cf8752"/>
    <path d="M211 168 L235 168 L234.6 175 L211.6 175Z" fill="#f1dcc6"/>
    <g filter="url(#hand)" fill="none" stroke="#3f312b" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M118 170 H182 Q180 198 150 200 Q120 198 118 170 Z M121 170 Q150 164 179 170 M136 166 q4 -7 8 0 q4 -7 8 0 q4 -7 8 0 M140 202 h20"/>
      <path d="M124 182 Q150 188 176 182" stroke="#a8442f"/>
      <path d="M94 202 C80 200 76 186 84 178 C90 172 106 172 112 178 C120 186 116 200 102 202 Z M86 178 Q98 172 110 178 M100 177 L108 156"/>
      <path d="M210 160 L236 160 L233 202 H213 Z M208 160 Q223 150 238 160 M228 158 L234 145"/>
    </g>
    <path d="M168 154 L192 188 M175 152 L198 185" stroke="#6e3b2a" stroke-width="2.4" stroke-linecap="round"/>
    </g>
  </svg>`;
  const TEMPLE_RULE = "進寺廟不能穿短褲、短裙、破洞褲、無袖背心、露肩露背的衣服。要遮住肩膀和膝蓋。";

  // ---------- 日期 ----------
  const addDays = (iso, n) => { const d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const wk = iso => WK[new Date(iso + "T00:00:00Z").getUTCDay()];
  const md = iso => `${+iso.slice(5, 7)}/${+iso.slice(8, 10)}`;
  // 清邁時間（UTC+7）；網址加 ?preview=2027-01-16 可以模擬某一天，首頁的預覽提示點了就關掉
  function nowCnx() {
    const p = store.get("preview", "");
    if (p) return { date: p, hm: "08:00", real: false };
    const d = new Date(Date.now() + 7 * 3600e3);
    return { date: d.toISOString().slice(0, 10), hm: d.toISOString().slice(11, 16), real: true };
  }

  // ---------- 個人 ----------
  const person = () => T.people.find(p => p.id === store.get("me", ""));
  const early = p => p.ret.time < "05:00"; // 凌晨起飛 → 前一天晚上就要出發
  const lastDay = p => early(p) ? addDays(p.ret.date, -1) : p.ret.date;
  function presence(p, iso) {
    if (!p) return "in";
    if (iso < p.arr.date) return "before";
    if (iso > lastDay(p)) return "after";
    return "in";
  }
  const nights = p => Math.round((new Date(lastDay(p)) - new Date(p.arr.date)) / 864e5);
  const mapUrl = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q + " Chiang Mai");
  const visible = (it, p) => !it.only || !p || it.only.includes(p.id);
  const dayOf = iso => T.days.find(d => d.date === iso);
  // 「上午、傍晚」這類時段換成大概的時間，用來判斷人到了沒、走了沒
  const SLOT = { "全天": "09:00", "上午": "10:00", "中午": "12:00", "午餐": "12:30", "下午": "14:00", "下午–傍晚": "15:00", "傍晚": "17:30", "晚餐": "18:00", "晚上": "19:00", "深夜": "23:30" };
  const hm = t => (String(t).match(/\d\d:\d\d/) || [])[0] || SLOT[t] || "12:00";
  const minus = (t, h) => { const m = +t.slice(0, 2) * 60 + +t.slice(3) - h * 60; return m < 0 ? "00:00" : `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
  // 某個人某一天看得到的行程：抵達前、離開後的項目不顯示，再插入自己的航班
  function itemsFor(day, p) {
    let items = day.items.slice();
    // 自己加的行程（只存在手機），照時間插進去
    store.get("myItems", []).filter(x => x.date === day.date).forEach(x => {
      const it = { ...x, cat: "mine", own: true, mine: true }, i = items.findIndex(y => hm(y.t) > hm(x.t));
      items.splice(i < 0 ? items.length : i, 0, it);
    });
    if (!p) return items;
    // 只跟別人有關的項目不顯示；別人去機場的交通保留（變淡），方便知道誰先走
    items = items.filter(it => it.own || visible(it, p) || it.cat === "move");
    if (p.arr.date === day.date) items = items.filter(it => it.own || hm(it.t) >= p.arr.time || (it.only && it.only.includes(p.id)));
    if (!early(p) && p.ret.date === day.date) items = items.filter(it => hm(it.t) <= minus(p.ret.time, 2) || (it.only && it.only.includes(p.id)));
    if (p.arr.date === day.date) items.unshift({ t: p.arr.time, cat: "move", name: `你抵達清邁機場（${p.arr.flight}）`, note: "入境加上審查約 30 分鐘。出口往左走到底，1 號出口有排班休旅車，公定價 150 泰銖起，15 分鐘內到古城或尼曼；也可以叫 Grab 或 Bolt。飯店地址在「更多 → 飯店住宿」。", mine: true });
    if (early(p) && lastDay(p) === day.date) items.push({ t: "深夜", cat: "move", name: `你的回程：${md(p.ret.date)} ${p.ret.time} 起飛（${p.ret.flight}）`, note: "起飛前 3 小時到機場。", mine: true });
    if (!early(p) && p.ret.date === day.date) items.push({ t: p.ret.time, cat: "move", name: `你的回程起飛（${p.ret.flight}）`, note: "起飛前 3 小時到機場。", mine: true });
    return items;
  }
  // 今天路線：前一晚的飯店 → 當天有地點的行程 → 今晚的飯店，用 Google 地圖一次開（最多 10 站）
  function routeUrl(day, p) {
    if (!p || presence(p, day.date) !== "in") return "";
    const stop = h => h ? (h.route || (h.map ? h.addr : h.q)) : null, city = day.wx === "cnx" ? " Chiang Mai" : "";
    const pts = [stop(hotelOn(p, addDays(day.date, -1))),
      ...itemsFor(day, p).filter(it => visible(it, p) && it.q && !store.get("hidden", {})[day.date + "|" + it.t + "|" + it.name]).map(it => /chiang ?mai/i.test(it.q) ? it.q : it.q + city),
      stop(hotelOn(p, day.date))].filter(Boolean).filter((x, i, a) => x !== a[i - 1]).slice(0, 10);
    return pts.length >= 2 ? "https://www.google.com/maps/dir/" + pts.map(encodeURIComponent).join("/") : "";
  }
  const hasTemple = (day, p) => day && itemsFor(day, p).some(it => it.cat === "temple" && visible(it, p));

  // ---------- 天氣（Open-Meteo，16 天內才有預報） ----------
  const WMO = c => c === 0 ? ["☀️", "晴"] : c <= 3 ? ["⛅", "多雲"] : c <= 48 ? ["🌫", "有霧"] : c <= 67 ? ["🌧", "有雨"] : c <= 82 ? ["🌦", "陣雨"] : ["⛈", "雷雨"];
  async function weather(key) {
    const pl = T.places[key];
    const cache = store.get("wx." + key, null);
    if (cache && Date.now() - cache.at < 3 * 3600e3) return cache.data;
    try {
      const u = `https://api.open-meteo.com/v1/forecast?latitude=${pl.lat}&longitude=${pl.lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&timezone=Asia%2FBangkok&forecast_days=16`;
      const r = await fetch(u); const j = await r.json();
      store.set("wx." + key, { at: Date.now(), data: j.daily });
      return j.daily;
    } catch { return cache ? cache.data : null; }
  }
  async function wxHtml(key, iso) {
    const pl = T.places[key];
    const d = await weather(key);
    const i = d ? d.time.indexOf(iso) : -1;
    const coat = pl.mountain ? "山上清晨很冷，一定要帶厚外套。" : "";
    if (i < 0) {
      const avg = pl.mountain ? "5–20°C" : "14–30°C，很少下雨";
      return `<div class="wx"><div class="temp">🌤</div><div><b>${esc(pl.name)}</b> 一月平均 ${avg}${coat ? `<br><span class="muted">${coat}</span>` : ""}</div></div>`;
    }
    const [ic, txt] = WMO(d.weather_code[i]);
    const lo = Math.round(d.temperature_2m_min[i]), hi = Math.round(d.temperature_2m_max[i]);
    const cold = lo <= 15 ? "早晚涼，帶外套。" : "";
    return `<div class="wx"><div class="temp">${ic} ${lo}–${hi}°</div><div><b>${esc(pl.name)}</b> ${txt}，降雨機率 ${d.precipitation_probability_max[i] ?? "–"}%<br><span class="muted">${pl.mountain ? coat : cold}</span></div></div>`;
  }

  // ---------- 首頁 ----------
  function renderHome() {
    const p = person(), n = nowCnx(), v = $("#v-home");
    if (!p) { v.innerHTML = `<div class="card">先選你是誰，才看得到自己的航班。</div>`; return; }
    const pres = presence(p, n.date);
    let html = "";
    if (n.date < p.arr.date) {
      const left = Math.round((new Date(p.arr.date) - new Date(n.date)) / 864e5);
      html += `<div class="hero">${CNX_SCENE}<p class="hello">${esc(p.name)}，準備出發！</p><div class="count1">還有 <b>${left}</b> 天</div><p class="stay">你會在清邁待 ${nights(p)} 晚</p></div>`;
    } else if (pres === "in") {
      const idx = T.days.findIndex(d => d.date === n.date);
      const day = dayOf(n.date);
      html += `<div class="hero">${CNX_SCENE}<p class="hello">DAY ${dayNo(p, n.date)}・${md(n.date)}（${wk(n.date)}）</p><p class="stay">${esc(day ? day.title : "")}</p>${hotelOn(p, n.date) ? `<button class="tag" data-hotel="${T.hotels.indexOf(hotelOn(p, n.date))}">${ICON.stay} 今晚住 ${esc(hotelOn(p, n.date).name)} ›</button>` : ""}</div>`;
      const next = day && itemsFor(day, p).find(it => visible(it, p) && /^\d\d:\d\d$/.test(it.t) && it.t >= n.hm);
      if (next) html += `<div class="card"><div class="muted">下一個行程</div><div class="next"><div class="t">${esc(next.t)}</div><b>${esc(next.name)}</b>${next.q ? `<div style="margin-top:8px"><a class="btn" href="${mapUrl(next.q)}" target="_blank" rel="noopener">Google 地圖路線</a></div>` : ""}</div></div>`;
    } else {
      html += `<div class="hero">${CNX_SCENE}<p class="hello">歡迎回家，${esc(p.name)}！</p><p class="stay">記帳結算在「記帳」分頁</p></div>`;
    }
    // 寺廟提醒：今天或明天
    const today = dayOf(n.date), tmr = dayOf(addDays(n.date, 1));
    if (pres === "in" && today && today.remind) html += `<div class="card warn"><b>💰 今天的提醒</b><br>${esc(today.remind)}</div>`;
    if (pres === "in" && hasTemple(today, p)) html += `<div class="card alert"><b>🛕 今天有寺廟行程</b><br>${TEMPLE_RULE}</div>`;
    else if (presence(p, addDays(n.date, 1)) === "in" && hasTemple(tmr, p) && n.date >= addDays(p.arr.date, -1)) html += `<div class="card warn"><b>🛕 明天有寺廟行程</b><br>今晚先把衣服挑好：${TEMPLE_RULE}</div>`;
    // 航班
    html += `<h2>我的航班</h2><div class="card"><div class="flight">
      <span class="lbl">去程</span><span><span class="big">${md(p.arr.date)} ${p.arr.time}</span> 抵達清邁<br><span class="muted">${esc(p.arr.flight)}・${esc(p.arr.from)} ${p.arr.dep} 起飛</span></span>
      <span class="lbl">回程</span><span><span class="big">${md(p.ret.date)} ${p.ret.time}</span> 清邁起飛<br><span class="muted">${esc(p.ret.flight)}・${esc(p.ret.to)} ${p.ret.land} 抵達</span>
      ${early(p) ? `<br><b style="color:var(--wine)">⚠ 凌晨起飛：${md(lastDay(p))}（${wk(lastDay(p))}）晚上就要出發去機場</b>` : ""}</span>
    </div></div>`;
    html += checkinCard(p);
    const tdac = addDays(p.arr.date, -3);
    if (n.date <= p.arr.date) html += `<div class="card warn"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px"><b>TDAC 數位入境卡</b><a href="https://ianchen.life/tdac-thailand-arrival-card/" target="_blank" rel="noopener" style="font-size:.9rem;white-space:nowrap">填寫教學 ›</a></div>${md(tdac)}（${wk(tdac)}）起可以填，最晚抵達前填好。官網 <a href="https://tdac.immigration.go.th" target="_blank" rel="noopener">tdac.immigration.go.th</a> 是免費的，要收費的都是假網站。${tdacStay(p)}</div>`;
    html += `<h2>更多資訊</h2>` + moreCards();
    v.innerHTML = html;
    if (!n.real) v.insertAdjacentHTML("afterbegin", `<button class="card warn" data-preoff style="width:100%;text-align:left;font:inherit">預覽模式：${md(n.date)}（${wk(n.date)}）・點這裡關掉</button>`);
  }

  // TDAC 住宿欄：第一晚的飯店，只要省和「飯店名（完整英文地址）」，每欄可以複製
  function tdacStay(p) {
    const h = hotelOn(p, p.arr.date); if (!h) return "";
    const prov = (h.addr.split(",").pop().trim().match(/^(.*?)\s*\d{5}$/) || [])[1];
    const rows = [["省", prov], ["地址", `${h.name} (${h.addr})`]].filter(r => r[1]);
    const row = ([k, v]) => `<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span class="muted" style="width:5.2em;flex:none">${k}</span><span style="flex:1">${esc(v)}</span><button class="btn ghost" data-copy="${esc(v)}" style="min-height:30px;padding:0 10px">複製</button></div>`;
    const box = (title, list) => `<div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--line, #e5dcc3)"><b>${title}</b>${list.map(row).join("")}</div>`;
    return box("職業", [["公司職員", "Office worker"], ["自由工作者", "Freelancer"]]) + box(`住宿要填第一晚：${esc(h.name)}`, rows);
  }

  // 線上報到：依每個人搭的航空，算出去程、回程什麼時候開放
  // 電子機票檔案存在手機的 IndexedDB（localStorage 放不下檔案），不會上傳
  let dbP = null;
  function fileDb(op, key, val) {
    dbP = dbP || new Promise((ok, no) => {
      const r = indexedDB.open("cm-files", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("f");
      r.onerror = () => { dbP = null; no(r.error); };
      r.onsuccess = () => ok(r.result);
    });
    return dbP.then(db => new Promise((ok, no) => {
      const tx = db.transaction("f", op === "get" ? "readonly" : "readwrite"), st = tx.objectStore("f");
      const q = op === "get" ? st.get(key) : op === "put" ? st.put(val, key) : st.delete(key);
      tx.oncomplete = () => ok(q.result); tx.onerror = tx.onabort = () => no(tx.error);
    }));
  }
  // 機票用後端（同組共用）：手機沒有就先下載
  const shared = key => (key === "arr" || key === "ret") && T.api && store.get("code", "") && person();
  const serverTicket = key => (acct().tickets || []).find(t => t.leg === key && t.file);
  async function openTicket(key) {
    let f = await fileDb("get", key).catch(() => null);
    if (!f && shared(key) && serverTicket(key)) {
      try {
        const j = await api({ a: "ticket", k: store.get("code", ""), me: person().id, leg: key });
        if (!j.ok) throw j.err;
        const bin = atob(j.data), u8 = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
        f = new Blob([u8], { type: j.mime || "application/pdf" });
        await fileDb("put", key, f).catch(() => {});
      } catch (e) { return alert(navigator.onLine ? "拿不到電子機票，等一下再試" : "沒有網路，連上網路再開一次"); }
    }
    if (!f) return alert("找不到檔案，請重新上傳");
    const url = URL.createObjectURL(f);
    if (/^image\//.test(f.type)) return openSheet(`<img src="${url}" style="width:100%;border-radius:12px">`);
    const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.click();
  }
  // 一起買票的人（data.js 的 ticketGroups）
  const ticketMates = () => { const p = person(); const g = p && (T.ticketGroups || []).find(x => x.includes(p.id)); return g ? g.filter(id => id !== p.id) : []; };
  // 手機裡有、後端沒有的代號和電子機票（例如後端更新前填的），自動補傳一次
  let backfilled = false;
  async function backfillTickets(server) {
    if (backfilled || !person() || store.get("tixOwner", "") !== person().id) return; backfilled = true;
    const pn = store.get("pnr", {}), tix = store.get("tix", {});
    for (const leg of ["arr", "ret"]) {
      const t = server.find(x => x.leg === leg) || {};
      if (pn[leg] && !t.pnr) pushOp({ type: "ticketPnr", leg, pnr: pn[leg] });
      if (tix[leg] && !t.file) { const f = await fileDb("get", leg).catch(() => null); if (f) uploadTicket(leg, new File([f], tix[leg], { type: f.type })); }
    }
  }
  async function uploadTicket(key, f) {
    try {
      const data = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.onerror = no; r.readAsDataURL(f); });
      const res = await fetch(T.api, { method: "POST", body: JSON.stringify({ k: store.get("code", ""), me: person().id, leg: key, name: f.name, mime: f.type, data }) });
      const j = await res.json();
      if (!j.ok) throw j.err;
      store.set("acct", { ...acct(), tickets: [...(acct().tickets || []).filter(t => t.leg !== key), { leg: key, pnr: (store.get("pnr", {})[key] || ""), file: f.name }] });
      if (cur === "home") renderHome();
      sync();
    } catch (e) { alert("電子機票存在這支手機了，但沒有傳到雲端" + (ticketMates().length ? "，" + ticketMates().map(nameOf).join("、") + " 會看不到" : "") + "。有網路時再上傳一次"); }
  }
  // 第幾天：從每個人自己抵達那天算 Day 1
  const dayNo = (p, iso) => p ? Math.round((new Date(iso) - new Date(p.arr.date)) / 864e5) + 1 : T.days.findIndex(d => d.date === iso) + 1;
  function checkinCard(p) {
    const legs = [
      { lbl: "去程", f: p.arr.flight, date: p.arr.date, time: p.arr.dep, tz: "+08:00", from: p.arr.from },
      { lbl: "回程", f: p.ret.flight, date: p.ret.date, time: p.ret.time, tz: "+07:00", from: "清邁" }
    ];
    const pnr = store.get("pnr", {});
    const rows = legs.map((l, k) => {
      const key = k ? "ret" : "arr";
      const c = T.checkin[l.f.slice(0, 2)];
      if (!c) return "";
      const dep = new Date(`${l.date}T${l.time}:00${l.tz}`);
      const open = new Date(dep - c.hours * 3600e3);
      const off = l.tz === "+08:00" ? 8 : 7;
      const o = new Date(open.getTime() + off * 3600e3).toISOString();
      const oIso = o.slice(0, 10), oHm = o.slice(11, 16);
      const now = Date.now();
      if (now >= dep) return ""; // 飛走的就不顯示
      const st = now >= open ? `<span class="tag me">現在可以報到</span>` : "";
      return `<div style="margin:8px 0"><b>${l.lbl}・${esc(l.f)}</b>${st}<br>${md(oIso)}（${wk(oIso)}）${oHm} 起可以報到
        ${c.note ? `<br><span class="muted">${esc(c.note)}</span>` : ""}<br><a href="${c.url}" target="_blank" rel="noopener">到${esc(c.name)}官網／App 報到</a>
        <div class="addrow" style="align-items:center"><input data-pnr="${key}" class="${pnr[key] ? "filled" : ""}" autocapitalize="characters" autocomplete="off" placeholder="訂位代號" value="${esc(pnr[key] || "")}"><button class="btn ghost" data-copypnr="${key}">複製</button></div>
        ${fileBtn(key, "電子機票")}</div>`;
    }).join("");
    const mates = T.api ? ticketMates() : [];
    return rows ? `<div class="card"><b>✈ 線上報到</b>${mates.length ? `<span class="tag" style="margin-left:8px">和 ${mates.map(nameOf).map(esc).join("、")} 共用</span>` : ""}${rows}</div>` : "";
  }

  // ---------- 每日行程 ----------
  let selDay = null;
  function renderDays() {
    const p = person(), n = nowCnx(), v = $("#v-days");
    const shown = T.days.filter(d => presence(p, d.date) === "in"); // 還沒到、已經回台灣的日子都不顯示
    if (!selDay || !shown.some(d => d.date === selDay)) selDay = shown.some(d => d.date === n.date) ? n.date : (p ? p.arr.date : T.start);
    const strip = shown.map(d => `<button data-day="${d.date}" class="${d.date === selDay ? "sel" : ""} ${presence(p, d.date) !== "in" ? "away" : ""}"><small>${presence(p, d.date) === "in" ? "Day " + dayNo(p, d.date) : "&nbsp;"}</small><b>${md(d.date)}</b><small>週${wk(d.date)}</small></button>`).join("");
    const day = dayOf(selDay), pres = presence(p, selDay);
    let html = `<div class="days" id="strip">${strip}</div>`;
    html += `<div class="card dayhead"><h3>${esc(day.title)}</h3>${hotelOn(p, day.date) ? `<button class="tag" data-hotel="${T.hotels.indexOf(hotelOn(p, day.date))}">${ICON.stay} 今晚住 ${esc(day.stay || hotelOn(p, day.date).name)} ›</button>` : day.stay ? `<span class="tag">今晚住 ${esc(day.stay)}</span>` : ""}`;
    html += `<div id="dayWx" style="margin-top:10px" class="muted">天氣載入中…</div>${routeUrl(day, p) ? `<a class="btn ghost" style="width:100%;margin-top:10px" href="${routeUrl(day, p)}" target="_blank" rel="noopener">${ICON.sight} 今天 Google Map 路線</a>` : ""}</div>`;
    if (day.remind && pres === "in") html += `<div class="card warn"><b>💰 提醒</b><br>${esc(day.remind)}</div>`;
    if (hasTemple(day, p) && pres === "in") html += `<div class="card alert"><b>🛕 今天有寺廟</b><br>${TEMPLE_RULE}</div>`;
    // 「我不去」：自己隱藏的原本行程（只存手機，鍵：日期|時間|名稱）
    const hid = store.get("hidden", {}), hk = it => day.date + "|" + it.t + "|" + it.name;
    const all = itemsFor(day, p), items = all.filter(it => !hid[hk(it)]), hidden = all.filter(it => hid[hk(it)]);
    // 打勾：只算自己看得到的行程，存在手機（鍵：日期|時間|名稱）
    const done = store.get("done", {}), notes = store.get("notes", {}), dk = it => day.date + "|" + it.t + "|" + it.name;
    const can = it => visible(it, p) && pres === "in";
    const todo = items.filter(can), cnt = todo.filter(it => done[dk(it)]).length;
    if (todo.length) html += `<p class="muted" style="margin:10px 0 0;text-align:right">${cnt}/${todo.length} 已完成</p>`;
    html += `<div class="timeline">` + items.map((it, i) => {
      const mine = it.mine || (it.only && p && it.only.includes(p.id));
      const dim = !visible(it, p) || (pres !== "in" && !it.mine), ok = can(it) && done[dk(it)];
      return `<div class="item ${dim ? "dim" : ""} ${mine ? "mine" : ""} ${ok ? "done" : ""}"><div class="t">${esc(it.t)}</div><div class="ic c-${it.cat}">${ICON[it.cat] || "•"}</div>
        <button class="body" data-item="${i}"><b>${esc(it.name)}</b>${it.area ? `<span class="area">${esc(it.area)}</span>` : ""}${it.memo ? `<span class="memo">${esc(it.memo)}</span>` : ""}${notes[dk(it)] ? `<span class="nsnip">📝 ${esc(notes[dk(it)].length > 30 ? notes[dk(it)].slice(0, 30) + "…" : notes[dk(it)])}</span>` : ""}</button>
        ${can(it) ? `<button class="chk" data-done="${esc(dk(it))}" aria-label="完成">${ok ? "✓" : ""}</button>` : "<span></span>"}</div>`;
    }).join("") + `</div>`;
    if (hidden.length) html += `<details class="hid"><summary class="muted">已隱藏 ${hidden.length} 項</summary>${hidden.map(it => `<div class="place"><div class="info">${esc(it.t)}　${esc(it.name)}</div><button class="btn ghost" data-unhide="${esc(hk(it))}" style="min-height:32px;padding:0 12px">拿回來</button></div>`).join("")}</details>`;
    if (pres === "in" && !day.group) html += `<button class="btn ghost" data-myadd style="width:100%;margin-top:12px">＋ 加我的行程</button>`;
    const nCnt = Object.keys(store.get("notes", {})).length;
    if (nCnt) html += `<button class="btn ghost" data-notes style="width:100%;margin-top:12px">📝 我的旅行筆記（${nCnt}）</button>`;
    v.innerHTML = html;
    v._items = items;
    const s = $("#strip .sel"); if (s) s.scrollIntoView({ inline: "center", block: "nearest" });
    wxHtml(day.wx, day.date).then(h => { const el = $("#dayWx"); if (el) el.innerHTML = h; });
  }
  function openItem(it) {
    openSheet(`<h3 style="margin:0 0 4px;font-family:var(--serif)">${ICON[it.cat] || ""} ${esc(it.name)}</h3>
      <div class="muted">${md(selDay)}（${wk(selDay)}）${/\d/.test(it.t) ? "・約 " + esc(it.t) : "・" + esc(it.t)}${it.area ? "・" + esc(it.area) : ""}</div>
      ${it.note ? `<p>${lnk(it.note)}</p>` : ""}
      ${it.cat === "temple" ? `<div class="card alert">${TEMPLE_RULE}</div>` : ""}
      ${it.maps ? `<p style="display:flex;gap:8px;flex-wrap:wrap">${it.maps.map(([l, q]) => `<a class="btn ghost" href="${/^https:/.test(q) ? esc(q) : mapUrl(q)}" target="_blank" rel="noopener">📍 ${esc(l)}</a>`).join("")}</p>`
        : it.q || it.url ? `<p><a class="btn" href="${it.url ? esc(it.url) : mapUrl(it.q)}" target="_blank" rel="noopener">📍 Google 地圖</a></p>` : ""}
      ${/去機場|回程/.test(it.name) && it.cat === "move" ? `<div class="card warn"><b>退稅流程</b>${taxHtml()}</div>` : ""}
      <div class="nbox"><b>📝 我的筆記</b><textarea data-note="${esc(selDay + "|" + it.t + "|" + it.name)}" maxlength="1000" placeholder="寫點心得…">${esc(store.get("notes", {})[selDay + "|" + it.t + "|" + it.name] || "")}</textarea></div>
      ${!it.own && !it.mine && !dayOf(selDay).group && presence(person(), selDay) === "in" ? `<button class="btn ghost" data-hide="${esc(selDay + "|" + it.t + "|" + it.name)}" style="width:100%">我不去，從我的行程拿掉</button>` : ""}
      ${it.own ? `<div style="display:flex;gap:8px"><button class="btn ghost" data-myedit="${esc(it.id)}" style="flex:1">修改</button><button class="btn ghost" data-mydel="${esc(it.id)}">刪除</button></div>` : ""}`);
  }
  // 退稅流程（以每本護照 20,000 泰銖分兩種）
  function taxHtml() {
    const x = T.taxRefund, ol = a => `<ol style="margin:4px 0 8px;padding-left:1.3em">${a.map(t => `<li style="margin:3px 0">${esc(t)}</li>`).join("")}</ol>`;
    return `<p style="margin:6px 0 8px">${esc(x.before)}</p><b>每本護照未滿 20,000 泰銖</b>${ol(x.under)}<b>每本護照滿 20,000 泰銖</b>${ol(x.over)}<p class="muted" style="margin:0">${esc(x.note)}</p>`;
  }
  // 自己加行程：時間、名稱、備註、地圖連結，只存在手機
  function myItemForm(id, preset) {
    const x = id ? store.get("myItems", []).find(y => y.id === id) : { date: selDay, t: "", name: "", note: "", url: "", ...preset };
    const p = person(), days = T.days.filter(d => presence(p, d.date) === "in" && (!d.group || d.date === x.date));
    openSheet(`<h3 style="margin:0 0 10px;font-family:var(--serif)">${id ? "修改" : "加"}我的行程</h3>
      <div class="addrow" style="align-items:center"><span class="muted">日期</span><select id="mDate" class="fsel">${days.map(d => `<option value="${d.date}" ${d.date === x.date ? "selected" : ""}>${md(d.date)}（${wk(d.date)}）</option>`).join("")}</select></div>
      <div class="addrow" style="align-items:center"><span class="muted">時間</span><input id="mTime" type="time" value="${/^\d\d:\d\d$/.test(x.t) ? x.t : ""}" class="fsel"></div>
      <div class="addrow"><input id="mName" maxlength="80" placeholder="要去哪裡、做什麼" value="${esc(x.name)}"></div>
      <div class="addrow"><input id="mNote" maxlength="100" placeholder="備註" value="${esc(x.note || "")}"></div>
      <div class="addrow"><input id="mUrl" inputmode="url" placeholder="Google 地圖連結" value="${esc(x.url || "")}"></div>
      <button class="btn" id="mSave" style="width:100%;margin-top:8px">儲存</button>`);
    $("#mSave").onclick = () => {
      const y = { id: id || uid(), date: $("#mDate").value, t: $("#mTime").value || "自由", name: $("#mName").value.trim(), note: $("#mNote").value.trim(), url: okUrl($("#mUrl").value.trim()), q: x.q || "" };
      if (!y.name) return $("#mName").focus();
      store.set("myItems", [...store.get("myItems", []).filter(z => z.id !== y.id), y]);
      selDay = y.date; closeSheet(); go("days");
    };
  }
  // 加完我的點，問要不要排進哪一天
  function askDay(place) {
    const p = person(), days = T.days.filter(d => presence(p, d.date) === "in" && !d.group);
    openSheet(`<h3 style="margin:0 0 10px;font-family:var(--serif)">要排進哪一天？</h3><p style="margin:0 0 10px"><b>${esc(place.name)}</b></p>
      <div class="chips wrap">${days.map(d => `<button data-askday="${d.date}">${md(d.date)}（${wk(d.date)}）</button>`).join("")}</div>
      <button class="btn ghost" id="askNo" style="width:100%;margin-top:10px">先不用</button>`);
    $("#sheetBody").onclick = e => { const b = e.target.closest("[data-askday]"); if (b) myItemForm(null, { date: b.dataset.askday, name: place.name, note: place.note, url: place.url, q: place.q }); };
    $("#askNo").onclick = closeSheet;
  }

  // ---------- 指南 ----------
  const gState = { area: "全部", cat: "全部", day: null, fav: false };
  // 自己加的點（只存在手機）＋大家分享的點（有通關碼才看得到），轉成和 T.guide 一樣的格式，第 7 欄放來源
  function guideAll() {
    const me = (person() || {}).id;
    const mine = store.get("myPlaces", []).map(x => [x.area || "大家加的點", x.name, x.cat || "其他", x.note, null, okUrl(x.url), { id: x.id, mine: true, local: true }]);
    const shared = (T.api && store.get("code", "") ? acct().places : []).map(x => [x.area || "大家加的點", x.name, x.cat || "其他", x.note, null, okUrl(x.url), { id: x.id, by: x.by, mine: x.by === me }]);
    return [...T.guide, ...mine, ...shared];
  }
  // 清邁手繪示意圖：位置照經緯度換算（經度 98.915–99.025、緯度 18.745–18.815），點區域名稱就篩選指南
  function guideMap(sel) {
    // 住宿：只畫這個人住到的（象山民宿不在地圖範圍）；北門外三間很近，共用一個位置
    const SPOT = { "Hi Chiangmai Hotel": ["n", "Hi Chiangmai"], "Ma Vieng Chiang Mai": ["n", "Ma Vieng"], "Home Chiang Mai Hotel": ["n", "Home Chiangmai"], "Eleven Pillar Site Chiangmai": ["c", "Eleven Pillar"] };
    const p = person(), mine = [...new Set(T.hotels.filter(h => SPOT[h.name] && (!p || h.who.includes(p.id))).map(h => h.name))];
    const names = k => mine.filter(n => SPOT[n][0] === k).map(n => SPOT[n][1]);
    const house = (x, y) => `<g class="ghouse"><path d="M${x - 6.5} ${y - 4} L${x} ${y - 10} L${x + 6.5} ${y - 4}Z"/><rect x="${x - 4.8}" y="${y - 4.5}" width="9.6" height="7.5"/><rect x="${x - 1.4}" y="${y - 1.5}" width="2.8" height="4.5" fill="#fbf8f2"/></g>`;
    const nN = names("n"), nC = names("c");
    // 一間一列，從房子旁邊往下排
    const north = nN.length ? house(222, 48) + nN.map((n, i) => `<text x="230" y="${47 - (nN.length - 1) * 3.5 + i * 8}" class="gh">${n}</text>`).join("") : "";
    const center = nC.length ? house(231, 102) + `<text x="231" y="114" class="gh" text-anchor="middle">${nC.join("・")}</text>` : "";
    const zone = (a, x, y, w, l) => `<g class="gz${sel === a ? " on" : ""}" data-g="area" data-val="${esc(a)}"><rect x="${x - w / 2}" y="${y - 9}" width="${w}" height="18" rx="9"/><text x="${x}" y="${y + 3.6}">${l}</text></g>`;
    return `<svg class="gmap" viewBox="0 0 360 250" role="img" aria-label="清邁地圖"><defs><filter id="gmh"><feTurbulence baseFrequency=".05" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2.5"/></filter></defs><g filter="url(#gmh)">
      <rect width="360" height="250" fill="#e4eaec"/>
      <path d="M0 0 H70 C58 30 72 52 60 80 C50 110 64 150 40 190 C30 210 20 230 0 240Z" fill="#c9d3c8"/>
      <path d="M8 60 L30 28 L52 62Z M30 70 L48 44 L66 76Z" fill="#a8b8a6" stroke="#6e7f6c" stroke-width="1.2"/>
      <path d="M290 0 C284 40 292 70 282 100 C274 130 284 170 276 210 C272 228 274 240 272 250" fill="none" stroke="#9fb8c8" stroke-width="9" stroke-linecap="round"/>
      <path d="M206 68 H257 V121 H206Z" fill="#d6e2e8" stroke="#4f7a96" stroke-width="3.5"/>
      <path d="M164 126 L164 214" stroke="#807268" stroke-width="5" stroke-linecap="round"/>
    </g>
      <text x="354" y="12" class="gt" text-anchor="end">濱河 Ping River</text>
      <text x="6" y="98" class="gt">素帖山</text>
      ${zone("古城內", 231, 80, 40, "古城")}
      ${zone("古城北邊／Santitham", 206, 22, 60, "古城北邊")}
      ${zone("尼曼區", 172, 60, 48, "尼曼區")}
      ${zone("清大", 116, 56, 58, "清邁大學")}
      ${zone("藝術村／悟孟寺", 114, 128, 70, "藝術村・悟孟寺")}
      ${zone("素帖山", 40, 118, 48, "素帖山寺")}
      ${zone("古城東邊／昌孟／河邊", 300, 78, 60, "昌孟・河邊")}
      ${zone("古城南邊", 231, 140, 60, "古城南邊")}
      ${zone("西南郊", 70, 222, 52, "西南郊")}
      ${zone("東郊", 330, 160, 44, "東郊 →")}
      ${zone("北郊／Mae Rim", 128, 16, 80, "↑ 北郊 Mae Rim")}
      ${north}${center}
      <text x="171" y="174" class="gt">✈ 清邁機場</text>
      <text x="354" y="244" class="gnote" text-anchor="end">＊示意圖，看大致方位用</text>
    </svg>`;
  }
  function renderGuide() {
    const n = nowCnx(), all = guideAll();
    if (!gState.day) gState.day = dayOf(n.date) ? n.date : (person() ? person().arr.date : T.start); // 出發前先選自己抵達那天
    const favs = store.get("fav", []);
    const areas = ["全部", ...new Set(all.map(g => g[0]))];
    const cats = ["全部", ...new Set(all.map(g => g[2]))];
    const dow = new Date(gState.day + "T00:00:00Z").getUTCDay();
    const list = all.filter(g => (gState.area === "全部" || g[0] === gState.area) && (gState.cat === "全部" || g[2] === gState.cat) && (!gState.fav || favs.includes(g[1])));
    const chip = (arr, key) => `<div class="chips wrap">${arr.map(a => `<button data-g="${key}" data-val="${esc(a)}" class="${gState[key] === a ? "sel" : ""}">${esc(a)}</button>`).join("")}</div>`;
    let html = `<h2>自由活動指南</h2><p class="muted">P人也可以依區域找吃、找玩。選日期之後，那天公休的店會變淡。</p>`;
    html += `<div class="chips">${T.days.filter(d => presence(person(), d.date) === "in").map(d => `<button data-g="day" data-val="${d.date}" class="${gState.day === d.date ? "sel" : ""}">${md(d.date)} 週${wk(d.date)}</button>`).join("")}</div>`;
    html += guideMap(gState.area) + chip(areas, "area") + chip(cats, "cat");
    html += `<div class="chips"><button data-g="fav" data-val="1" class="${gState.fav ? "sel" : ""}">♥ 只看我想去的</button></div>`;
    const groups = {};
    list.forEach(g => (groups[g[0]] = groups[g[0]] || []).push(g));
    html += Object.keys(groups).map(a => `<h2>${esc(a)}</h2><div class="card">` + groups[a].map(g => {
      const closed = g[4] && g[4].includes(dow), src = g[6];
      const who = !src ? "" : src.local ? `・<span class="tag me" style="margin:0">只有你看得到</span>` : `・<span class="tag" style="margin:0">${esc(nameOf(src.by))} 推薦</span>`;
      const ft = (T.features || {})[g[1]];
      return `<div class="place ${closed ? "closed" : ""}"><div class="info"><b>${esc(g[1])}</b>${ft ? `<span class="feat">${esc(ft)}</span>` : ""}<span class="muted">${esc(g[2])}${g[3] ? "・" + esc(g[3]) : ""}${closed ? `・<b style="color:var(--wine)">週${WK[dow]}公休</b>` : ""}${who}</span></div>
        <a class="go" href="${esc(g[5] || mapUrl(g[1]))}" target="_blank" rel="noopener">地圖</a>${src && src.mine ? `<button class="heart" data-delp="${esc(src.id)}" data-local="${src.local ? 1 : ""}" aria-label="刪除" style="color:var(--soft)">✕</button>` : `<button class="heart" data-fav="${esc(g[1])}" aria-label="想去">${favs.includes(g[1]) ? "♥" : "♡"}</button>`}</div>`;
    }).join("") + `</div>`).join("") || `<div class="card muted">沒有符合的地點</div>`;
    html += `<div class="card green" id="addPlace"><b>＋ 加我的點</b><p class="muted" style="margin:4px 0 0">在 Google 地圖按「分享」→「複製連結」，貼到這裡按「讀取」。</p>
      <div class="addrow"><input id="pUrl" inputmode="url" placeholder="https://maps.app.goo.gl/…" value="${esc(gState.url || "")}"><button class="btn" id="pRead">讀取</button></div><div id="pForm"></div></div>`;
    $("#v-guide").innerHTML = html;
    $("#pRead").onclick = readPlace;
  }
  async function readPlace() {
    const url = $("#pUrl").value.trim(), code = store.get("code", ""), p = person();
    gState.url = url;
    let place = null;
    if (!okUrl(url)) { $("#pForm").innerHTML = `<p style="color:var(--wine)">這不是 Google 地圖的分享連結。</p>`; return; }
    if (T.api && code && p) {
      $("#pForm").innerHTML = `<p class="muted">讀取中…</p>`;
      try { const j = await api({ a: "resolve", k: code, me: p.id, url }); if (j.ok) place = j.place; } catch {}
      // Google 有時把門牌放前面（「99/1, 99/2 Central Chiangmai, …」），店名只剩門牌時往後找有文字的那段
      if (place && !/[^\d\s\/\-,.]/.test(place.name || "")) {
        const hit = (place.addr || "").split(",").map(x => x.trim().replace(/^[\d\/\-\s]+/, "")).find(x => /[A-Za-z\u0E00-\u0E7F\u4E00-\u9FFF]/.test(x));
        if (hit) place = { ...place, name: hit };
      }
    }
    const areas = [...new Set(T.guide.map(g => g[0])), "大家加的點"], cats = [...new Set(T.guide.map(g => g[2])), "其他"];
    const canShare = T.api && code && p;
    $("#pForm").innerHTML = `${place ? "" : `<p class="muted">${canShare ? "讀不到店名，請自己填。" : "店名請自己填。"}</p>`}
      <div class="addrow"><input id="pName" maxlength="80" placeholder="店名" value="${esc(place ? place.name : "")}"></div>
      ${place && place.addr ? `<p class="muted" style="margin:4px 0">${esc(place.addr)}</p>` : ""}
      <div class="addrow"><select id="pArea" class="fsel">${areas.map(a => `<option ${a === "大家加的點" ? "selected" : ""}>${esc(a)}</option>`).join("")}</select><select id="pCat" class="fsel">${cats.map(c => `<option>${esc(c)}</option>`).join("")}</select></div>
      <div class="addrow"><input id="pNote" maxlength="100" placeholder="備註：必點、營業時間、公休日"></div>
      ${canShare ? `<label class="check"><input type="checkbox" id="pShare"><span>分享給大家（會顯示「${esc(p.name)} 推薦」）</span></label>` : ""}
      <button class="btn" id="pAdd" style="width:100%;margin-top:8px">加入</button>`;
    $("#pAdd").onclick = () => {
      const x = { name: $("#pName").value.trim(), area: $("#pArea").value, cat: $("#pCat").value, note: $("#pNote").value.trim(), url };
      if (!x.name) return $("#pName").focus();
      if ($("#pShare") && $("#pShare").checked) pushOp({ type: "savePlace", id: uid(), place: x });
      else store.set("myPlaces", [...store.get("myPlaces", []), { ...x, id: uid() }]);
      gState.url = ""; gState.area = "全部"; gState.cat = "全部"; renderGuide();
      askDay(x);
    };
  }

  // ---------- 匯率 ----------
  async function liveRate() {
    const c = store.get("rate", null);
    if (c && Date.now() - c.at < 6 * 3600e3) return c;
    try {
      const j = await (await fetch("https://open.er-api.com/v6/latest/TWD")).json();
      if (j.result === "success" && j.rates.THB) { const v = { at: Date.now(), r: j.rates.THB, upd: j.time_last_update_unix * 1000 }; store.set("rate", v); return v; }
    } catch {}
    return c;
  }
  // SuperRich 綠標牌價：由 Apps Script 去讀（官網不能跨網域讀取），手機存一小時
  async function srRate() {
    const c = store.get("sr", null);
    if (!T.api || (c && Date.now() - (c.got || 0) < 3600e3)) return c;
    try { const j = await api({ a: "rate" }); if (j.ok && j.superrich) { store.set("sr", { ...j.superrich, got: Date.now() }); return j.superrich; } } catch {}
    return c;
  }
  const when = t => new Date(t).toLocaleString("zh-TW", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
  // 換算用的匯率：自己輸入的牌價 → SuperRich → 市場參考價 → data.js 的備用值
  function rateNow() {
    const my = parseFloat(store.get("myRate", "")), sr = store.get("sr", null), live = store.get("rate", null);
    if (my) return { r: my, src: "你輸入的換匯所牌價" };
    if (sr) return { r: sr.r, src: `SuperRich 綠標台幣牌價（${when(sr.at)}）` };
    if (live) return { r: live.r, src: `市場參考價（${new Date(live.upd).toLocaleDateString("zh-TW")} 更新）` };
    return { r: T.rate.twdToThb, src: T.rate.note };
  }
  const B = x => "฿" + Math.round(x).toLocaleString();
  const N = x => "NT$" + Math.round(x / rateNow().r).toLocaleString();
  // 共用帳和個人花費可以記泰銖或台幣，沒寫幣別的當泰銖
  const curOf = x => x.cur === "TWD" ? "TWD" : "THB";
  const M = (v, cur) => cur === "TWD" ? "NT$" + Math.round(v).toLocaleString() : B(v);
  const alt = (v, cur) => cur === "TWD" ? "約 ฿" + Math.round(v * rateNow().r).toLocaleString() : "約 " + N(v);
  const toTwd = (v, cur) => cur === "TWD" ? v : v / rateNow().r;
  function renderMoney() {
    $("#v-money").innerHTML = `<h2>匯率換算</h2><div class="card money">
      <label>新台幣 NT$</label><input id="twd" inputmode="decimal" placeholder="0">
      <div class="swap">⇅ 1 台幣 ≈ <b id="rnow">${rateNow().r.toFixed(3)}</b> 泰銖 <button class="btn ghost" id="rateEdit" style="min-height:28px;padding:0 10px">改</button><br><span class="muted" id="rsrc"></span></div>
      <label>泰銖 ฿</label><input id="thb" inputmode="decimal" placeholder="0">
      <div class="qamt">${[100, 350, 500, 1000, 2000, 5000].map(a => `<button data-thb="${a}">฿${a.toLocaleString()}</button>`).join("")}</div></div>
      <div id="acctBox"></div>`;
    const twd = $("#twd"), thb = $("#thb"), fmt = x => x ? (Math.round(x * 100) / 100).toString() : "";
    twd.oninput = () => thb.value = fmt(parseFloat(twd.value) * rateNow().r);
    thb.oninput = () => twd.value = fmt(parseFloat(thb.value) / rateNow().r);
    // 市場參考價要標來源（Exchange Rate API 的使用條件）
    const refresh = () => { const n = rateNow(); $("#rnow").textContent = n.r.toFixed(3); $("#rsrc").innerHTML = esc(n.src) + (n.src.startsWith("市場") ? `・<a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates By Exchange Rate API</a>` : ""); if (twd.value) twd.oninput(); };
    refresh();
    $("#rateEdit").onclick = () => {
      const v = prompt("換匯所的牌價：1 台幣換幾泰銖？（清空就用 SuperRich）", store.get("myRate", ""));
      if (v === null) return;
      store.set("myRate", parseFloat(v) > 0 ? String(parseFloat(v)) : ""); refresh(); renderAcct();
    };
    $("#v-money").querySelectorAll("[data-thb]").forEach(b => b.onclick = () => { thb.value = b.dataset.thb; thb.oninput(); });
    Promise.all([liveRate(), srRate()]).then(() => { if (cur === "money") { refresh(); renderAcct(); } });
    renderAcct();
    sync();
  }

  // ---------- 共用記帳（Google 試算表＋Apps Script） ----------
  // 通關碼放在 LINE 群組連結的 #k=碼，點了手機就會記住。每筆共用帳：付款人、金額和幣別（泰銖或台幣）、分攤的人（平均分）、類別、備註。
  // 個人花費只存在自己的手機。沒網路時先排在 cm.q，有網路再上傳。
  const CATS = ["餐飲", "交通", "門票", "購物", "按摩", "住宿", "機票", "其他"];
  const CI = { 餐飲: "🍜", 交通: "🚕", 門票: "🎫", 購物: "🛍", 按摩: "💆", 住宿: "🏠", 機票: "✈️", 其他: "•" };
  const nameOf = id => (T.people.find(p => p.id === id) || {}).name || id;
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const acct = () => store.get("acct", { expenses: [], places: [], prepaid: [], at: 0 });
  const queue = () => store.get("q", []);
  const share = x => x.amt / x.split.length;
  // 只收 Google 地圖網址（網域要完整對上，google.壞人.com 這種不收）
  const okUrl = u => /^https:\/\/(maps\.app\.goo\.gl\/|goo\.gl\/maps\/|(www\.|maps\.)?google\.(com|com\.[a-z]{2}|co\.[a-z]{2})(\/maps|\/?\?)|maps\.google\.(com|com\.[a-z]{2}|co\.[a-z]{2})\/)/.test(u || "") ? u : "";
  let syncing = false, syncErr = "";
  async function api(params) {
    const r = await fetch(T.api + "?" + new URLSearchParams(params));
    return r.json();
  }
  // 把還沒上傳的修改套在資料上，畫面馬上看得到
  function applyOp(a, op) {
    const me = (person() || {}).id;
    if (op.type === "saveExp") a.expenses = [...a.expenses.filter(x => x.id !== op.id), { ...op.exp, id: op.id, by: me, t: op.t }];
    if (op.type === "delExp") a.expenses = a.expenses.filter(x => x.id !== op.id);
    if (op.type === "savePlace") a.places = [...a.places.filter(x => x.id !== op.id), { ...op.place, id: op.id, by: me }];
    if (op.type === "delPlace") a.places = a.places.filter(x => x.id !== op.id);
    if (op.type === "ticketDelFile") a.tickets = (a.tickets || []).map(t => t.leg === op.leg ? { ...t, file: "" } : t);
    return a;
  }
  function pushOp(op) {
    op.op = uid(); op.t = Date.now();
    store.set("q", [...queue(), op]);
    store.set("acct", applyOp(acct(), op));
    sync();
  }
  // 個人資料雲端備份：打勾、我不去、筆記、伴手禮（不含照片）等，整包存到後端的 personal 工作表，只回給本人
  // 新裝置第一次：雲端和手機合併；之後以最後修改的為準
  const PSYNC = ["done", "hidden", "myItems", "notes", "gifts", "prepDone", "lugDone", "prepExtra", "lugExtra", "myPlaces", "fav"];
  let pApplying = false, pTimer = null;
  store.onSet = k => {
    if (pApplying || !PSYNC.includes(k)) return;
    localStorage.setItem("cm.pt", JSON.stringify(Date.now())); localStorage.setItem("cm.pdirty", "1");
    clearTimeout(pTimer); pTimer = setTimeout(pushPersonal, 1000);
  };
  function personalPack() { const o = {}; PSYNC.forEach(k => { o[k] = store.get(k, null); }); return JSON.stringify(o); }
  async function pushPersonal() {
    const p = person(), code = store.get("code", "");
    if (!T.api || !code || !p || !store.get("pinit", 0) || !navigator.onLine) return;
    try {
      const res = await fetch(T.api, { method: "POST", keepalive: true, body: JSON.stringify({ k: code, me: p.id, kind: "personal", data: personalPack(), t: store.get("pt", Date.now()) }) });
      const j = await res.json();
      if (j.ok) localStorage.removeItem("cm.pdirty");
    } catch {}
  }
  function applyPersonal(d, merge) {
    pApplying = true;
    try {
      PSYNC.forEach(k => {
        if (!(k in d) || d[k] == null) return;
        const mine = store.get(k, null), srv = d[k];
        if (!merge || mine == null) return store.set(k, srv);
        if (Array.isArray(srv)) { // 有 id 的照 id 合併，字串照內容合併；手機上的優先
          const key = x => x && typeof x === "object" ? x.id : x, have = new Set(mine.map(key));
          store.set(k, [...mine, ...srv.filter(x => !have.has(key(x)))]);
        } else store.set(k, { ...srv, ...mine });
      });
    } finally { pApplying = false; }
  }
  function handlePersonal(sp) {
    let changed = false;
    if (!store.get("pinit", 0)) {
      if (sp && sp.data) { try { applyPersonal(JSON.parse(sp.data), true); changed = true; } catch {} }
      localStorage.setItem("cm.pinit", "1");
      if (changed || Object.keys(JSON.parse(personalPack())).some(k => store.get(k, null) != null)) { localStorage.setItem("cm.pdirty", "1"); localStorage.setItem("cm.pt", JSON.stringify(Date.now())); }
    } else if (sp && sp.data && sp.time > store.get("pt", 0)) {
      try { applyPersonal(JSON.parse(sp.data), false); localStorage.setItem("cm.pt", JSON.stringify(sp.time)); localStorage.removeItem("cm.pdirty"); changed = true; } catch {}
    }
    if (store.get("pdirty", 0)) pushPersonal();
    return changed;
  }
  // 切到別的 App 或關掉網頁時，還沒上傳的個人資料馬上送出
  document.addEventListener("visibilitychange", () => { if (document.hidden && store.get("pdirty", 0)) { clearTimeout(pTimer); pushPersonal(); } });
  window.addEventListener("pagehide", () => { if (store.get("pdirty", 0)) pushPersonal(); });
  async function sync() {
    const p = person(), code = store.get("code", "");
    if (!T.api || !code || !p || syncing || !navigator.onLine) return;
    syncing = true;
    try {
      let j;
      do {
        const batch = queue().slice(0, 5);
        j = await api(batch.length ? { a: "ops", k: code, me: p.id, d: JSON.stringify(batch) } : { a: "sync", k: code, me: p.id });
        if (!j.ok) {
          syncErr = j.err === "code" ? "通關碼不對，請點 LINE 群組裡的記帳連結，或重新輸入。" : "同步失敗，等一下會再試。";
          if (j.err === "code") store.set("code", "");
          break;
        }
        store.set("q", queue().filter(o => !batch.some(b => b.op === o.op)));
        syncErr = "";
      } while (queue().length);
      if (j && j.ok) {
        const a = queue().reduce(applyOp, { expenses: j.expenses, places: j.places, prepaid: j.prepaid, tickets: j.tickets || [], at: Date.now() });
        // 同組的人改過代號，就用後端的（還在排隊上傳的以手機為準）
        // 手機裡的代號、機票是誰的：換了身分就丟掉前一個人的，只用這個人在後端的資料
        if (store.get("tixOwner", "") && store.get("tixOwner", "") !== p.id) { // 舊資料沒記主人的先不動，也不補傳
          ["arr", "ret"].forEach(k => fileDb("delete", k).catch(() => {}));
          store.set("pnr", {}); store.set("tix", {}); store.set("tixOwner", p.id); backfilled = true;
        }
        const pn = store.get("pnr", {});
        (j.tickets || []).forEach(t => { if (t.pnr && !queue().some(o => o.type === "ticketPnr" && o.leg === t.leg)) pn[t.leg] = t.pnr; });
        store.set("pnr", pn);
        backfillTickets(j.tickets || []);
        store.set("acct", a);
        if (handlePersonal(j.personal) && !(document.activeElement && document.activeElement.matches("input,textarea"))) { const y = window.scrollY; R[cur](); window.scrollTo(0, y); }
        if (j.superrich) store.set("sr", { ...j.superrich, got: Date.now() });
      }
    } catch { syncErr = "沒有連上網路，記的帳先存在手機，有網路會自動上傳。"; }
    syncing = false;
    if (!syncErr && queue().length) setTimeout(sync, 500); // 同步時又排進來的（例如補傳的代號），馬上再送
    // 指南：正在填「加我的點」就先不重畫（不然表單會被清掉、畫面跳走）；重畫時保留捲動位置
    const busyGuide = cur === "guide" && ($("#pForm")?.innerHTML.trim() || document.activeElement?.closest?.("#addPlace"));
    if (cur === "money") renderAcct(); else if (cur === "guide" && !busyGuide) { const y = window.scrollY; renderGuide(); window.scrollTo(0, y); }
    else if (cur === "home" && !(document.activeElement && document.activeElement.matches("input"))) renderHome(); // 同組的人填的代號、上傳的機票
  }
  // 泰銖和台幣分開結算，不用換匯率
  function balances(exps, cur) {
    const b = {};
    T.people.forEach(p => b[p.id] = 0);
    exps.filter(x => curOf(x) === cur).forEach(x => { b[x.payer] += x.amt; x.split.forEach(s => b[s] -= share(x)); });
    return b;
  }
  // 結算：欠最多的先還給墊最多的，轉帳次數最多是人數減 1
  function settle(b) {
    const cr = [], db = [], out = [];
    Object.entries(b).forEach(([k, v]) => { if (v >= 0.5) cr.push([k, v]); else if (v <= -0.5) db.push([k, -v]); });
    cr.sort((x, y) => y[1] - x[1]); db.sort((x, y) => y[1] - x[1]);
    let i = 0, j = 0;
    while (i < db.length && j < cr.length) {
      const m = Math.min(db[i][1], cr[j][1]);
      if (m >= 0.5) out.push([db[i][0], cr[j][0], m]);
      db[i][1] -= m; cr[j][1] -= m;
      if (db[i][1] < 0.5) i++;
      if (cr[j][1] < 0.5) j++;
    }
    return out;
  }
  const aState = { sub: "list" };
  function renderAcct() {
    const box = $("#acctBox"); if (!box) return;
    const p = person();
    let h = `<h2 id="acct">共用記帳</h2>`;
    if (!T.api) { box.innerHTML = h + `<div class="card green"><b>即將推出</b><br><span class="muted">大家一起記帳、自動算「誰該給誰多少」，還有每個人這趟旅行的總花費。</span></div>`; return; }
    if (!p) { box.innerHTML = h + `<div class="card">先選你是誰，才能記帳。</div>`; return; }
    if (!store.get("code", "")) {
      box.innerHTML = h + `<div class="card"><b>輸入通關碼</b><p class="muted" style="margin:4px 0 0">點 LINE 群組裡的記帳連結就會自動填好，也可以在這裡輸入。</p>${syncErr ? `<p style="color:var(--wine)">${esc(syncErr)}</p>` : ""}
        <div class="addrow"><input id="codeIn" autocomplete="off" autocapitalize="off"><button class="btn" id="codeBtn">確定</button></div></div>`;
      $("#codeBtn").onclick = () => { const v = $("#codeIn").value.trim(); if (v) { store.set("code", v); syncErr = ""; renderAcct(); sync(); } };
      return;
    }
    const a = acct(), q = queue().length, r = rateNow().r;
    h += `<div class="chips">${[["list", "帳目"], ["settle", "結算"], ["mine", "我的總花費"]].map(([k, l]) => `<button data-sub="${k}" class="${aState.sub === k ? "sel" : ""}">${l}</button>`).join("")}</div>`;
    h += `<p class="muted" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:4px 0 10px">${syncErr ? `<span style="color:var(--wine)">${esc(syncErr)}</span>` : a.at ? `${when(a.at)} 更新` : "載入中…"}${q ? `・<b>還有 ${q} 筆沒上傳</b>` : ""}
      <button class="btn ghost" id="syncBtn" style="min-height:32px;padding:0 12px">重新整理</button></p>`;
    if (aState.sub === "list") {
      h += `<div style="display:flex;gap:8px;margin-bottom:12px"><button class="btn" data-exp="new" style="flex:1">＋ 共用帳</button><button class="btn ghost" data-exp="newp" style="flex:1">＋ 個人花費</button></div>`;
      // 個人花費也列在這裡，只有自己看得到
      const pers = store.get("personal", []).map(x => ({ ...x, own: true }));
      const exps = [...a.expenses, ...pers].sort((x, y) => String(y.date).localeCompare(String(x.date)) || (y.t || 0) - (x.t || 0));
      const days = [...new Set(exps.map(x => x.date))];
      h += days.map(d => `<h4 style="margin:14px 0 6px">${d ? `${md(d)}（${wk(d)}）` : "出發前／沒有日期"}</h4><div class="card">` + exps.filter(x => x.date === d).map(x => {
        if (x.own) return `<div class="place" data-pexp="${esc(x.id)}" style="cursor:pointer"><div class="info"><b>${CI[x.cat] || "•"} ${esc(x.note || x.cat)}</b><span class="muted">個人</span></div><b>${M(x.amt, curOf(x))}</b></div>`;
        const mine = x.by === p.id;
        return `<div class="place" ${mine ? `data-exp="${esc(x.id)}" style="cursor:pointer"` : ""}><div class="info"><b>${CI[x.cat] || "•"} ${esc(x.note || x.cat)}</b>
          <span class="muted">${esc(nameOf(x.payer))} 付・${x.split.length === T.people.length ? "全部人" : x.split.length + " 人"}分${x.split.includes(p.id) ? "（含你）" : ""}${mine ? "" : `・${esc(nameOf(x.by))} 記的`}</span></div>
          <div style="text-align:right;white-space:nowrap"><b>${M(x.amt, curOf(x))}</b><br><span class="muted">每人 ${M(share(x), curOf(x))}</span></div></div>`;
      }).join("") + `</div>`).join("");
    } else if (aState.sub === "settle") {
      const curs = a.expenses.some(x => curOf(x) === "TWD") ? ["THB", "TWD"] : ["THB"];
      curs.forEach(c => {
        const b = balances(a.expenses, c), tr = settle(b), unit = c === "TWD" ? "台幣" : "泰銖";
        h += `<div class="card"><b>${curs.length > 1 ? unit + "：" : ""}誰該給誰</b>` + (tr.length ? tr.map(([f, t, m]) => `<div class="place"><div class="info"><b>${esc(nameOf(f))} → ${esc(nameOf(t))}</b></div><div style="text-align:right;white-space:nowrap"><b>${M(m, c)}</b>${c === "THB" ? `<br><span class="muted">約 ${N(m)}</span>` : ""}</div></div>`).join("") : `<p class="muted">目前大家都打平了。</p>`)
          + `</div>`;
        h += `<div class="card"><b>${curs.length > 1 ? unit + "：" : ""}每個人的收支</b>` + T.people.map(pp => `<div class="place"><div class="info">${esc(pp.name)}${pp.id === p.id ? "（你）" : ""}</div><b style="color:${b[pp.id] > -0.5 ? "var(--accent-dk)" : "var(--wine)"}">${b[pp.id] > -0.5 ? "+" : "−"}${M(Math.abs(b[pp.id]), c)}</b></div>`).join("")
          + `<p class="muted">＋ 要拿回來　− 要再付</p></div>`;
      });
    } else {
      const personal = store.get("personal", []);
      // 每一項都分成 { THB, TWD } 兩種幣別加總
      const sum = (list, f) => list.reduce((o, x) => { o[curOf(x)] += f(x); return o; }, { THB: 0, TWD: 0 });
      const owed = sum(a.expenses, x => x.split.includes(p.id) ? share(x) : 0);
      const paid = sum(a.expenses, x => x.payer === p.id ? x.amt : 0);
      const pers = sum(personal, x => x.amt);
      const tw = o => o.THB / r + o.TWD;
      const pre = a.prepaid || [];
      const preTwd = pre.reduce((s, x) => s + (x.cur === "THB" ? x.amount / r : x.amount), 0);
      const total = preTwd + tw(owed) + tw(pers);
      const shop = personal.filter(x => x.cat === "購物" && curOf(x) === "THB").reduce((s, x) => s + x.amt, 0) + a.expenses.filter(x => x.cat === "購物" && curOf(x) === "THB" && x.split.includes(p.id)).reduce((s, x) => s + share(x), 0);
      const amt = (thb, twd) => thb == null ? `NT$${Math.round(twd).toLocaleString()}` : `${B(thb)}<br><span class="muted">約 ${N(thb)}</span>`;
      const amt2 = o => o.TWD ? `${o.THB ? B(o.THB) + "＋" : ""}NT$${Math.round(o.TWD).toLocaleString()}<br><span class="muted">合計約 NT$${Math.round(tw(o)).toLocaleString()}</span>` : amt(o.THB);
      const row = (l, v) => `<div class="place"><div class="info">${l}</div><div style="text-align:right;white-space:nowrap">${v}</div></div>`;
      h += `<div class="card green" style="text-align:center"><div class="muted">${esc(p.name)} 這趟旅行總花費</div><div style="font-family:var(--mono);font-size:2rem;color:var(--accent-dk)">約 NT$${Math.round(total).toLocaleString()}</div><div class="muted">預付＋共用帳的分攤＋個人花費</div></div>`;
      h += `<div class="card"><b>預付項目</b>` + (pre.length ? pre.map(x => row(esc(x.item), x.cur === "THB" ? amt(x.amount) : amt(null, x.amount))).join("") : `<p class="muted">Kana 還沒填你的預付項目（住宿分攤、象山團費）。</p>`) + `</div>`;
      h += `<div class="card"><b>旅途中</b>${row("共用帳裡你要分攤的", amt2(owed))}${row("個人花費", amt2(pers))}</div>`;
      const diffs = (paid.TWD || owed.TWD ? ["THB", "TWD"] : ["THB"]).map(c => {
        const d = paid[c] - owed[c], tag = c === "TWD" ? "台幣" : "泰銖";
        return Math.abs(d) < 0.5 ? `${tag}剛好打平 👍` : d > 0 ? `${tag}：大家要再給你 <b>${M(d, c)}</b>（${alt(d, c)}）` : `${tag}：你還要再付 <b>${M(-d, c)}</b>（${alt(-d, c)}）`;
      });
      h += `<div class="card"><b>共用帳的差額</b>${row("我先付出去的", amt2(paid))}${row("我應該付的", amt2(owed))}
        <p style="margin:10px 0 0">${diffs.join("<br>")}</p></div>`;
      if (shop >= 20000) h += `<div class="card warn"><b>🛍 你的購物已經超過 ${B(20000)}</b><br>回程提早到機場，先拿退稅單和商品給海關看、蓋章，再去托運行李。</div>`;
    }
    box.innerHTML = h;
    $("#syncBtn").onclick = () => sync();
  }
  function expForm(id, personal) {
    const p = person(), n = nowCnx();
    const x = id ? (personal ? store.get("personal", []) : acct().expenses).find(e => e.id === id) : null;
    const days = T.days.filter(d => presence(p, d.date) === "in").map(d => d.date);
    const here = iso => T.people.filter(pp => presence(pp, iso) === "in").map(pp => pp.id);
    const splitOf = d => d ? here(d) : T.people.map(pp => pp.id);
    const date = x ? x.date : days.includes(n.date) ? n.date : days[0];
    const split = x && !personal ? x.split : splitOf(date);
    const cat = x ? x.cat : "餐飲", cur0 = x ? curOf(x) : "THB";
    openSheet(`<h3 style="margin:0 0 10px;font-family:var(--serif)">${x ? "修改" : "記一筆"}${personal ? "個人花費" : "共用帳"}</h3>
      <div class="chips" id="fCur">${[["THB", "฿ 泰銖"], ["TWD", "NT$ 台幣"]].map(([c, l]) => `<button data-cur="${c}" class="${cur0 === c ? "sel" : ""}">${l}</button>`).join("")}</div>
      <div class="money"><label id="fAmtL">金額</label><input id="fAmt" inputmode="decimal" value="${x ? x.amt : ""}" placeholder="0"></div>
      <div class="muted" id="fTwd" style="margin:4px 0 10px"></div>
      <div class="chips wrap">${CATS.map(c => `<button data-fc="${c}" class="${cat === c ? "sel" : ""}">${CI[c]} ${c}</button>`).join("")}</div>
      <div id="fTax"></div>
      <div class="addrow"><input id="fNote" maxlength="100" placeholder="備註，例如：午餐 Khao Soi" value="${esc(x ? x.note : "")}"></div>
      <div class="addrow" style="align-items:center"><span class="muted">日期</span><select id="fDate" class="fsel"><option value="" ${date ? "" : "selected"}>出發前／沒有日期</option>${days.map(d => `<option value="${d}" ${d === date ? "selected" : ""}>${md(d)}（${wk(d)}）</option>`).join("")}</select></div>
      ${personal ? "" : `<div class="addrow" style="align-items:center"><span class="muted">誰付的</span><select id="fPayer" class="fsel">${T.people.map(pp => `<option value="${pp.id}" ${(x ? x.payer : p.id) === pp.id ? "selected" : ""}>${esc(pp.name)}</option>`).join("")}</select></div>
      <p class="muted" style="margin:12px 0 4px">誰要分（平均）</p>
      <div class="chips wrap" id="fSplit"><button data-fsall>全部人</button>${T.people.map(pp => `<button data-fs="${pp.id}" class="${split.includes(pp.id) ? "sel" : ""}">${esc(pp.name)}</button>`).join("")}</div>`}
      <p id="fErr" style="color:var(--wine);margin:6px 0 0"></p>
      <div style="display:flex;gap:8px;margin-top:12px"><button class="btn" id="fSave" style="flex:1">儲存</button>${x ? `<button class="btn ghost" id="fDel">刪除</button>` : ""}</div>`);
    const S = $("#sheetBody");
    const curSel = () => S.querySelector("[data-cur].sel").dataset.cur;
    // 「全部人」：全選；已經全選時再按一次就全部取消
    const allSel = () => [...S.querySelectorAll("[data-fs]")].every(b => b.classList.contains("sel"));
    const markAll = () => { const a = S.querySelector("[data-fsall]"); if (a) a.classList.toggle("sel", allSel()); };
    const upd = () => {
      const v = parseFloat($("#fAmt").value), c = S.querySelector("[data-fc].sel").dataset.fc, cu = curSel();
      $("#fAmtL").textContent = cu === "TWD" ? "金額（台幣）" : "金額（泰銖）";
      $("#fTwd").textContent = v > 0 ? alt(v, cu) : "";
      $("#fTax").innerHTML = c === "購物" && cu === "THB" && v >= 2000 ? `<div class="card warn" style="margin:8px 0 0">同一家店同一天買滿 ${B(2000)}，可以退稅：跟店家拿 P.P.10 退稅單，結帳時要出示護照。</div>` : "";
    };
    S.onclick = e => {
      const c = e.target.closest("[data-fc]");
      if (c) { S.querySelectorAll("[data-fc]").forEach(b => b.classList.toggle("sel", b === c)); upd(); }
      const k = e.target.closest("[data-cur]");
      if (k) { S.querySelectorAll("[data-cur]").forEach(b => b.classList.toggle("sel", b === k)); upd(); }
      const s = e.target.closest("[data-fs]"); if (s) s.classList.toggle("sel");
      if (e.target.closest("[data-fsall]")) { const all = allSel(); S.querySelectorAll("[data-fs]").forEach(b => b.classList.toggle("sel", !all)); }
      markAll();
    };
    $("#fAmt").oninput = upd;
    if (!personal && !x) $("#fDate").onchange = e => { const h2 = splitOf(e.target.value); S.querySelectorAll("[data-fs]").forEach(b => b.classList.toggle("sel", h2.includes(b.dataset.fs))); markAll(); };
    upd(); markAll();
    $("#fSave").onclick = () => {
      const v = parseFloat($("#fAmt").value);
      if (!(v > 0)) return $("#fErr").textContent = "請輸入金額";
      const e = { amt: Math.round(v * 100) / 100, cat: S.querySelector("[data-fc].sel").dataset.fc, note: $("#fNote").value.trim().slice(0, 100), date: $("#fDate").value, cur: curSel() };
      if (personal) { store.set("personal", [...store.get("personal", []).filter(y => y.id !== id), { ...e, id: id || uid(), t: x && x.t || Date.now() }]); }
      else {
        e.payer = $("#fPayer").value;
        e.split = [...S.querySelectorAll("[data-fs].sel")].map(b => b.dataset.fs);
        if (!e.split.length) return $("#fErr").textContent = "至少要選一個人分";
        pushOp({ type: "saveExp", id: id || uid(), exp: e });
      }
      closeSheet(); renderAcct();
    };
    if (x) $("#fDel").onclick = () => {
      if (!confirm("確定刪除這一筆？")) return;
      if (personal) store.set("personal", store.get("personal", []).filter(y => y.id !== id));
      else pushOp({ type: "delExp", id });
      closeSheet(); renderAcct();
    };
  }

  // ---------- 更多 ----------
  // 清單項目裡（）括起來的說明變成灰咖啡色小字
  const paren = h => h.replace(/（[^（）<>]*）/g, m => `<small class="paren">${m}</small>`);
  function checklist(id, title, groups, extraKey) {
    const done = store.get(id, {});
    const extra = store.get(extraKey, []);
    const all = groups.flatMap(g => g.items.map(t => g.when || g.g ? (g.when || g.g) + "|" + t : t));
    const keys = [...all, ...extra.map(t => "自己加的|" + t)];
    const cnt = keys.filter(k => done[k]).length;
    let html = `<h2 id="${id === "prepDone" ? "prep" : "lug"}">${title}</h2><div class="card"><div class="muted">完成 ${cnt}/${keys.length}</div><div class="bar"><i style="width:${keys.length ? cnt / keys.length * 100 : 0}%"></i></div>`;
    const grp = [...groups.map(g => ({ name: g.when || g.g, items: g.items, tdac: g.tdac, note: g.note })), ...(extra.length ? [{ name: "自己加的", items: extra }] : [])];
    html += grp.map(g => (g.name ? `<h4 style="margin:14px 0 2px">${esc(g.name)}${g.tdac && person() ? `<span class="tag me">${md(addDays(person().arr.date, -3))} 起可以填</span>` : ""}</h4>${g.note ? `<div class="muted" style="font-size:.82rem;margin-bottom:2px">（${esc(g.note)}）</div>` : ""}` : "") +
      g.items.map(t => { const k = g.name ? g.name + "|" + t : t; return `<label class="check ${done[k] ? "done" : ""}"><input type="checkbox" data-ck="${id}" data-k="${esc(k)}" ${done[k] ? "checked" : ""}><span>${linkify(paren(esc(t)))}</span></label>`; }).join("")).join("");
    html += `<div class="addrow"><input id="add-${id}" placeholder="自己加一項"><button class="btn" data-add="${id}" data-extra="${extraKey}">加入</button></div></div>`;
    return html;
  }
  // 「更多」的小卡：首頁「更多資訊」和更多頁上方共用，點了直接跳到那一段
  const moreCards = () => `<div class="quick" style="margin-bottom:8px">` + [
    ["hotels", "bed", "飯店住宿", "地址、入住憑證"], ["prep", "check", "行前準備", "TDAC、換錢、網路"], ["lug", "more", "行李清單", "出發前打包"], ["gift", "gift", "伴手禮", "想買的記下來"],
    ["tax", "receipt", "退稅流程", "機場怎麼辦"], ["phr", "bubble", "泰文常用語", "點開放大給店家看"], ["emg", "sos", "緊急資訊", "1155 觀光警察"]
  ].map(([a, i, b, t]) => `<button data-go="more" data-anchor="${a}">${HAND[i]}<b>${b}</b><span>${t}</span></button>`).join("") + `</div>`;
  function renderMore() {
    const p = person(), n = nowCnx();
    let html = moreCards();
    html += hotelsHtml(p);
    html += checklist("prepDone", "行前準備", T.prep, "prepExtra");
    html += checklist("lugDone", `行李清單<small style="font-size:.6em;font-weight:400">（<a href="https://tw.trip.com/guide/info/%E6%B3%B0%E5%9C%8B%E7%A6%81%E5%B8%B6%E7%89%A9%E5%93%81.html" target="_blank" rel="noopener">打包前請詳讀</a>）</small>`, T.luggage, "lugExtra");
    html += giftHtml();
    html += `<h2 id="tax">退稅流程</h2><div class="card">${taxHtml()}</div>`;
    html += `<h2 id="phr">泰文常用語</h2><div class="card"><p class="muted" style="margin-top:0">點一下放大，直接給店家看。</p>` + T.phrases.map((ph, i) => `<div class="phrase" data-ph="${i}"><div><b>${esc(ph[0])}</b><div class="th">${esc(ph[1])}</div></div><div class="ro">${esc(ph[2])}</div><button class="say" data-say="${esc(thaiSay(ph[1])[0][1])}" aria-label="播放">${SPK}</button></div>`).join("") + `</div>`;
    html += `<h2 id="emg">緊急資訊</h2><div class="card">` + T.emergency.map(e => `<div class="place"><div class="info"><b>${esc(e[0])}</b><span style="font-family:var(--mono)">${esc(e[1])}</span>${e[3] ? `<br><span class="muted">${esc(e[3])}</span>` : ""}</div><a class="go" ${/^https:/.test(e[2]) ? `href="${esc(e[2])}" target="_blank" rel="noopener"` : `href="tel:${esc(e[2])}"`}>${/^https:/.test(e[2]) ? "看文章" : "撥打"}</a></div>`).join("") + `</div>`;
    html += `<div class="card"><b>🛂 護照遺失</b><ol style="margin:8px 0 0;padding-left:1.3em">${T.passportLost.map(x => `<li style="margin:4px 0">${esc(x)}</li>`).join("")}</ol></div>`;
    $("#v-more").innerHTML = html;
    giftThumbs();
  }
  // 旅行筆記：每個行程的心得，只存在自己手機；照日期、時間排
  function notesList() {
    const n = store.get("notes", {});
    return Object.keys(n).map(k => { const [d, t, ...rest] = k.split("|"); return { d, t, name: rest.join("|"), text: n[k] }; })
      .sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : hm(a.t) < hm(b.t) ? -1 : 1);
  }
  function notesHtml() {
    const list = notesList(), p = person();
    let h = `<h3 style="margin:0 0 4px">📝 我的旅行筆記</h3>`;
    if (!list.length) return h + `<p class="muted">還沒有筆記</p>`;
    let last = "";
    list.forEach(x => {
      if (x.d !== last) { h += `<h4 style="margin:12px 0 2px">${md(x.d)}（${wk(x.d)}）${p ? "Day " + dayNo(p, x.d) : ""}</h4>`; last = x.d; }
      h += `<div class="jn"><b>${esc(x.name)}</b><p>${esc(x.text).replace(/\n/g, "<br>")}</p></div>`;
    });
    return h + `<button class="btn ghost" id="notesCopy" style="width:100%;margin-top:10px">複製全部文字</button>`;
  }
  // 伴手禮清單：只存在自己手機（localStorage），圖片縮小後放 IndexedDB
  let giftPic = null;
  function giftHtml() {
    const list = store.get("gifts", []), cnt = list.filter(x => x.done).length;
    const row = x => { const g = x.shop && guideAll().find(z => z[1] === x.shop);
      return `<div class="place gift ${x.done ? "done" : ""}"><input type="checkbox" data-gdone="${esc(x.id)}" ${x.done ? "checked" : ""} aria-label="買了">
        ${x.img ? `<img data-gimg="${esc(x.id)}" alt="">` : ""}<div class="info"><b>${esc(x.name)}</b>${x.shop ? `<span class="muted">${esc(x.shop)}</span>` : ""}${x.note ? `<span class="gnote">${esc(x.note)}</span>` : ""}</div>
        ${x.shop ? `<a class="go" href="${esc((g && g[5]) || mapUrl(x.shop))}" target="_blank" rel="noopener">地圖</a>` : ""}<button class="heart" data-gdel="${esc(x.id)}" aria-label="刪除" style="color:var(--soft)">✕</button></div>`; };
    // 範例一直放在最上面
    const ex = `<div class="place gift"><img src="gift-example.jpg" data-gex alt=""><div class="info"><b>三角椰子軟糖</b><span class="tag" style="margin:0">範例</span> <span class="muted">瓦洛洛市場</span>
        <span class="gnote">廢氏清邁文章：招牌有個哈哈笑三角椰子軟糖最推薦，椰香味濃，口感煙韌不會過甜，在清邁山甘烹設有廠房，有原味、榴蓮味、草莓味等。</span></div>
        <a class="go" href="${esc(mapUrl("Warorot Market"))}" target="_blank" rel="noopener">地圖</a></div>`;
    return `<h2 id="gift">伴手禮</h2><div class="card">${ex}${list.length ? `<div class="muted">買了 ${cnt}/${list.length}</div><div class="bar"><i style="width:${cnt / list.length * 100}%"></i></div>` : ""}${list.map(row).join("")}
      <div class="addrow"><input id="gName" maxlength="60" placeholder="想買什麼"></div>
      <div class="addrow"><input id="gShop" maxlength="60" placeholder="店家">
      <label class="btn ghost ${giftPic ? "filled" : ""}">📷 ${giftPic ? "已選圖片" : "圖片"}<input type="file" accept="image/*" id="gPic" hidden></label></div>
      <div class="addrow"><input id="gNote" maxlength="200" placeholder="備註"></div>
      <button class="btn" id="gAdd" style="width:100%;margin-top:8px">加入</button></div>`;
  }
  function giftThumbs() {
    document.querySelectorAll("[data-gimg]").forEach(im => fileDb("get", "g-" + im.dataset.gimg).then(f => { if (f) im.src = URL.createObjectURL(f); else im.remove(); }, () => im.remove()));
  }
  // 照片縮到長邊 1000px，避免手機空間被塞滿
  function shrinkPic(file) {
    return new Promise(ok => {
      const im = new Image(), u = URL.createObjectURL(file);
      im.onload = () => { const k = Math.min(1, 1000 / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(u); c.toBlob(b => ok(b || file), "image/jpeg", .82); };
      im.onerror = () => { URL.revokeObjectURL(u); ok(file); };
      im.src = u;
    });
  }
  async function addGift() {
    const name = $("#gName").value.trim(); if (!name) return $("#gName").focus();
    const x = { id: uid(), name, shop: $("#gShop").value.trim(), note: $("#gNote").value.trim(), img: false };
    if (giftPic) { try { await fileDb("put", "g-" + x.id, giftPic); x.img = true; } catch { alert("圖片存不進去，先只存文字"); } }
    giftPic = null; store.set("gifts", [...store.get("gifts", []), x]);
    renderMore(); $("#gift").scrollIntoView();
  }
  // 上傳檔案的按鈕（電子機票、入住憑證共用）：沒檔案顯示上傳，有檔案變淺灰可以打開或刪掉
  function fileBtn(key, label) {
    const local = store.get("tix", {})[key], srv = shared(key) && serverTicket(key), has = local || srv;
    // 機票：手機裡有、雲端還沒有時標出來，可以再傳一次
    const ticket = (key === "arr" || key === "ret") && T.api && person();
    const note = ticket && local && !srv ? `<div style="display:flex;gap:8px;align-items:center;margin-top:6px"><span class="muted" style="flex:1;font-size:.85rem">${store.get("code", "") ? "還沒傳到雲端" + (ticketMates().length ? "，" + ticketMates().map(nameOf).map(esc).join("、") + " 看不到" : "") : "這個瀏覽器還沒有通關碼，只存在這支手機。請點 LINE 群組的連結打開，再按右邊"}</span><button class="btn ghost" data-tixpush="${key}" style="min-height:34px;padding:0 12px">傳到雲端</button></div>` : "";
    return `<div style="display:flex;gap:8px;margin-top:8px">${has ? `<button class="btn ghost filled" data-tixopen="${key}" style="flex:1">📄 已上傳${label}</button><button class="btn ghost filled" data-tixdel="${key}">✕</button>`
      : `<label class="btn ghost" style="flex:1;text-align:center">📎 上傳${label}<input type="file" accept="image/*,application/pdf" data-tix="${key}" hidden></label>`}</div>${note}`;
  }

  // 上傳或刪掉檔案後重畫：飯店卡開在下方面板時重開面板，其他重畫目前分頁
  function afterFile(key) {
    if (key[0] === "h" && $("#sheet").classList.contains("on")) openSheet(hotelCard(T.hotels[+key.slice(1)], person()));
    R[cur]();
  }
  // 入住憑證：這個人住到的那幾份（要有後端和通關碼）
  const vouchersFor = (h, p) => T.api && p ? (h.vouchers || []).filter(v => (v.who || h.who).includes(p.id)) : [];
  // 第一次從後端拿，之後存在手機，沒網路也能開
  async function openVoucher(btn) {
    const key = btn.dataset.vch, p = person(), old = btn.textContent;
    let f = await fileDb("get", "v-" + key).catch(() => null);
    if (!f && !store.get("code", "")) return alert("要先有通關碼：請點 LINE 群組裡的連結打開，再按一次");
    if (!f) {
      btn.textContent = "下載中…";
      try {
        const j = await api({ a: "voucher", k: store.get("code", ""), me: p.id, f: key });
        if (!j.ok) throw j.err;
        const bin = atob(j.data), u8 = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
        f = new Blob([u8], { type: j.mime || "application/pdf" });
        await fileDb("put", "v-" + key, f).catch(() => {});
      } catch (e) { btn.textContent = old; return alert(navigator.onLine ? "拿不到入住憑證，等一下再試" : "沒有網路，連上網路再開一次（開過一次之後就不用網路）"); }
      btn.textContent = old;
    }
    const url = URL.createObjectURL(f);
    if (/^image\//.test(f.type)) return openSheet(`<img src="${url}" style="width:100%;border-radius:12px">`);
    const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.click();
  }
  // 某一晚住哪間（照每個人住的飯店）
  const hotelOn = (p, iso) => T.hotels.find(h => (!p || h.who.includes(p.id)) && h.nights[0] <= iso && iso < h.nights[1]);
  function hotelCard(h, p) {
    const from = p && h.nights[0] < p.arr.date ? p.arr.date : h.nights[0];
    const to = p && h.nights[1] > lastDay(p) ? lastDay(p) : h.nights[1];
    const map = h.map || mapUrl(h.q);
    return `<div class="card"><b>${esc(h.name)}</b><div class="tag">${md(from)}（${wk(from)}）入住 → ${md(to)}（${wk(to)}）${to === h.nights[1] ? "退房" : "離開"}</div>
        <p style="margin:8px 0 4px;font-size:.9rem">${esc(h.addr)}</p>${h.note ? `<p class="muted" style="margin:0 0 4px">${esc(h.note)}</p>` : ""}
        ${h.inout ? `<p style="margin:0 0 4px;font-size:.9rem">🕑 ${esc(h.inout)}</p>` : ""}${h.how ? `<p style="margin:0 0 8px;font-size:.9rem">🚕 ${esc(h.how)}</p>` : ""}
        <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn" href="${map}" target="_blank" rel="noopener">📍 地圖</a>
        ${h.tel ? `<button class="btn ghost" data-driver="${T.hotels.indexOf(h)}">🚕 給司機看</button>` : ""}
        <button class="btn ghost" data-copy="${esc(h.addr)}">複製地址</button>${h.tel ? `<a class="btn ghost" href="tel:${h.tel.replace(/\s/g, "")}">☎ ${esc(h.tel)}</a>` : ""}</div>
        ${vouchersFor(h, p).length ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${vouchersFor(h, p).map(v => `<button class="btn ghost" data-vch="${v.key}" style="flex:1">📄 入住憑證${v.label ? " " + v.label : ""}</button>`).join("")}</div>` : ""}</div>`;
  }
  function hotelsHtml(p) {
    const list = T.hotels.filter(h => !p || h.who.includes(p.id));
    return `<h2 id="hotels">飯店住宿</h2>` + list.map(h => hotelCard(h, p)).join("");
  }
  // 全螢幕給司機看：泰文「請到這裡」＋飯店名稱、地址
  function driverSheet(h) {
    openSheet(`<div class="big-th" style="font-size:2rem">ไปที่นี่ค่ะ／ครับ</div><div class="muted" style="text-align:center">請到這裡</div>
      <div style="text-align:center;font-size:1.7rem;font-weight:700;margin:18px 0 8px">${esc(h.name)}</div>
      <p style="text-align:center;font-size:1.15rem;margin:0 0 14px">${esc(h.addr)}</p>
      ${h.tel ? `<p style="text-align:center;font-family:var(--mono);font-size:1.1rem">☎ ${esc(h.tel)}</p>` : ""}
      <a class="btn" style="width:100%" href="${h.map || mapUrl(h.q)}" target="_blank" rel="noopener">📍 打開地圖給司機看</a>`);
  }


  // 泰文語音：用手機內建的泰文朗讀；有「ค่ะ／ครับ」的分女生、男生兩種說法
  const SPK = `<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5 H8 L13 5 V19 L8 14.5 H4 Z M16.5 9 Q18.5 12 16.5 15 M19 6.5 Q23 12 19 17.5"/></svg>`;
  function thaiSay(th) {
    const m = th.match(/^(.*)ค่ะ／ครับ(.*)$/);
    return m ? [["女生說", m[1] + "ค่ะ" + m[2]], ["男生說", m[1] + "ครับ" + m[2]]] : [["播放", th.replace(/／/g, " ")]];
  }
  // 語音清單在 Chrome 是延遲載入的：第一次按時還沒有就等一下（每 0.1 秒看一次，最多 3 秒）
  const voicesReady = async () => {
    const S = window.speechSynthesis;
    for (let i = 0; i < 30 && !S.getVoices().some(x => /^th/i.test(x.lang)); i++) await new Promise(r => setTimeout(r, 100));
    return S.getVoices();
  };
  let lastSay = null; // 留著引用，避免 Chrome 播到一半被回收
  const NO_TH = "這台裝置沒有泰文語音。iPhone：設定 → 輔助使用 → 朗讀內容 → 聲音 → 泰文，下載一個聲音。Android：設定 → 文字轉語音，安裝泰文。Mac：系統設定 → 輔助使用 → 朗讀內容 → 系統聲音 → 管理聲音，勾選泰文。";
  function sayNow(S, text, v) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "th-TH"; u.rate = 0.8; if (v) u.voice = v; lastSay = u;
    if (S.speaking || S.pending) { S.cancel(); setTimeout(() => S.speak(u), 60); } // 和 cancel 隔開，Chrome 才不會吞掉
    else S.speak(u);
  }
  async function speakThai(text) {
    const S = window.speechSynthesis;
    if (!S) return alert("這個瀏覽器不能播放語音");
    // 已經有泰文語音就馬上播（iPhone 要在按下去的當下播）；清單還沒載入（電腦版 Chrome 第一次）才等
    let v = S.getVoices().find(x => /^th/i.test(x.lang));
    if (v) return sayNow(S, text, v);
    const all = await voicesReady(); v = all.find(x => /^th/i.test(x.lang));
    if (!v && all.length) return alert(NO_TH);
    sayNow(S, text, v);
  }

  // ---------- 下方滑出 ----------
  function openSheet(html) { $("#sheetBody").onclick = null; $("#sheetBody").innerHTML = html; $("#sheet").classList.add("on"); $("#sheetBg").classList.add("on"); }
  let noteDirty = false;
  function closeSheet() { $("#sheet").classList.remove("on"); $("#sheetBg").classList.remove("on"); if (noteDirty) { noteDirty = false; const y = window.scrollY; R[cur](); window.scrollTo(0, y); } }
  $("#sheetBg").onclick = closeSheet;

  // ---------- 切換分頁 ----------
  const R = { home: renderHome, days: renderDays, guide: renderGuide, money: renderMoney, more: renderMore };
  let cur = "home";
  function go(v, anchor) {
    cur = v;
    document.querySelectorAll(".view").forEach(s => s.classList.toggle("on", s.id === "v-" + v));
    document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.v === v));
    R[v]();
    // 用 replaceState 改網址，避免 Safari 改 hash 時把畫面捲回去
    history.replaceState(null, "", location.pathname + location.search + "#" + v);
    window.scrollTo(0, 0);
    if (anchor) requestAnimationFrame(() => { const el = document.getElementById(anchor); if (el) el.scrollIntoView({ block: "start" }); });
  }
  $("#tabs").onclick = e => { const b = e.target.closest("button"); if (b) go(b.dataset.v); };

  document.addEventListener("click", e => {
    const t = e.target;
    const q = t.closest("[data-go]"); if (q) return go(q.dataset.go, q.dataset.anchor);
    const d = t.closest("[data-day]"); if (d) { selDay = d.dataset.day; return renderDays(); }
    const it = t.closest("[data-item]"); if (it) return openItem($("#v-days")._items[+it.dataset.item]);
    const g = t.closest("[data-g]");
    if (g) { const k = g.dataset.g; gState[k] = k === "fav" ? !gState.fav : g.dataset.val; return renderGuide(); }
    const f = t.closest("[data-fav]");
    if (f) {
      const favs = store.get("fav", []), k = f.dataset.fav, on = !favs.includes(k);
      store.set("fav", on ? [...favs, k] : favs.filter(x => x !== k)); renderGuide();
      // 按愛心時順便問要不要排進哪一天；取消愛心不問
      const g = on && guideAll().find(x => x[1] === k);
      if (g) askDay({ name: g[1], note: g[3] || "", url: okUrl(g[5]) || "", q: g[5] ? "" : g[1] });
      return;
    }
    const sy = t.closest("[data-say]"); if (sy) return speakThai(sy.dataset.say);
    const ph = t.closest("[data-ph]");
    if (ph) { const x = T.phrases[+ph.dataset.ph]; return openSheet(`<div class="muted" style="text-align:center">${esc(x[0])}</div><div class="big-th">${esc(x[1])}</div><div class="ro" style="text-align:center;font-family:var(--mono)">${esc(x[2])}</div>${x[3] ? `<p class="muted" style="text-align:center">${esc(x[3])}</p>` : ""}
      <div style="display:flex;gap:8px;justify-content:center;margin-top:12px">${thaiSay(x[1]).map(([l, t]) => `<button class="btn ghost" data-say="${esc(t)}">${SPK} ${l}</button>`).join("")}</div>`); }
    const tp = t.closest("[data-tixpush]");
    if (tp) {
      const k = tp.dataset.tixpush;
      if (!store.get("code", "")) return alert("這個瀏覽器還沒有通關碼：請點 LINE 群組裡的記帳連結打開，再按一次");
      tp.textContent = "上傳中…";
      fileDb("get", k).then(f => f ? uploadTicket(k, new File([f], store.get("tix", {})[k] || "ticket", { type: f.type })) : alert("這支手機找不到檔案，請重新上傳"), () => alert("這支手機找不到檔案，請重新上傳"));
      store.set("tixOwner", (person() || {}).id || "");
      return;
    }
    const cpn = t.closest("[data-copypnr]");
    if (cpn) { const v = (store.get("pnr", {})[cpn.dataset.copypnr] || "").trim(); if (v) navigator.clipboard?.writeText(v).then(() => { cpn.textContent = "已複製 ✓"; }, () => {}); return; }
    const vc = t.closest("[data-vch]"); if (vc) return openVoucher(vc);
    const to = t.closest("[data-tixopen]"); if (to) return openTicket(to.dataset.tixopen);
    const td = t.closest("[data-tixdel]");
    if (td) { if (confirm(shared(td.dataset.tixdel) && ticketMates().length ? "刪掉這個檔案？一起買票的人也會看不到" : "刪掉這個檔案？")) { const k = td.dataset.tixdel; fileDb("delete", k); const x = store.get("tix", {}); delete x[k]; store.set("tix", x); if (shared(k)) pushOp({ type: "ticketDelFile", leg: k }); afterFile(k); } return; }
    if (t.id === "menuBtn") return openSheet(`<div class="toc">` + [
      ["home", "", "home", "首頁"], ["days", "", "days", "每日行程"], ["more", "hotels", "bed", "飯店住宿"], ["guide", "", "guide", "自由活動指南"],
      ["money", "acct", "money", "記帳"], ["more", "prep", "check", "行前準備"], ["more", "lug", "more", "行李清單"], ["more", "gift", "gift", "伴手禮"], ["more", "tax", "receipt", "退稅流程"], ["more", "phr", "bubble", "泰文常用語"], ["more", "emg", "sos", "緊急資訊"]
    ].map(([v, a, i, l]) => `<button data-toc="${v}" data-anchor="${a}">${HAND[i]}${l}</button>`).join("") + `</div>`);
    const tc = t.closest("[data-toc]"); if (tc) { closeSheet(); return go(tc.dataset.toc, tc.dataset.anchor || null); }
    const hd = t.closest("[data-hide]"), uh = t.closest("[data-unhide]");
    if (hd || uh) { const h = store.get("hidden", {}); if (hd) h[hd.dataset.hide] = 1; else delete h[uh.dataset.unhide]; store.set("hidden", h); closeSheet(); const y = window.scrollY; renderDays(); window.scrollTo(0, y); return; }
    if (t.closest("[data-preoff]")) { store.set("preview", ""); selDay = null; gState.day = null; return go("home"); }
    const dn = t.closest("[data-done]");
    if (dn) { const d = store.get("done", {}), k = dn.dataset.done; if (d[k]) delete d[k]; else d[k] = 1; store.set("done", d); const y = window.scrollY; renderDays(); window.scrollTo(0, y); return; }
    if (t.closest("[data-myadd]")) return myItemForm(null);
    const me1 = t.closest("[data-myedit]"); if (me1) return myItemForm(me1.dataset.myedit);
    const md1 = t.closest("[data-mydel]");
    if (md1) { if (confirm("確定刪除這個行程？")) { store.set("myItems", store.get("myItems", []).filter(z => z.id !== md1.dataset.mydel)); closeSheet(); renderDays(); } return; }
    const ho = t.closest("[data-hotel]"); if (ho) return openSheet(hotelCard(T.hotels[+ho.dataset.hotel], person()));
    const dv = t.closest("[data-driver]"); if (dv) return driverSheet(T.hotels[+dv.dataset.driver]);
    const cp = t.closest("[data-copy]");
    if (cp) { navigator.clipboard?.writeText(cp.dataset.copy).then(() => { cp.textContent = "已複製 ✓"; }, () => {}); return; }
    if (t.id === "gAdd") return addGift();
    if (t.closest("[data-notes]")) return openSheet(notesHtml());
    if (t.id === "notesCopy") { let last = "", out = ""; notesList().forEach(x => { if (x.d !== last) { out += (out ? "\n" : "") + `${md(x.d)}（${wk(x.d)}）\n`; last = x.d; } out += `・${x.name}\n${x.text}\n`; }); navigator.clipboard?.writeText(out.trim()).then(() => { t.textContent = "已複製 ✓"; }, () => {}); return; }
    const gi = t.closest("[data-gimg], [data-gex]"); if (gi) return openSheet(`<img src="${gi.src}" style="width:100%;border-radius:12px">`);
    const gd = t.closest("[data-gdel]");
    if (gd) { if (confirm("刪掉這一項？")) { const k = gd.dataset.gdel; fileDb("delete", "g-" + k).catch(() => {}); store.set("gifts", store.get("gifts", []).filter(x => x.id !== k)); const y = window.scrollY; renderMore(); window.scrollTo(0, y); } return; }
    const a = t.closest("[data-add]");
    if (a) { const inp = $("#add-" + a.dataset.add); const v = inp.value.trim(); if (v) { store.set(a.dataset.extra, [...store.get(a.dataset.extra, []), v]); renderMore(); $("#" + (a.dataset.add === "prepDone" ? "prep" : "lug")).scrollIntoView(); } }
    if (t.id === "meChip" && !person()) showPicker();
    const sb = t.closest("[data-sub]"); if (sb) { aState.sub = sb.dataset.sub; return renderAcct(); }
    const ex = t.closest("[data-exp]"); if (ex) return expForm(ex.dataset.exp.startsWith("new") ? null : ex.dataset.exp, ex.dataset.exp === "newp");
    const pe = t.closest("[data-pexp]"); if (pe) return expForm(pe.dataset.pexp, true);
    const dp = t.closest("[data-delp]");
    if (dp && confirm("確定刪除這個點？")) { if (dp.dataset.local) store.set("myPlaces", store.get("myPlaces", []).filter(x => x.id !== dp.dataset.delp)); else pushOp({ type: "delPlace", id: dp.dataset.delp }); return renderGuide(); }
  });
  document.addEventListener("input", e => {
    const nt = e.target.closest && e.target.closest("[data-note]");
    if (nt) { const n = store.get("notes", {}), v = nt.value.trim(); if (v) n[nt.dataset.note] = nt.value; else delete n[nt.dataset.note]; store.set("notes", n); noteDirty = true; }
    const pn = e.target.closest && e.target.closest("[data-pnr]");
    if (pn) { store.set("tixOwner", (person() || {}).id || ""); store.set("pnr", { ...store.get("pnr", {}), [pn.dataset.pnr]: pn.value.trim().toUpperCase() }); pn.classList.toggle("filled", !!pn.value.trim()); }
  });
  document.addEventListener("change", e => {
    const pc = e.target.closest && e.target.closest("[data-pnr]");
    if (pc && shared(pc.dataset.pnr)) pushOp({ type: "ticketPnr", leg: pc.dataset.pnr, pnr: pc.value.trim().toUpperCase() });
    const tf = e.target.closest && e.target.closest("[data-tix]");
    if (tf && tf.files[0]) {
      const f = tf.files[0], k = tf.dataset.tix;
      store.set("tixOwner", (person() || {}).id || "");
      if (shared(k)) uploadTicket(k, f); // 傳到雲端給同組的人，和存手機同時進行
      fileDb("put", k, f).then(() => { store.set("tix", { ...store.get("tix", {}), [k]: f.name }); afterFile(k); }, () => alert("存不進去，檔案可能太大"));
    }
    const c = e.target.closest("[data-ck]");
    if (c) { const done = store.get(c.dataset.ck, {}); done[c.dataset.k] = c.checked; store.set(c.dataset.ck, done); const y = window.scrollY; renderMore(); window.scrollTo(0, y); }
    const gk = e.target.closest("[data-gdone]");
    if (gk) { store.set("gifts", store.get("gifts", []).map(x => x.id === gk.dataset.gdone ? { ...x, done: gk.checked } : x)); const y = window.scrollY; renderMore(); window.scrollTo(0, y); }
    if (e.target.id === "gPic" && e.target.files[0]) { const nm = $("#gName").value, sh = $("#gShop").value, nt = $("#gNote").value; shrinkPic(e.target.files[0]).then(b => { giftPic = b; const y = window.scrollY; renderMore(); $("#gName").value = nm; $("#gShop").value = sh; $("#gNote").value = nt; window.scrollTo(0, y); }); }
    if (e.target.id === "preview") { store.set("preview", e.target.value); selDay = null; gState.day = null; renderMore(); }
  });

  // ---------- 選人 ----------
  function showPicker() {
    $("#pickerArt").innerHTML = CNX_SCENE;
    $("#people").innerHTML = T.people.map(p => `<button data-pick="${p.id}">${esc(p.name)}</button>`).join("");
    $("#picker").classList.add("on");
  }
  $("#people").onclick = e => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    // 選了就鎖定，不能從畫面換人；選錯只能用 ?me= 專屬連結改回來
    const p = T.people.find(x => x.id === b.dataset.pick);
    if (!confirm(`確定你是「${p.name}」嗎？\n選了之後就不能換成別人。`)) return;
    store.set("me", b.dataset.pick); $("#picker").classList.remove("on");
    selDay = null; updateChip(); go(cur);
  };
  function updateChip() {
    const p = person();
    $("#meChip").textContent = p ? `我是 ${p.name}` : "選擇我是誰";
    // 頂部日期：依每個人在清邁的日子（和日期按鈕一致；凌晨起飛的人算到前一天）
    const a = p ? p.arr.date : T.start, b = p ? lastDay(p) : T.end;
    $(".brand small").textContent = `CHIANG MAI · ${a.replace(/-/g, ".")}–${b.slice(5).replace("-", ".")}`;
  }

  // 網址可以帶 ?me=kana 或 ?preview=2027-01-16（測試用，也可以傳個人連結；選錯人時用 ?me= 改回來）
  const qs = new URLSearchParams(location.search);
  if (qs.get("me") && T.people.some(p => p.id === qs.get("me"))) store.set("me", qs.get("me"));
  if (qs.has("preview")) store.set("preview", qs.get("preview"));
  // 記帳通關碼：LINE 群組連結 #k=碼，記住之後把它從網址拿掉
  const hk = location.hash.match(/^#k=([^&]+)/);
  if (hk) { store.set("code", decodeURIComponent(hk[1])); history.replaceState(null, "", location.pathname + location.search); }
  // Android 從 Google 地圖「分享」進來（manifest 的 share_target）
  const sharedUrl = ((qs.get("url") || "") + " " + (qs.get("text") || "")).match(/https:\/\/\S+/);
  if (sharedUrl) { gState.url = sharedUrl[0]; history.replaceState(null, "", location.pathname); }
  document.querySelectorAll("#tabs button").forEach(b => { const i = b.querySelector(".i"); if (i && HAND[b.dataset.v]) i.innerHTML = HAND[b.dataset.v]; });
  updateChip();
  go(sharedUrl ? "guide" : "home", sharedUrl ? "addPlace" : null); // 打開一律先到首頁
  if (sharedUrl && person()) readPlace();
  if (!person()) showPicker();
  window.TRIP_DEBUG = { itemsFor, presence }; // 檢查用
  liveRate(); srRate(); // 有網路時先存一份匯率，沒網路也能用
  // 記帳：打開網頁、回到網頁、恢復網路時同步；開著記帳或指南時每 30 秒更新一次
  sync();
  window.addEventListener("online", sync);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) sync(); });
  setInterval(() => { if (!document.hidden && (cur === "money" || cur === "guide")) sync(); }, 30000);
  // 回到頂端：往下滑超過一個畫面才出現
  const toTop = $("#toTop");
  window.addEventListener("scroll", () => toTop.classList.toggle("on", window.scrollY > window.innerHeight * 0.8), { passive: true });
  toTop.onclick = () => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js");
})();
