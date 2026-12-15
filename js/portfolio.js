/* Shared page builder for every page. Reads window.PORTFOLIO from js/content.js.
   Each page's <body> says which page it is: data-page="home | projects | project | contact | print | 404",
   data-project="<slug>" on a project page, and data-root, the path back to the site root ("", "../" or "../../"). */
{
const C = structuredClone(window.PORTFOLIO);
const ROOT = document.body.dataset.root || '';
const PAGE = document.body.dataset.page || 'home';
const SHEETS = PAGE === 'print';
const url = s => /^([a-z]+:|\/|#)/i.test(s) ? s : ROOT + s;
/* "hidden": true on a project keeps its pages in the file but leaves them out of the portfolio */
const HIDE = new Set(C.projects.filter(p => p.hidden).map(p => p.slug));
C.projects = C.projects.filter(p => !p.hidden);
C.panels = C.panels.filter(p => !HIDE.has(p.project));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P = C.projects;
document.body.classList.toggle('doc-guide', !!C.guideDoc);
const idx = Object.fromEntries(P.map((p, i) => [p.slug, i]));
const pt = (r, a) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)].map(v => v.toFixed(2));

/* Symbols: one line weight, 48-unit box centred on 0,0 */
const bowtie = (a, s = 1) => {
  const q = [[-21,-9],[-4,-2.6],[4,-2.6],[21,-9],[21,9],[4,2.6],[-4,2.6],[-21,9]].map(([x,y]) => `${x*s},${y*s}`).join(' ');
  return `<polygon points="${q}" transform="rotate(${a})"/>`;
};
const wedge = (a0, a1, r0, r1) => {
  const [x0,y0] = pt(r0,a0), [x1,y1] = pt(r1,a0), [x2,y2] = pt(r1,a1), [x3,y3] = pt(r0,a1);
  return `<path d="M${x0} ${y0}L${x1} ${y1}A${r1} ${r1} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${r0} ${r0} 0 0 0 ${x0} ${y0}Z"/>`;
};
const SYM = {
  /* St. Louis Kitchen: plan of the L-shaped counter and island; dashed, the left counter Tony proposed */
  'kitchen': `<path d="M-10.1 -14.1H22V14.1H15V-7H-10.1Z"/><rect x="-6.8" y="1.9" width="13.9" height="12.2"/><path class="dash" d="M-20.58 1.9H-22V3.26M-16.32 1.9H-14.9V3.26M-22 12.74V14.1H-20.58M-14.9 12.74V14.1H-16.32M-19.16 1.9H-17.74M-19.16 14.1H-17.74M-22 4.61V5.97M-14.9 4.61V5.97M-22 7.32V8.68M-14.9 7.32V8.68M-22 10.03V11.39M-14.9 10.03V11.39"/>`,
  /* Lending Pavilion: six rhombus modules around a hexagon, one side left open */
  'lending-pavilion': `<path d="M-11 -19.1H11L4.9 -8.5H-4.9ZM-11 -19.1L-22 0H-9.8L-4.9 -8.5M-22 0L-11 19.1L-4.9 8.5L-9.8 0M-4.9 8.5H4.9L11 19.1H-11M9.8 0H22L11 19.1M4.9 8.5L9.8 0"/>`,
  /* Bowtie: roof plan; the upper floor's two wings and core in the main line, the floor below (turned the other way) in the light line */
  'bowtie-library': `<path d="M-6.2 -22L19.8 -6.9L0.4 4.4L-3.1 10.4V22L-19.7 12.4L-9.7 6.6L-6.2 0.6ZM-6.2 0.6L0.4 4.4M-9.7 6.6L-3.1 10.4"/><path class="w1" d="M-6.2 -0.44H-8.2L-20 -7.3V11.9L-10 6.2M-8.2 -0.44V4.03M13.1 -10.8L16.5 -12.8V-8.8M16.5 -4.9V17.4L-1.2 7.2"/>`,
  /* Leimert: roof plan of three volumes; heavy, medium and light lines read as three roof heights */
  'leimert-threshold': `<path class="w3" d="M-22 -14.6H-12.3V1.9H4.5V14.6H-22Z"/><path class="w2" d="M-12.3 -14.6H4.5V-4.4H22V14.6H4.5"/><path class="w1" d="M4.5 -14.6H22V-4.4"/>`,
  'little-fox': `<path d="M-17 -18L-6 -6H6L17 -18L15 4L0 19L-15 4Z"/><path d="M-5 8L0 13L5 8"/>`,
  /* Roster: two columns of people and roles, every person linked to their roles (the Community Graph) */
  'roster': `<path d="M-17 -15L17 -15M-17 -15L17 15M-17 0L17 -15M-17 0L17 15M-17 15L17 0"/><circle cx="-17" cy="-15" r="3" fill="currentColor" stroke="none"/><circle cx="-17" cy="0" r="3" fill="currentColor" stroke="none"/><circle cx="-17" cy="15" r="3" fill="currentColor" stroke="none"/><circle cx="17" cy="-15" r="3" fill="currentColor" stroke="none"/><circle cx="17" cy="0" r="3" fill="currentColor" stroke="none"/><circle cx="17" cy="15" r="3" fill="currentColor" stroke="none"/>`
};
const sym = (slug, cls = '') => `<svg class="${cls}" viewBox="-24 -24 48 48" aria-hidden="true"><g class="sym">${SYM[slug] || ''}</g></svg>`;

