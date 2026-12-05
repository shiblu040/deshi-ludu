// Signature watermark in the centre home box: "SHIBLU" as Bangla-English hybrid calligraphy —
// Bengali i-kar (ি) curving over S, then B, L, with a Bengali u-kar (ু) hooked under the L's foot.
// Drawn in a 540 x 400 box, then scaled into the board's 3 x 3 centre (board units 6..9).
document.addEventListener('DOMContentLoaded', () => {
  const board = document.getElementById('board'), pcs = document.getElementById('pcs');
  if (!board || !pcs) return;
  const serif = `font-family="'Noto Serif','Times New Roman',Georgia,serif" font-size="215" fill="currentColor"`;
  const mark = `
  <g class="wm" aria-label="SHIBLU" transform="translate(6.29 6.6) scale(0.0045)" pointer-events="none"
     style="color:#fffaf0" opacity="0.7">
    <g stroke="#2c2d4f" stroke-opacity=".35" stroke-width="6" paint-order="stroke">
      <text x="68" y="282" ${serif}>S</text>
      <text x="222" y="282" ${serif}>B</text>
      <text x="376" y="282" ${serif}>L</text>
    </g>
    <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <!-- i-kar (ি): rises on the left of S, arches over it, curls down at the top -->
      <path d="M22 312 C 14 200 16 96 40 58 C 60 26 102 20 126 32 C 146 42 152 64 140 76 C 132 85 120 79 126 69" stroke-width="15"/>
      <!-- underline beneath S and B -->
      <path d="M70 340 L 322 331" stroke-width="8"/>
      <!-- u-kar (ু): hooked under the foot of L -->
      <path d="M412 300 C 408 318 392 326 396 340 C 400 354 424 352 425 337 C 426 324 409 322 404 334 C 400 348 444 352 490 366" stroke-width="16"/>
    </g>
    <circle cx="128" cy="71" r="13" fill="currentColor"/>
  </g>`;
  pcs.insertAdjacentHTML('beforebegin', mark);
});
