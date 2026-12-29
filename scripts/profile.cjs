const fs = require("fs"),
  read = (f) => fs.readFileSync(f, "utf8"),
  write = (f, s) => fs.writeFileSync(f, s);
const src = read("PROFILE.md"),
  wave = read("assets/yenqo-wave-top.svg");
// Run node scripts/profile.cjs from the repo root after editing PROFILE.md.
const md = [],
  bg = "#171819",
  o = "#ff713a",
  fg = "#f6f4ee",
  body = "#dededb",
  muted = "#b3b3b2",
  ink = "#191918";
const sections = src.split(/^### /m),
  intro = sections[0].split("\n")[2];
const plain = (t) =>
  t
    .replaceAll("**", "")
    .replace(/<[^>]+>/g, "")
    .trim();
const blocks = (i) =>
  sections[i]
    .trim()
    .split(/\n\n|<br>\n/)
    .map(plain);
const [act, win, pet] = blocks(2),
  [exp, first, job, second] = blocks(3),
  [edu, degree, study] = blocks(4);
const projects = [
  ...sections[1].matchAll(/<h3>(.*?)<\/h3>\n([\s\S]*?)<\/td>/g),
].map((m) => [plain(m[1]), ...m[2].trim().split("\n").map(plain)]);
const tools = [...sections[5].matchAll(/<strong>(.*?)<\/strong> · (.*)/g)];
let W, M, X, F, A, H, items;
function text(x, y, t, size = F, color = body, bold = 400, opts = "") {
  items.push(
    `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${bold}" ${opts}>${t}</text>`,
  );
}
function rect(x, y, w, h, c, r = 0) {
  items.push(
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`,
  );
}
function lines(
  x,
  y,
  t,
  width,
  size = F,
  c = body,
  b = 400,
  lh = Math.round(size * 1.43),
) {
  const len = (w) =>
    [...w].reduce(
      (s, l) =>
        s +
        (" iIl.,:!·|тгзГ()".includes(l)
          ? 0.32
          : "шщюфыжмШЩЮФЖМW".includes(l)
            ? 0.8
            : "ABCDEFGHIJKLMNOPQRSTUVWXYZАБВГДЕЗИКЛНОПРСТУХЦЧЭЯ".includes(l)
              ? 0.69
              : 0.556),
      0,
    ) *
    size *
    (b > 500 ? 1.05 : 1);
  let row = "";
  for (let word of t.split(" ")) {
    if (row && len(row + " " + word) > width) {
      text(x, y, row, size, c, b);
      y += lh;
      row = "";
    }
    row += (row ? " " : "") + word;
  }
  text(x, y, row, size, c, b);
  return y + lh;
}
function title(x, y, n, t, dark = false) {
  let c = dark ? ink : o;
  text(x, y - 2, "0" + n, M ? 14 : 16, c, 600, 'font-family="monospace"');
  text(
    x + (M ? 34 : 45),
    y,
    t,
    M ? 23 : 29,
    dark ? ink : fg,
    700,
    'letter-spacing="-.6"',
  );
}
function panel(id, alt, draw, href) {
  for (M of [false, true]) {
    W = M ? 400 : 880;
    X = M ? 22 : 36;
    F = M ? 17 : 18;
    items = [];
    H = 0;
    draw();
    write(
      "assets/profile/" + id + (M ? "-small" : "") + ".svg",
      `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Arial, sans-serif">
<title>${alt}</title>
<defs><clipPath id="page"><rect width="${W}" height="${H}" rx="16"/></clipPath></defs>
<g clip-path="url(#page)">
<rect width="${W}" height="${H}" fill="${id === "activity-orbit" ? o : bg}"/>
${items.join("\n")}
</g></svg>\n`,
    );
  }
  let img = `<picture>
  <source media="(max-width: 767px)" srcset="./assets/profile/${id}-small.svg">
  <img src="./assets/profile/${id}.svg" width="100%" alt="${alt}">
</picture>`;
  md.push(href ? '<a href="' + href + '">\n' + img + "\n</a>" : img);
}
panel("intro", "yenqo — Никита. " + intro, () => {
  const scale = M ? 0.52 : 0.74;
  items.push(
    `<g transform="translate(${M ? -11 : -10} 0) scale(${scale})">` +
      wave
        .slice(wave.indexOf("<defs>"), wave.indexOf("</svg>"))
        .replace(
          'id="wave"',
          M
            ? 'id="wave" transform="translate(177 42) scale(.62 .72)"'
            : 'id="wave"',
        )
        .replace('font-size="32"', 'font-size="' + (M ? 38 : 32) + '"') +
      "</g>",
  );
  H =
    lines(
      X,
      M ? 169 : 225,
      intro,
      W - X * 2,
      M ? 17 : 20,
      fg,
      400,
      M ? 25 : 29,
    ) + (M ? 4 : 9);
});
for (let i = 0; i < 2; i++) {
  const [name, ...data] = projects[i],
    tech = [
      ...sections[1].split("<td ")[i + 1].matchAll(/<code>(.*?)<\/code>/g),
    ].map((m) => m[1]);
  const desc = data.at(-2),
    file = i ? "online-school" : "legal-assistant",
    header = sections[1].split("\n")[0];
  panel(
    file,
    [!i ? header : "", name, ...data.slice(0, -1), tech.join(" · ")]
      .filter(Boolean)
      .join(" — "),
    () => {
      let y = !i ? (M ? 82 : 98) : M ? 22 : 36;
      if (!i) title(X, M ? 46 : 55, 1, header);
      const w = M ? 356 : 360,
        h = (w * 9) / 16;
      let tx = M ? X : 426,
        ty = M ? y + h + 36 : y + 19;
      text(tx, ty, name, M ? 21 : 25, fg, 700, 'letter-spacing="-.5"');
      if (!i) {
        text(tx, ty + (M ? 29 : 32), data[0], M ? 16 : 17, o, 700);
        ty += M ? 29 : 32;
      }
      let end = lines(
        tx,
        ty + 32,
        desc,
        M ? W - tx - X : W - tx - X - 18,
        F,
        body,
      );
      let px = tx;
      for (let label of tech) {
        let ww = label.length * (M ? 7.6 : 8.4) + 18;
        rect(px, end + 1, ww, 27, "#303133", 5);
        text(
          px + 9,
          end + 20,
          label,
          M ? 12.5 : 14,
          fg,
          400,
          'font-family="monospace"',
        );
        px += ww + 6;
      }
      H = Math.ceil(Math.max(end + 28, y + h) + (M ? 24 : 33));
      let py = M ? y : Math.round((H + y - 33 - h) / 2);
      items.push(
        `<clipPath id="shot"><rect x="${X}" y="${py}" width="${w}" height="${h}" rx="9"/></clipPath><image clip-path="url(#shot)" x="${X}" y="${py}" width="${w}" height="${h}" xlink:href="data:image/jpeg;base64,${fs.readFileSync("assets/" + file + ".jpg").toString("base64")}"/>`,
      );
    },
    i
      ? "./assets/online-school.jpg"
      : "https://github.com/yenqo/hack-change-psb",
  );
}
panel("activity-orbit", [act, win, pet].join(" — "), () => {
  title(X, M ? 46 : 54, 2, act, true);
  let y = lines(
    X,
    M ? 85 : 101,
    win,
    M ? 355 : 560,
    M ? 20 : 25,
    ink,
    700,
    M ? 25 : 31,
  );
  H = lines(X, y + 10, pet, M ? 355 : 540, F, ink) + (M ? 6 : 10);
  let k = M ? 0.25 : 1;
  items.push(
    `<g transform="translate(${M ? 340 : 744} ${M ? 42 : H / 2}) scale(${k})" stroke="${ink}" stroke-width="${M ? 3 : 1.5}" fill="none">`,
  );
  const count = 34;
  const period = 9;
  items.push(`<style>
@keyframes spin { to { transform: rotate(360deg) } }
@keyframes ripple {
  0%, 42%, 100% { stroke: ${ink} }
  12%, 30% { stroke: #74321f }
  21% { stroke: #ffe0a5 }
}
@media (prefers-reduced-motion: no-preference) {
  .orbit { transform-origin: 0 0; animation: spin 54s linear infinite }
  .orbit ellipse { animation: ripple ${period}s ease-in-out infinite }
}
</style>
<g class="orbit">`);
  for (let i = 0; i < count; i++) {
    const phase = i / count;
    const delay = ((phase - 1) * period).toFixed(3);
    items.push(
      `<ellipse cx="30" cy="0" rx="77" ry="42" transform="rotate(${(360 * phase).toFixed(3)})" style="animation-delay:${delay}s"/>`,
    );
  }
  items.push("</g></g>");
});
panel("path", [exp, first, job, second, edu, degree, study].join(" — "), () => {
  let tx = M ? X : 310,
    tw = W - tx - X;
  title(X, M ? 46 : 55, 3, exp);
  let y = M ? 84 : 52;
  for (let s of [first, second, degree]) {
    if (s === degree) {
      y += M ? 19 : 24;
      title(X, y, 4, edu);
      if (M) y += 38;
    }
    let [date, role] = s.split(" · ");
    text(tx, y, date, F, o, 700);
    y = lines(tx, y + 28, role, tw, M ? 18 : 20, fg, 700, M ? 24 : 27);
    if (s === first) y = lines(tx, y + 2, job, M ? tw : 450);
    if (s === degree) y = lines(tx, y + 5, study, tw);
    y += 17;
  }
  H = y - (M ? 10 : 6);
});
panel(
  "tech",
  "Технологии. " + tools.map(([, a, b]) => a + " · " + b).join(". "),
  () => {
    title(X, M ? 46 : 55, 5, "Технологии");
    let y = M ? 89 : 105;
    for (const [i, [, name, list]] of tools.entries()) {
      const icon = [
        "M3 3h18v18H3zM8 8h8v8H8zM8 0v3m8-3v3M8 21v3m8-3v3M0 8h3m-3 8h3m18-8h3m-3 8h3",
        "M7 5l-6 7 6 7m10-14 6 7-6 7M14 2l-4 20",
        "M1 3h22v18H1zM1 9h22M8 9v12",
        "M2 6q10-8 20 0v12q-10 8-20 0zM2 6q10 8 20 0M2 12q10 8 20 0",
        "M3 5l7 7-7 7m10 0h9",
      ][i];
      items.push(
        `<path transform="translate(${X} ${y - 18}) scale(.9)" d="${icon}" stroke="${o}" stroke-width="2" stroke-linejoin="round" fill="none"/>`,
      );
      text(X + 35, y, name, F, fg, 700);
      y =
        lines(
          M ? X + 35 : 388,
          M ? y + 25 : y,
          list,
          M ? 325 : 460,
          M ? 16 : 18,
          muted,
        ) + (M ? 16 : 19);
    }
    H = y - 6;
  },
);
md.push(src.slice(src.indexOf("<details>")).trim());
write("README.md", md.join("\n\n") + "\n");