/* Monogram options */
const MONO = [
  {name: 'Line ligature', note: 'T and L share one stem, drawn in the same line as the project symbols. Used as the favicon and beside your name.', svg: `<rect class="fr" x="-21" y="-21" width="42" height="42"/><path class="fr" d="M-11 -11H11M-1.5 -11V11H11"/>`}
];
const mark = (svg, cls = '', z = 0) => `<svg class="${cls}" viewBox="-24 -24 48 48"${z ? ` width="${z}" height="${z}"` : ''} aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="${z ? (z < 40 ? 3.2 : 2) : 2.2}" stroke-linejoin="miter" ${z ? '' : 'vector-effect="non-scaling-stroke"'}>${svg.replace(/class="fr" /g, z ? '' : 'vector-effect="non-scaling-stroke" ')}</g></svg>`;

/* Large diagrams for "idea" pages */
const DIAG = {
  'bowtie-rotations': () => `<svg viewBox="0 0 330 140" aria-label="Three floor plans rotating around one core"><g class="sym">${
    [[-0,'0°'],[-30,'−30°'],[30,'+30°']].map(([a], i) => `<g transform="translate(${55 + i*110} 70) scale(2.2)">${bowtie(a)}<rect x="-3.6" y="-3.6" width="7.2" height="7.2"/></g>`).join('')
  }<path class="thin" d="M55 70H275"/></g></svg>`,
  'pavilion-ring': () => `<svg viewBox="-60 -50 120 100" aria-label="Five modules arranged around a ring"><g class="sym">${
    [0,1,2,3,4].map(i => wedge(-90 + i*60 + 3, -90 + i*60 + 57, 12, 44)).join('')
  }<path class="thin" d="M0 0L${pt(44,210).join(' ')}M0 0L${pt(44,270).join(' ')}"/><circle r="2"/></g></svg>`,
  /* Roster, the problem: four places member records end up, none connected */
  'roster-scatter': () => `<svg viewBox="0 0 330 150" role="img" aria-label="Four disconnected places where member records live: spreadsheets, inboxes, QR codes and people's memories"><g class="sym">
    <rect x="17" y="40" width="48" height="36"/><path d="M17 49H65M17 58H65M17 67H65M31 40V76"/>
    <path d="M106 54V48H154V80H148"/><rect x="100" y="54" width="48" height="32"/><path d="M100 54L124 72L148 54"/>
    <rect x="184" y="32" width="44" height="44"/><rect x="188" y="36" width="10" height="10"/><rect x="214" y="36" width="10" height="10"/><rect x="188" y="62" width="10" height="10"/>
    <g class="solid">${[[191,39],[217,39],[191,65],[204,38],[208,46],[203,54],[211,56],[217,52],[206,63],[214,66],[220,70],[209,71]].map(([x, y]) => `<rect x="${x}" y="${y}" width="4" height="4"/>`).join('')}</g>
    <g class="thin"><ellipse cx="293" cy="56" rx="26" ry="18"/><circle cx="272" cy="80" r="4"/><circle cx="265" cy="88" r="2.5"/></g>
    ${[[41,'Spreadsheets','Event sign-ups'],[124,'Inboxes','Renewals, receipts'],[206,'QR codes','Donations'],[289,'Memories','Who helped last year']].map(([x, t, m]) => `<text x="${x}" y="112" text-anchor="middle">${t}</text><text class="m s" x="${x}" y="124" text-anchor="middle">${m}</text>`).join('')}
  </g></svg>`,
  /* Roster, how it works: interactions flow into the Community Graph and back out as growth */
  'roster-loop': () => {
    const box = [[10,'Community','interactions',['Events, donations,','memberships, email']],[94,'Roster','connects',['Stripe, PayPal,','Square, Mailchimp,','CSVs']],[178,'Community','Graph',['One record','per person']],[262,'Community','Growth AI',['Recommends the','next best action']]];
    const out = [[129,['One list of members +','everyone who engaged']],[297,['Custom segments and','AI-supported actions']]];
    const tip = (x, y, a) => a === 'r' ? `<polygon class="solid" points="${x},${y} ${x-5},${y-3} ${x-5},${y+3}"/>` : `<polygon class="solid" points="${x},${y} ${x-3},${y+5} ${x+3},${y+5}"/>`;
    return `<svg viewBox="0 0 340 200" role="img" aria-label="Community interactions flow into Roster, which builds the Community Graph; Community Growth AI recommends next actions, which create new interactions"><g class="sym">
    ${box.map(([x, a, b, sub], i) => `<rect class="${i === 2 ? 'w3' : ''}" x="${x}" y="70" width="70" height="76"/><text class="b" x="${x+35}" y="88" text-anchor="middle">${a}</text><text class="b" x="${x+35}" y="98" text-anchor="middle">${b}</text>${sub.map((l, j) => `<text class="m xs" x="${x+35}" y="${116+j*9}" text-anchor="middle">${l}</text>`).join('')}`).join('')}
    ${[80,164,248].map(x => `<path d="M${x} 108H${x+8}"/>${tip(x+14, 108, 'r')}`).join('')}
    ${out.map(([x, l]) => `<path d="M${x} 70V52"/>${tip(x, 46, 'u')}<text class="m s" x="${x}" y="18" text-anchor="middle">Output</text>${l.map((t, j) => `<text class="s" x="${x}" y="${29+j*9}" text-anchor="middle">${t}</text>`).join('')}`).join('')}
    <path d="M332 108H337V168H4V108H4"/>${tip(10, 108, 'r')}
    <text x="170" y="186" text-anchor="middle">Continuous community growth</text>
  </g></svg>`; },
  /* Roster, the Community Graph: the same people repeated in every list, then one record each with every role linked */
  'community-graph': () => {
    const shape = (k, x, y, r) => k === 0 ? `<circle cx="${x}" cy="${y}" r="${r}"/>` : k === 1 ? `<rect x="${x-r*.9}" y="${y-r*.9}" width="${r*1.8}" height="${r*1.8}"/>` : k === 2 ? `<polygon points="${x},${y-r*1.1} ${x+r},${y+r*.75} ${x-r},${y+r*.75}"/>` : `<polygon points="${x},${y-r*1.15} ${x+r*1.15},${y} ${x},${y+r*1.15} ${x-r*1.15},${y}"/>`;
    const names = ['Ana', 'Ben', 'Cam', 'Dee'];
    const lists = [['Donors',[0,1]],['Volunteers',[0,2]],['Subscribers',[0,1,3]],['Attendees',[1,2]]];
    const roles = ['Donor', 'Volunteer', 'Subscriber', 'Attendee'];
    const links = [[0,0],[0,1],[0,2],[1,0],[1,2],[1,3],[2,1],[2,3],[3,2]];
    const py = i => 52 + i * 34;
    return `<svg viewBox="0 0 354 215" role="img" aria-label="Before: four lists (donors, volunteers, subscribers, attendees) repeat the same four people nine times. After: one record per person, each linked to every role they hold, with one person who is only a subscriber marked as a chance to deepen engagement"><g class="sym">
    <text class="b" x="2" y="14">Before: a list per tool</text><text class="b" x="210" y="14">After: one record per person</text>
    ${lists.map(([t, ps], c) => { const x = 2 + (c % 2) * 78, y = 44 + Math.floor(c / 2) * 66; return `<text class="b s" x="${x}" y="${y}">${t}</text><path class="w1" d="M${x} ${y+5}H${x+66}"/>${ps.map((p, r) => `${shape(p, x+4, y+18+r*15, 3)}<text class="s" x="${x+11}" y="${y+20.5+r*15}">${names[p]}</text>`).join('')}`; }).join('')}
    <path d="M163 108H175"/><polygon class="solid" points="181,108 176,105 176,111"/>
    ${links.map(([p, r]) => `<path class="w1" d="M230 ${py(p)}L299 ${py(r)}"/>`).join('')}
    <path class="thin" d="M230 ${py(3)}L299 ${py(3)}"/>
    ${names.map((n, i) => `${shape(i, 224, py(i), 5)}<text x="215" y="${py(i)+3}" text-anchor="end">${n}</text>`).join('')}
    ${roles.map((r, i) => `<circle class="solid" cx="302" cy="${py(i)}" r="2.5"/><text x="308" y="${py(i)+3}">${r}</text>`).join('')}
    <text class="m s" x="2" y="200">9 entries, 4 people</text><text class="m s" x="210" y="200">4 people, every role linked.</text><text class="m s" x="210" y="209">Dotted: a chance to deepen engagement</text>
  </g></svg>`; }
};

