// Section « Avant, après » : un tableau par appareil, tout visible (TC1a).
(() => {
  const ETATS = {
    actif: ["Actif", "green"], demande: ["À la demande", "blue"], moitie: ["À moitié", "orange"],
    attente: ["Pas en place", "orange"], retire: ["Retiré", "red"],
  };
  const e = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const etat = o => `<span class="etiquette"><i style="background:var(--${ETATS[o.etat][1]})"></i>${ETATS[o.etat][0]}</span>`;
  for (const [src, noms] of Object.entries(SOURCES)) for (const o of OPTIS) if (noms.includes(o.r)) o.src = src;
  for (const o of OPTIS) o.g = o.g.replace(/ (?=[%WMs])/g, "\u00a0");

  const STYLES = {
    a: app => `<h3 class="opti-app">${app}</h3><div class="opti-carte opti-large"><table><thead><tr><th>Réglage</th><th>Avant</th><th>Après</th><th>Gain</th><th>Fait par</th><th>Aujourd'hui</th></tr></thead><tbody>${OPTIS.filter(o => o.app === app).map(o => `<tr>
      <td><b>${e(o.r)}</b><small>${e(o.m)}</small>${o.note ? `<small>${e(o.note)}</small>` : ""}<small>Source : ${e(o.src || "?")}</small></td>
      <td>${e(o.av)}</td><td>${e(o.ap)}</td><td><b>${e(o.g)}</b></td><td>${o.par}</td><td>${etat(o)}</td></tr>`).join("")}</tbody></table></div>`,
  };

  const css = document.createElement("style");
  css.textContent = `
.opti-app { font-size: 22px; font-weight: 700; letter-spacing: -.02em; margin: 32px 0 10px; }
.opti-carte { background: var(--cell); border-radius: var(--r-card); box-shadow: var(--shadow); padding: 4px 16px; }
.opti-carte small { display: block; font-size: 13px; line-height: 1.35; color: var(--label2); font-weight: 400; }
.opti-carte b { font-weight: 600; }
.opti-carte .etiquette { white-space: nowrap; }
.opti-large table { width: 100%; border-collapse: collapse; font-size: 15px; font-variant-numeric: tabular-nums; }
.opti-large th { text-align: left; font-size: 13px; font-weight: 500; color: var(--label2); padding: 10px 12px 8px 0; }
.opti-large td { vertical-align: top; padding: 11px 12px 11px 0; border-top: .5px solid var(--sep); }
.opti-large td:first-child { width: 40%; }
@media (max-width: 720px) {
  .opti-large thead { display: none; }
  .opti-large tr { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 11px 0; border-top: .5px solid var(--sep); }
  .opti-large tr:first-child { border-top: 0; }
  .opti-large td { border: 0; padding: 0 8px 4px 0; }
  .opti-large td:first-child { width: auto; grid-column: 1 / -1; }
  .opti-large td:empty { display: none; }
}`;
  document.head.append(css);

  window.dessinerTableaux = style => {
    const s = document.createElement("section");
    s.className = "section bande";
    s.id = "avant-apres";
    s.innerHTML = `<div class="wrap"><p class="eyebrow">Les optimisations</p><h2>Avant, après</h2>
      <p class="intro">Chaque chiffre a été mesuré. « Pas mesuré » veut dire qu'on ne sait pas. Les essais ratés sont là aussi.</p>${[...new Set(OPTIS.map(o => o.app))].map(STYLES[style]).join("")}</div>`;
    document.querySelector("main").append(s);
  };
})();
