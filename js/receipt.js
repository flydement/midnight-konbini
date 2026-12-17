// ============================================================================
// Thermal Receipt Renderer & High-DPI PNG Exporter (v16: Text Copy & High-DPI PNG)
// ============================================================================

import { RECEIPT_QUOTES } from './data.js?v=34';

export function formatReceiptDate(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function createReceiptRecord({
  receiptNo,
  type, // 'sale' | 'focus' | 'report'
  shopTitle,
  periodLabel,
  weatherLabel,
  customerName,
  itemName,
  lineItems,
  comboName,
  craftDishName,
  magicBagLabel,
  heated,
  iced,
  giftBag,
  bonusText,
  priceText,
  matchLabel,
  goldStamp,
  note
}) {
  const quote = RECEIPT_QUOTES[Math.floor(Math.random() * RECEIPT_QUOTES.length)];
  const code = `MK-${String(receiptNo).padStart(5, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
  return {
    id: code,
    receiptNo,
    type,
    shopTitle: shopTitle || '街角微光便利店',
    timestamp: formatReceiptDate(new Date()),
    periodLabel,
    weatherLabel,
    customerName,
    itemName,
    lineItems: lineItems || null,
    comboName: comboName || '',
    craftDishName: craftDishName || '',
    magicBagLabel: magicBagLabel || '',
    heated: Boolean(heated),
    iced: Boolean(iced),
    giftBag: Boolean(giftBag),
    bonusText: bonusText || '',
    priceText,
    matchLabel,
    goldStamp: Boolean(goldStamp),
    note: note || '',
    quote
  };
}

export function formatReceiptText(receipt) {
  const isFocus = receipt.type === 'focus';
  const isReport = receipt.type === 'report';
  const lines = [
    `━━━━━━━━━━━━━━━`,
    `24H ${receipt.shopTitle || '街角微光便利店'}`,
    isReport ? 'DAILY REPORT · 营业日报' : `MIDNIGHT KONBINI · NO.${receipt.receiptNo}`,
    `${receipt.timestamp} · ${receipt.periodLabel}/${receipt.weatherLabel}`,
    `───────────────`,
    `${isReport ? '值班店长' : isFocus ? '值班记录' : '来访顾客'}：${receipt.customerName}`
  ];
  if (Array.isArray(receipt.lineItems) && receipt.lineItems.length > 0) {
    receipt.lineItems.forEach((li) => lines.push(`· ${li.name}  ${li.priceText}`));
  } else {
    lines.push(`· ${isFocus ? '专注内容' : '选购小物'}：${receipt.itemName}`);
  }
  if (receipt.heated) lines.push('· 贴心服务：♨ 微波加热');
  if (receipt.iced) lines.push('· 贴心服务：🧊 现调加冰');
  if (receipt.magicBagLabel) lines.push(`· 魔法打包：🛍️ ${receipt.magicBagLabel}`);
  if (receipt.giftBag) lines.push('· 精致包装：🎁 暖光手提礼袋');
  if (receipt.craftDishName) lines.push(`· 店长手作：🧪 ${receipt.craftDishName}`);
  if (receipt.comboName) lines.push(`· 黄金套餐：✨ ${receipt.comboName}`);
  if (receipt.bonusText) lines.push(`· 暖心小费：${receipt.bonusText}`);
  if (receipt.matchLabel) lines.push(`· 评价：${receipt.matchLabel}`);
  lines.push(`───────────────`);
  lines.push(`${isReport ? '今日营业额' : isFocus ? '专注计次' : '实收 TOTAL'}：${receipt.priceText}`);
  lines.push(`「${receipt.quote}」`);
  lines.push(`━━━━━━━━━━━━━━━`);
  return lines.join('\n');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderReceiptHTML(receipt) {
  const isFocus = receipt.type === 'focus';
  const isReport = receipt.type === 'report';
  const hasLines = Array.isArray(receipt.lineItems) && receipt.lineItems.length > 0;

  const itemsBlock = hasLines
    ? receipt.lineItems
        .map(
          (li) => `
          <div class="receipt-row">
            <span>${escapeHtml(li.name)}</span>
            <span>${escapeHtml(li.priceText)}</span>
          </div>`
        )
        .join('')
    : `
      <div class="receipt-row">
        <span>${isFocus ? '专注内容' : '选购小物'}</span>
        <span>${escapeHtml(receipt.itemName)}</span>
      </div>`;

  const topRowLabel = isReport ? '值班店长' : isFocus ? '值班记录' : '来访顾客';
  const totalLabel = isReport ? '今日营业额' : isFocus ? '专注计次' : '实收 TOTAL';
  const headerTitle = `24H ${receipt.shopTitle || '街角微光便利店'}`;

  return `
    <div class="receipt-header">
      <div class="receipt-shop-name">${escapeHtml(headerTitle)}</div>
      <div class="receipt-meta">${isReport ? 'DAILY REPORT · 营业日报' : `MIDNIGHT KONBINI · NO.${escapeHtml(receipt.receiptNo)}`}</div>
      <div class="receipt-meta">${escapeHtml(receipt.timestamp)} · ${escapeHtml(receipt.periodLabel)} / ${escapeHtml(receipt.weatherLabel)}</div>
    </div>

    <div class="receipt-row">
      <span>${topRowLabel}</span>
      <span>${escapeHtml(receipt.customerName)}</span>
    </div>

    <hr class="receipt-divider" />

    ${itemsBlock}

    ${receipt.heated ? `
    <div class="receipt-row" style="color:#a44425;">
      <span>贴心微波加热服务</span>
      <span>♨ 已加热</span>
    </div>` : ''}

    ${receipt.iced ? `
    <div class="receipt-row" style="color:#2f6d78;">
      <span>现调加冰摇匀服务</span>
      <span>🧊 已加冰</span>
    </div>` : ''}

    ${receipt.magicBagLabel ? `
    <div class="receipt-row" style="color:#7d4f1d;font-weight:600;">
      <span>惜食魔法袋打包</span>
      <span>🛍️ ${escapeHtml(receipt.magicBagLabel)}</span>
    </div>` : ''}

    ${receipt.giftBag ? `
    <div class="receipt-row" style="color:#5e7045;">
      <span>精致包装</span>
      <span>🎁 暖光手提礼袋</span>
    </div>` : ''}

    ${receipt.craftDishName ? `
    <div class="receipt-row" style="color:#2f6b47;font-weight:600;">
      <span>店长手作特调</span>
      <span>🧪 ${escapeHtml(receipt.craftDishName)}</span>
    </div>` : ''}

    ${receipt.comboName ? `
    <div class="receipt-row" style="color:#8b5719;font-weight:600;">
      <span>黄金套餐</span>
      <span>${escapeHtml(receipt.comboName)}</span>
    </div>` : ''}

    ${receipt.bonusText ? `
    <div class="receipt-row" style="color:#7c4a1e;">
      <span>暖心小费</span>
      <span>${escapeHtml(receipt.bonusText)}</span>
    </div>` : ''}

    ${receipt.matchLabel ? `
    <div class="receipt-row">
      <span>${isReport ? '店铺等级' : isFocus ? '值班状态' : '契合评价'}</span>
      <span>${escapeHtml(receipt.matchLabel)}</span>
    </div>` : ''}

    <hr class="receipt-divider" />

    <div class="receipt-row" style="font-weight:600;font-size:0.84rem;">
      <span>${totalLabel}</span>
      <span>${escapeHtml(receipt.priceText)}</span>
    </div>

    <hr class="receipt-divider" />

    <div class="receipt-quote">${escapeHtml(receipt.quote)}</div>

    ${receipt.goldStamp ? '<div class="receipt-stamp">★ 街角名店认证 ★</div>' : ''}

    <div class="receipt-barcode">
      <div class="barcode-bars" aria-hidden="true"></div>
      <div class="barcode-code">${escapeHtml(receipt.id)}</div>
    </div>
  `;
}

function wrapText(ctx, text, maxWidth) {
  const chars = Array.from(text);
  const lines = [];
  let line = '';
  for (const ch of chars) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function downloadReceiptPNG(receipt) {
  const scale = 2;
  const width = 360;
  const paddingX = 28;
  const contentW = width - paddingX * 2;

  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');
  mctx.font = '15px "Noto Serif SC", Georgia, serif';
  const quoteLines = wrapText(mctx, receipt.quote, contentW - 12);

  const isFocus = receipt.type === 'focus';
  const isReport = receipt.type === 'report';
  const rows = [
    [isReport ? '值班店长' : isFocus ? '值班记录' : '来访顾客', receipt.customerName]
  ];

  if (Array.isArray(receipt.lineItems) && receipt.lineItems.length > 0) {
    receipt.lineItems.forEach((li) => rows.push([li.name, li.priceText]));
  } else {
    rows.push([isFocus ? '专注内容' : '选购小物', receipt.itemName]);
  }
  if (receipt.heated) {
    rows.push(['贴心微波加热服务', '♨ 已加热']);
  }
  if (receipt.iced) {
    rows.push(['现调加冰摇匀服务', '🧊 已加冰']);
  }
  if (receipt.magicBagLabel) {
    rows.push(['惜食魔法袋打包', `🛍️ ${receipt.magicBagLabel}`]);
  }
  if (receipt.giftBag) {
    rows.push(['精致包装', '🎁 暖光手提礼袋']);
  }
  if (receipt.craftDishName) {
    rows.push(['店长手作特调', `🧪 ${receipt.craftDishName}`]);
  }
  if (receipt.comboName) {
    rows.push(['黄金套餐', receipt.comboName]);
  }
  if (receipt.bonusText) {
    rows.push(['暖心小费', receipt.bonusText]);
  }
  if (receipt.matchLabel) {
    rows.push([isReport ? '店铺等级' : isFocus ? '值班状态' : '契合评价', receipt.matchLabel]);
  }

  const height = 365 + rows.length * 24 + quoteLines.length * 24 + (receipt.goldStamp ? 26 : 0);
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  ctx.fillStyle = '#1b1613';
  ctx.fillRect(0, 0, width, height);

  const paperX = 14;
  const paperY = 14;
  const paperW = width - 28;
  const paperH = height - 34;

  ctx.fillStyle = '#faf6ec';
  ctx.beginPath();
  ctx.moveTo(paperX, paperY);
  ctx.lineTo(paperX + paperW, paperY);
  ctx.lineTo(paperX + paperW, paperY + paperH);

  const toothW = 11;
  const teeth = Math.floor(paperW / toothW);
  for (let i = teeth; i >= 0; i--) {
    const tx = paperX + (i / teeth) * paperW;
    const ty = i % 2 === 0 ? paperY + paperH : paperY + paperH + 8;
    ctx.lineTo(tx, ty);
  }
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(42, 34, 28, 0.035)';
  for (let y = paperY + 8; y < paperY + paperH; y += 8) {
    for (let x = paperX + 8; x < paperX + paperW; x += 8) {
      if ((x + y) % 16 === 0) ctx.fillRect(x, y, 1, 1);
    }
  }

  let y = paperY + 34;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1f1a16';
  ctx.font = '700 18px "Noto Serif SC", Georgia, serif';
  ctx.fillText(`24H ${receipt.shopTitle || '街角微光便利店'}`, width / 2, y);

  y += 20;
  ctx.fillStyle = '#6c6257';
  ctx.font = '11px "JetBrains Mono", monospace';
  ctx.fillText(
    isReport ? 'DAILY REPORT · 营业日报' : `MIDNIGHT KONBINI · NO.${receipt.receiptNo}`,
    width / 2,
    y
  );

  y += 16;
  ctx.fillText(`${receipt.timestamp} · ${receipt.periodLabel} / ${receipt.weatherLabel}`, width / 2, y);

  const drawDivider = (posY) => {
    ctx.save();
    ctx.strokeStyle = '#bcb1a2';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(paddingX, posY);
    ctx.lineTo(width - paddingX, posY);
    ctx.stroke();
    ctx.restore();
  };

  y += 16;
  drawDivider(y);

  y += 24;
  ctx.font = '13px "Noto Sans SC", sans-serif';
  rows.forEach(([label, val]) => {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#6c6257';
    ctx.fillText(String(label ?? ''), paddingX, y, 132);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#241e1a';
    ctx.fillText(String(val ?? ''), width - paddingX, y, 164);
    y += 24;
  });

  drawDivider(y - 4);
  y += 22;

  ctx.font = '600 14px "JetBrains Mono", "Noto Sans SC", monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#241e1a';
  ctx.fillText(isReport ? '今日营业额' : isFocus ? '专注计次' : '实收 TOTAL', paddingX, y);
  ctx.textAlign = 'right';
  ctx.fillText(receipt.priceText, width - paddingX, y);

  y += 18;
  drawDivider(y);

  y += 28;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#3b312a';
  ctx.font = '14px "Noto Serif SC", Georgia, serif';
  quoteLines.forEach((line) => {
    ctx.fillText(line, width / 2, y);
    y += 23;
  });

  if (receipt.goldStamp) {
    y += 4;
    ctx.save();
    ctx.strokeStyle = '#c94e35';
    ctx.fillStyle = '#c94e35';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(width / 2 - 74, y - 14, 148, 22);
    ctx.font = '600 11px "Noto Sans SC", sans-serif';
    ctx.fillText('★ 街角名店认证 ★', width / 2, y + 1);
    ctx.restore();
    y += 18;
  }

  y += 12;
  const barX = paddingX + 26;
  const barW = contentW - 52;
  let bx = barX;
  let seed = receipt.receiptNo * 31 + 17;
  ctx.fillStyle = '#221d19';
  while (bx < barX + barW - 3) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    const wBar = 1 + (seed % 3);
    const gap = 1 + ((seed >> 3) % 3);
    ctx.fillRect(bx, y, wBar, 32);
    bx += wBar + gap;
  }

  y += 46;
  ctx.fillStyle = '#6c6257';
  ctx.font = '10px "JetBrains Mono", monospace';
  ctx.fillText(receipt.id, width / 2, y);

  const link = document.createElement('a');
  link.download = `midnight-konbini-${receipt.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