const fig = (im = {}, extra = '') => {
  const fit = (im.fit === 'cover' ? ' cover' : '') + (im.ratio && !im.src ? ' sized' : '');
  const rs = im.ratio && !im.src ? ` style="--r:${esc(im.ratio.split('/').reduce((a, b) => a / b))}"` : '';
  const ph = `<div class="ph"><b>${esc(im.caption || im.alt || 'Image')}</b>${im.hint ? `<i>${esc(im.hint)}</i>` : ''}${im.src ? `<code>${esc(im.src)}</code>` : ''}</div>`;
  const img = im.src ? `<img src="${esc(url(im.src))}${C.imageVersion ? (im.src.includes('?') ? '&' : '?') + 'v=' + encodeURIComponent(C.imageVersion) : ''}" alt="${esc(im.alt || im.caption)}" loading="lazy" onerror="this.replaceWith(document.createRange().createContextualFragment(this.dataset.ph))" data-ph="${esc(ph)}">` : ph;
  const fh = im.height ? ` fh" style="--fh:${esc(im.height)}` : '';
  return `<figure class="f ${extra}${fh}"><div class="ib${fit}"${rs}>${img}</div>${im.caption ? `<figcaption>${esc(im.caption)}${im.credit ? `<span class="cr">${esc(im.credit)}</span>` : ''}</figcaption>` : ''}</figure>`;
};
const foot = (p, n) => {
  if (!p) return `<footer class="ft"><span></span><span></span><span class="no">${n}</span></footer>`;
  const i = idx[p];
  return `<footer class="ft"><span class="who">${sym(p)}${esc(P[i].title)}</span><span class="ruler" aria-label="${esc(P[i].scale)}">${P.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</span><span class="no">${n}</span></footer>`;
};
const head = (t, d = {}) => t ? `<div>${d.guide ? `<span class="tag">${esc(d.guide)}</span>` : ''}<h2 class="hd">${esc(t)}</h2>${d.sub ? `<p class="sub">${esc(d.sub)}</p>` : ''}</div>` : '';

const home = ROOT || './';
const projectUrl = slug => `${ROOT}projects/${slug}/`;

/* Find the first page of each project, for the contents list */
const firstPage = {};
C.panels.forEach((d, i) => { if (d.type === 'opener' && !(d.project in firstPage)) firstPage[d.project] = i + 1; });

const R = {
  cover: d => `<div class="bd"><div class="cover-ruler">${P.map(p => SHEETS ? `<div>${sym(p.slug)}<span>${esc(p.scale)}</span></div>` : `<a href="${projectUrl(p.slug)}" aria-label="${esc(p.title)}">${sym(p.slug)}<span>${esc(p.scale)}</span></a>`).join('')}</div></div>
    <div><h1 class="cover-name">${esc(d.name || C.name)}</h1><p class="cover-st">${esc(d.statement || C.statement)}</p></div>`,
  about: d => `${head(d.headline)}<div class="bd"><p class="about-body">${esc(d.body)}</p>
    <dl class="anchors">${d.anchors.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>`,
  contents: d => `${head('Contents')}<div class="bd"><ol class="toc" style="--rows:${Math.ceil(P.length / 2)}">${P.map(p => `<li><a href="#${esc(p.slug)}">${sym(p.slug)}<span><strong>${esc(p.title)}</strong><br><em>${esc(p.scale)}</em></span><span class="pg">${firstPage[p.slug] || ''}</span></a></li>`).join('')}</ol></div>`,
  opener: d => { const p = P[idx[d.project]];
    return `<div class="bd"><div class="op-l">${sym(d.project, 'big')}
      <div><p class="op-scale">${esc(p.scale)}</p><h2 class="op-title">${esc(p.title)}</h2><p class="op-concept">${esc(d.concept)}</p></div>
      <dl class="op-meta">${(d.meta || []).map(([k, v, href]) => `<dt>${esc(k)}</dt><dd>${href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(v)}</a>` : esc(v)}</dd>`).join('')}</dl></div>${fig(d.hero)}</div>`; },
  idea: d => `${head(d.headline, d)}<div class="bd"><div class="diagram"${d.diagram !== 'image' ? ' tabindex="0"' : ''}>${d.diagram === 'image' ? fig(d.image) : (DIAG[d.diagram] ? DIAG[d.diagram]() : '')}
      ${d.labels ? `<ol class="dg-labels">${d.labels.map(l => `<li>${esc(l)}</li>`).join('')}</ol>` : ''}</div>
      <div class="idea-side${d.note ? ' has-note' : ''}">${d.kicker || d.note ? `<div class="idea-text">${d.kicker ? `<p class="kicker">${esc(d.kicker)}</p>` : ''}${d.note ? `<p class="note">${esc(d.note)}</p>` : ''}</div>` : ''}${(d.images || []).map(im => fig(im)).join('')}</div></div>`,
  single: d => `${head(d.headline)}<div class="bd">${fig(d.image)}<p class="note">${esc(d.note)}</p></div>`,
  row: d => `${head(d.headline)}<div class="bd">${d.images.map(im => fig(im)).join('')}</div>`,
  stack: d => `${head(d.headline)}<div class="bd"><div class="stack-imgs">${d.images.map(im => fig(im)).join('')}</div><p class="note">${esc(d.note)}</p></div>`,
  phones: d => `${head(d.headline)}<div class="bd">${d.images.map(im => fig(im)).join('')}</div>`,
  grid: d => `${head(d.headline)}<div class="bd">${d.images.map(im => fig(im)).join('')}</div>`,
  cols: d => `${head(d.headline, d)}<div class="bd">${d.images.map((im, i) => fig(im).replace('<figure class="f ', `<figure style="grid-area:${'abcdefghi'[i]}" class="f `)).join('')}${d.note ? `<p class="note">${esc(d.note)}</p>` : ''}${(d.callouts || []).map((c, i) => `<div class="co" style="grid-area:${'pqrs'[i]}" data-img="${c.image}" data-at="${c.at.join(',')}"><b>${esc(c.title)}</b><span>${esc(c.text)}</span></div>`).join('')}</div>`,
  monogram: d => { const m = MONO[0]; return `${head(d.headline, d)}<div class="bd mono"><figure>${mark(m.svg, 'big')}<div class="sizes">${[64, 32, 16].map(z => mark(m.svg, '', z)).join('')}</div><figcaption><b>${esc(m.name)}</b><span>${esc(m.note)}</span></figcaption></figure><div class="uses"><div class="lock">${mark(m.svg, '', 0)}${esc(C.name)}</div><span class="tab">${mark(m.svg, '', 16)}${esc(C.name)} · Portfolio</span></div></div>`; },
  fonts: d => `${head(d.headline, d)}<div class="bd fonts" style="align-content:start;gap:0"><div>${d.options.map(o => { const st = `font-family:'${o.family}';font-weight:${o.weight};letter-spacing:${o.track};font-variation-settings:${o.axes || 'normal'}`; return `<div class="row${o.pick ? ' pick' : ''}"><div class="k"><b>${esc(o.label)}</b>${esc(o.note)}</div><div class="nm" style="${st}">${esc(C.name)}</div><div><div class="tt" style="${st}">Clarkson Valley Kitchen</div><div class="hl">A room for three generations to cook together</div></div></div>`; }).join('')}</div></div>`,
  typespec: d => `${head(d.headline, d)}<div class="bd" style="align-content:start;gap:0"><dl style="margin:0">${[
    ['Names', '<span style="font:400 5cqw/1 var(--serif);letter-spacing:.012em">Tony Liu</span>&ensp;<span style="font:400 3cqw/1 var(--serif);letter-spacing:.015em">Bowtie Library</span>', 'Newsreader, regular, tracked +1.5%. Your name, project titles, contents'],
    ['Ideas', '<span style="font:600 3.1cqw/1.05 var(--disp);letter-spacing:-.02em">People first, then build</span>', 'Inter Tight, semibold. Headlines and one-line concepts'],
    ['Facts', '<span style="font:500 1.4cqw/1.3 var(--text)">Storytime living room</span><br><span style="font:400 1.4cqw/1.3 var(--text);color:var(--mute)">Interior design: Envelope Architecture + Design</span>', 'Inter, regular and medium. Captions, credits, notes, labels']
  ].map(([k, v, n]) => `<div class="spec"><dt>${k}</dt><dd>${v}</dd><dd class="s">${n}</dd></div>`).join('')}</dl>
  <div class="sw">${[['#f8f8f8', 'Paper', 'Screen, 3% grey'], ['#ffffff', 'Paper', 'Print, white'], ['#161616', 'Ink', 'Text, symbols'], ['#8a8a8a', 'Grey', 'Labels, page numbers'], ['#d6d6d2', 'Line', 'Rules, dividers']].map(([c, n, u]) => `<div><i style="background:${c}"></i>${n}<br><span>${c}, ${u}</span></div>`).join('')}</div></div>`,
  rules: d => `${head(d.headline, d)}<div class="bd"><ol class="rules">${d.rules.map(([t, x]) => `<li><b>${esc(t)}</b><span>${esc(x)}</span></li>`).join('')}</ol></div>`,
  guide: d => `${head(d.headline)}<div class="bd"><div class="cols3"><span>Column 1</span><span>Column 2</span><span>Column 3</span></div><p>${esc(d.body)}</p></div>`,
  closing: d => `${head(d.headline)}<div class="bd closing"><dl>${d.lines.map(([k, v, href]) => `<dt>${esc(k)}</dt><dd>${href ? `<a href="${esc(href)}"${href.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>${esc(v)}</a>` : `<span class="todo">${esc(v)}</span>`}</dd>`).join('')}</dl></div>`
};

/* One section per panel. Page numbers and the project footer only appear on the printable sheets (print/) */
const seen = new Set();
const panel = d => {
  const i = C.panels.indexOf(d);
  let id = d.id || '';
  if (!id && d.type === 'opener' && !seen.has(d.project)) { id = d.project; seen.add(d.project); }
  const body = (R[d.type] || (() => ''))(d);
  if ((d.guide || d.type === 'guide') && C.layoutGuide === false) return '';
  return `<section class="panel t-${esc(d.type)}${d.layout ? ' L-' + esc(d.layout) : ''}${d.guide || d.type === 'guide' ? ' guide' : ''}${d.pins || d.callouts || d.marks ? ' has-pins' : ''}${d.captions === 'side' ? ' cap-side' : ''}${d.wide ? ' wide-fig' : ''}"${id ? ` id="${esc(id)}"` : ''}${d.pins || d.callouts ? ` data-pins='${esc(JSON.stringify(d.pins || []))}'` : ''}${d.marks ? ` data-marks='${esc(JSON.stringify(d.marks))}'` : ''}><div class="pin">${body}${SHEETS ? foot(d.project, i + 1) : ''}</div></section>`;
};

/* Website pages */
const closing = C.panels.find(d => d.type === 'closing') || {lines: []};
const pdf = C.pdf;
const contactList = () => `<dl class="contact-list">${closing.lines.map(([k, v, href]) => `<dt>${esc(k)}</dt><dd><a href="${esc(href)}"${href.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>${esc(v)}</a></dd>`).join('')}</dl>`;
const pdfLink = (cls, text) => pdf ? `<a class="${cls}" href="${esc(url(pdf.href))}" download="Tony Liu Portfolio.pdf">${text}</a>` : '';
const arrow = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v9M4 7.5 8 11.5l4-4M3 14h10" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;
const SLUG = document.body.dataset.project;

/* The project list used on Home and the Projects page: a rule, the project's symbol, its name and scale */
const projectItems = () => `<div class="cover-ruler">${P.map(p => `<a href="${projectUrl(p.slug)}">${sym(p.slug)}<span><strong>${esc(p.title)}</strong>${esc(p.scale)}</span></a>`).join('')}</div>`;

const PAGES = {
  /* Home: one About section (name, statement, photo, "People first" and the three anchors) on a 3-column grid,
     then the five projects. Both sections size to their content, not to a sheet. */
  home: () => {
    const ab = C.panels.find(d => d.type === 'about') || {anchors: []};
    const ph = C.photo ? `<figure class="ha-photo"><img src="${esc(url(C.photo.src))}${C.imageVersion ? '?v=' + encodeURIComponent(C.imageVersion) : ''}" alt="${esc(C.photo.alt || C.name)}" width="768" height="768"></figure>` : '';
    const about = `<section class="panel home-sec t-home-about" id="about"><div class="pin">
      <div class="ha-intro"><h1 class="cover-name">${esc(C.name)}</h1><p class="cover-st">${esc(C.statement)}</p></div>
      ${ph}
      <div class="ha-body">${ab.headline ? `<h2 class="hd">${esc(ab.headline)}</h2>` : ''}<p class="about-body">${esc(ab.body)}</p></div>
      <dl class="anchors">${ab.anchors.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    </div></section>`;
    const strip = `<section class="panel home-sec t-strip" id="projects"><div class="pin"><h2 class="hd">Projects</h2>${projectItems()}</div></section>`;
    return about + strip;
  },
  print: () => C.panels.map(panel).join(''),
  project: () => {
    const i = idx[SLUG], prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
    return C.panels.filter(d => d.project === SLUG).map(panel).join('') +
      `<nav class="pager wrap" aria-label="More projects">
        <a class="prev" href="${projectUrl(prev.slug)}"><span>Previous project</span>${sym(prev.slug)}<strong>${esc(prev.title)}</strong></a>
        <a class="all" href="${ROOT}projects/">All projects</a>
        <a class="next" href="${projectUrl(next.slug)}"><span>Next project</span>${sym(next.slug)}<strong>${esc(next.title)}</strong></a>
      </nav>`;
  },
  projects: () => `<section class="panel home-sec t-strip t-projects"><div class="pin"><h1 class="page-hd">Projects</h1>${projectItems()}</div></section>`,
  contact: () => `<section class="page wrap contact"><h1 class="page-hd">Contact</h1>
    <p class="page-lede">${esc(closing.headline || 'Thank you')} for looking. I'd love to hear from you.</p>
    ${contactList()}
    ${pdf ? `<div class="pdf-card"><div><strong>Portfolio PDF</strong><span>Every project in one document, ${esc(pdf.size || 'PDF')}</span></div>${pdfLink('btn', `${arrow}Download PDF`)}</div>` : ''}</section>`,
  '404': () => `<section class="page wrap"><h1 class="page-hd">Page not found</h1><p class="page-lede">That page doesn't exist. Try the <a href="${home}">home page</a> or <a href="${ROOT}projects/">all projects</a>.</p></section>`
};

/* Old one-page links (#bowtie-library, #contents, #contact) go to their new pages */
if (PAGE === 'home' && location.hash) {
  const h = decodeURIComponent(location.hash.slice(1));
  const to = idx[h] !== undefined ? projectUrl(h) : h === 'contents' ? `${ROOT}projects/` : h === 'contact' ? `${ROOT}contact/` : '';
  if (to) location.replace(to);
}

/* Navigation: Home · Projects (with a menu of every project) · Contact · Download PDF */
const cur = (p, s) => PAGE === p && (!s || s === SLUG) ? ' aria-current="page"' : '';
const nav = document.getElementById('nav');
if (nav && !SHEETS) {
  nav.innerHTML = `<div class="nav-in wrap">
    <a class="brand" href="${home}"${C.monogram ? ` aria-label="${esc(C.name)}, home"` : ''}>${C.monogram ? `<img src="${esc(url(C.monogram))}" alt="" width="32" height="32">` : esc(C.name)}</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav-links"><span>Menu</span><i></i></button>
    <ul class="nav-links" id="nav-links">
      <li><a href="${home}"${cur('home')}>Home</a></li>
      <li class="has-sub${PAGE === 'project' ? ' in' : ''}"><a href="${ROOT}projects/"${cur('projects')}>Projects</a><button class="sub-btn" type="button" aria-expanded="false" aria-controls="nav-sub" aria-label="Show projects"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
        <ul class="nav-sub" id="nav-sub">${P.map(p => `<li><a href="${projectUrl(p.slug)}"${cur('project', p.slug)}>${sym(p.slug)}${esc(p.title)}</a></li>`).join('')}</ul></li>
      <li><a href="${ROOT}contact/"${cur('contact')}>Contact</a></li>
      <li>${pdfLink('nav-pdf', `${arrow}Download PDF`)}</li>
    </ul></div>`;
  const menuBtn = nav.querySelector('.menu-btn'), subBtn = nav.querySelector('.sub-btn'), sub = nav.querySelector('.has-sub');
  const setMenu = open => { menuBtn.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); };
  const setSub = open => { subBtn.setAttribute('aria-expanded', open); sub.classList.toggle('open', open); };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  subBtn.addEventListener('click', e => { e.stopPropagation(); setSub(subBtn.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('click', e => { if (!sub.contains(e.target)) setSub(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (sub.classList.contains('open')) { setSub(false); subBtn.focus(); } setMenu(false); } });
  sub.addEventListener('focusout', e => { if (!sub.contains(e.relatedTarget)) setSub(false); });
  const shade = () => nav.classList.toggle('scrolled', scrollY > 4);
  addEventListener('scroll', shade, {passive: true}); shade();
}

document.getElementById('deck').innerHTML = (PAGES[PAGE] || PAGES.home)();

const footEl = document.getElementById('site-foot');
if (footEl && !SHEETS) footEl.innerHTML = `<div class="wrap foot-in"><p class="copy">© ${new Date().getFullYear()} ${esc(C.name)}</p>
  <ul>${closing.lines.map(([, v, href]) => `<li><a href="${esc(href)}"${href.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>${esc(v)}</a></li>`).join('')}<li>${pdfLink('', 'Portfolio PDF')}</li></ul></div>`;
/* Pins: arrows from a photo to the spot it shows on a drawing on the same page.
   "pins": [{"from": 1, "to": 0, "at": [x, y]}]; from/to are image positions on the page, at is a fraction of the drawing. */
const shown = img => {
  const b = img.getBoundingClientRect(), nw = img.naturalWidth, nh = img.naturalHeight;
  if (!nw || !nh) return null;
  const cs = getComputedStyle(img);
  if (cs.objectFit === 'cover') return {x: b.left, y: b.top, w: b.width, h: b.height};
  const s = Math.min(b.width / nw, b.height / nh), w = nw * s, h = nh * s;
  const [px, py] = cs.objectPosition.split(' ').map(v => parseFloat(v) / 100);
  return {x: b.left + (b.width - w) * px, y: b.top + (b.height - h) * py, w, h};
};
const drawPins = sec => {
  const bd = sec.querySelector('.bd'); if (!bd) return;
  bd.querySelector('.pins')?.remove();
  const imgs = [...bd.querySelectorAll('figure')].map(f => f.querySelector('img'));
  const o = bd.getBoundingClientRect(); if (!o.width) return;
  const g = o.width * .008, head = o.width * .0075;
  let out = '';
  for (const p of JSON.parse(sec.dataset.pins)) {
    const a = imgs[p.from] && shown(imgs[p.from]), t = imgs[p.to] && shown(imgs[p.to]);
    if (!a || !t) continue;
    const x1 = a.x - o.left - g, y1 = a.y - o.top + a.h / 2;
    const x2 = t.x - o.left + t.w * p.at[0], y2 = t.y - o.top + t.h * p.at[1];
    const ang = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(ang), s = Math.sin(ang);
    const tip = `${x2},${y2} ${x2 - head * c + head * .5 * s},${y2 - head * s - head * .5 * c} ${x2 - head * c - head * .5 * s},${y2 - head * s + head * .5 * c}`;
    out += `<line x1="${x1}" y1="${y1}" x2="${x2 - head * .8 * c}" y2="${y2 - head * .8 * s}" class="halo"/><line x1="${x1}" y1="${y1}" x2="${x2 - head * .8 * c}" y2="${y2 - head * .8 * s}"/><polygon points="${tip}"/><circle cx="${x1}" cy="${y1}" r="${o.width * .0022}"/>`;
  }
  /* Callouts: an arrow from each note to the part of the image it describes */
  for (const co of bd.querySelectorAll('.co')) {
    const t = imgs[+co.dataset.img] && shown(imgs[+co.dataset.img]); if (!t) continue;
    const at = co.dataset.at.split(',').map(Number), cb = co.getBoundingClientRect();
    const x2 = t.x - o.left + t.w * at[0], y2 = t.y - o.top + t.h * at[1];
    const above = cb.bottom <= t.y + 1;
    const x1 = cb.left - o.left + Math.min(cb.width * .25, o.width * .03), y1 = above ? cb.bottom - o.top + g : cb.top - o.top - g;
    const ang = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(ang), s = Math.sin(ang);
    const tip = `${x2},${y2} ${x2 - head * c + head * .5 * s},${y2 - head * s - head * .5 * c} ${x2 - head * c - head * .5 * s},${y2 - head * s + head * .5 * c}`;
    out += `<line x1="${x1}" y1="${y1}" x2="${x2 - head * .8 * c}" y2="${y2 - head * .8 * s}" class="halo"/><line x1="${x1}" y1="${y1}" x2="${x2 - head * .8 * c}" y2="${y2 - head * .8 * s}"/><polygon points="${tip}"/><circle cx="${x1}" cy="${y1}" r="${o.width * .0022}"/>`;
  }
  /* Marks: a dimension drawn on an image, like the 60° angle on the pavilion seat. Points are fractions of the image */
  for (const m of JSON.parse(sec.dataset.marks || '[]')) {
    const t = imgs[m.image] && shown(imgs[m.image]); if (!t) continue;
    const pt = ([fx, fy]) => [t.x - o.left + t.w * fx, t.y - o.top + t.h * fy];
    const [vx, vy] = pt(m.at), r = t.w * m.r;
    const arcPt = e => { const [ex, ey] = pt(e), d = Math.hypot(ex - vx, ey - vy); return [vx + (ex - vx) / d * r, vy + (ey - vy) / d * r]; };
    const [a1, a2] = m.ends.map(arcPt);
    out += m.ends.map(e => { const [ex, ey] = pt(e); return `<line class="mk" x1="${vx}" y1="${vy}" x2="${ex}" y2="${ey}"/>`; }).join('')
      + `<path class="mk" d="M${a1[0]},${a1[1]} A${r},${r} 0 0 1 ${a2[0]},${a2[1]}"/>`
      + (m.label ? `<text class="mk-t" x="${vx - t.w * .02}" y="${vy}" font-size="${Math.max(11, o.width * .016)}">${esc(m.label)}</text>` : '');
  }
  bd.insertAdjacentHTML('beforeend', `<svg class="pins" viewBox="0 0 ${o.width} ${o.height}" preserveAspectRatio="none" aria-hidden="true">${out}</svg>`);
};
/* Captions under an image: never wider than the image, and start at its left edge and sit just below it.
   Set in % of the figure's width so print keeps the same proportions. */
const fitCaption = f => {
  const img = f.querySelector('img'), cap = f.querySelector('figcaption'), ib = f.querySelector('.ib');
  if (!img || !cap || f.closest('.cap-side') && innerWidth > 720) { if (cap) { cap.style.marginLeft = cap.style.maxWidth = cap.style.top = cap.style.position = ''; } return; }
  const r = shown(img); if (!r) return;
  const fb = f.getBoundingClientRect(), ibb = ib.getBoundingClientRect(); if (!fb.width) return;
  const pc = v => (v / fb.width * 100).toFixed(3) + '%';
  cap.style.marginLeft = pc(Math.max(0, r.x - fb.left));
  cap.style.maxWidth = pc(r.w);
  const below = ibb.bottom - (r.y + r.h);
  const pw = f.closest('.panel').getBoundingClientRect().width;
  cap.style.position = below > 1 ? 'relative' : '';
  cap.style.top = below > 1 ? '-' + (below / pw * 100).toFixed(3) + 'cqw' : '';
};
const figs = [...document.querySelectorAll('.panel figure.f')];
/* Captions in the same row start on the same line: each takes the height of the tallest caption in its row */
const evenRows = () => {
  document.querySelectorAll('.panel .bd').forEach(bd => {
    const caps = [...bd.querySelectorAll(':scope > figure.f > figcaption')].filter(c => !(c.closest('.cap-side') && innerWidth > 720));
    caps.forEach(c => c.style.minHeight = '');
    const rows = {};
    /* On grid pages (six, note-six, nine) every caption shares one height, so every image gets the same space */
    const grid = bd.closest('.L-six, .L-note-six, .L-nine');
    caps.forEach(c => { const k = grid ? 'all' : Math.round(c.parentElement.getBoundingClientRect().bottom); (rows[k] ||= []).push(c); });
    const pw = bd.closest('.panel').getBoundingClientRect().width;
    Object.values(rows).filter(r => r.length > 1).forEach(r => {
      const h = Math.max(...r.map(c => c.getBoundingClientRect().height));
      r.forEach(c => c.style.minHeight = (h / pw * 100).toFixed(3) + 'cqw');
    });
  });
};
/* Project cover pages: the image on the right never rises above the top of the project title */
const capOpeners = () => {
  document.querySelectorAll('.t-opener').forEach(op => {
    const t = op.querySelector('.op-title'), f = op.querySelector('.bd > figure.f');
    if (!t || !f) return;
    f.style.maxHeight = '';
    if (innerWidth <= 720 && !matchMedia('print').matches) return;
    const pw = op.closest('.panel').getBoundingClientRect().width;
    const h = f.getBoundingClientRect().bottom - t.getBoundingClientRect().top;
    if (h > 0) f.style.maxHeight = (h / pw * 100).toFixed(3) + 'cqw';
  });
};
/* Website pages: each section keeps its composition, but gives back the empty band above and below its content,
   so a section is only as tall as what it shows. Only images limited by width sit in that band, so they keep their size. */
const fitSections = () => {
  if (SHEETS || innerWidth <= 720 || matchMedia('print').matches) return false;
  let changed = false;
  document.querySelectorAll('.site .panel:not(.home-sec)').forEach(sec => {
    const bd = sec.querySelector('.pin > .bd'); if (!bd) return;
    const b = bd.getBoundingClientRect(); if (!b.height) return;
    let top = Infinity, bottom = -Infinity;
    const add = r => { if (r && r.height > 0) { top = Math.min(top, r.top ?? r.y); bottom = Math.max(bottom, (r.top ?? r.y) + r.height); } };
    bd.querySelectorAll(':scope > figure, :scope > div > figure').forEach(f => {
      const im = f.querySelector('img');
      if (im) { const r = shown(im); if (!r) { top = -Infinity; return; } add({top: r.y, height: r.h}); }
      else add(f.querySelector('.ph')?.getBoundingClientRect());
      add(f.querySelector('figcaption')?.getBoundingClientRect());
    });
    bd.querySelectorAll(':scope > :not(figure):not(svg):not(.op-l)').forEach(el => { if (!el.querySelector('figure')) add(el.getBoundingClientRect()); });
    sec.querySelectorAll('.op-l > *').forEach(el => add(el.getBoundingClientRect()));
    if (!isFinite(top) || !isFinite(bottom)) return;
    const slack = Math.max(0, top - b.top) + Math.max(0, b.bottom - bottom);
    if (slack < 2) return;
    const s = sec.getBoundingClientRect();
    sec.style.aspectRatio = `${s.width.toFixed(2)} / ${(s.height - slack + 1).toFixed(2)}`;
    changed = true;
  });
  return changed;
};
const resetSections = () => document.querySelectorAll('.site .panel:not(.home-sec)').forEach(sec => sec.style.aspectRatio = '');
const fitAll = () => {
  resetSections();
  capOpeners(); figs.forEach(fitCaption); evenRows(); figs.forEach(fitCaption); evenRows(); figs.forEach(fitCaption);
  if (fitSections()) { capOpeners(); figs.forEach(fitCaption); evenRows(); figs.forEach(fitCaption); }
  document.querySelectorAll('.has-pins').forEach(drawPins);
};
let fitQueued = false;
const queueFit = () => { if (fitQueued) return; fitQueued = true; requestAnimationFrame(() => { fitQueued = false; fitAll(); }); };
evenRows();
figs.forEach(f => { const im = f.querySelector('img'); if (im && !im.complete) im.addEventListener('load', queueFit); });
queueFit();
addEventListener('resize', fitAll); addEventListener('beforeprint', fitAll); addEventListener('afterprint', fitAll);
matchMedia('print').addEventListener?.('change', fitAll);
document.fonts?.ready.then(fitAll);

const pinned = [...document.querySelectorAll('.has-pins')];
const redraw = () => pinned.forEach(drawPins);
pinned.forEach(sec => sec.querySelectorAll('img').forEach(im => { im.loading = 'eager'; im.complete ? drawPins(sec) : im.addEventListener('load', () => drawPins(sec)); }));
addEventListener('resize', redraw); addEventListener('beforeprint', redraw); addEventListener('afterprint', redraw);
matchMedia('print').addEventListener?.('change', redraw);
document.fonts?.ready.then(redraw);

if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({block: 'center'});
}
