# PsykeFolio — map (token-optimized)

Angular 22.2 SPA, **standalone components + zoneless** (no NgModule, no zone.js), NO routing. Static CV/portfolio, one page, print-to-PDF oriented. Data hardcoded in TS (no backend/API/DB). Capacitor 8.5 (`webDir` `dist/psyke-folio`, appId `co.psyke`, `android/` gitignored). Deployed surge: psykefolio.surge.sh.
Visual identity: **light modern** (indigo accent `#5566c9`, soft surfaces, system fonts). No external font/CDN.

## Commands
- `npm start` = ng serve (Vite dev server)
- `npm run build` = ng build → `dist/psyke-folio` (application builder, prod default)
- `npm test` = ng test (Vitest + jsdom; `--watch=false` for CI)
- Node 26 (Angular 22 engines: ^22.22 || ^24.15 || >=26)

Budgets: initial 500kB warn/1MB err; **anyComponentStyle 2kB warn/4kB err** (component CSS >4kB FAILS build).
`outputPath: {base: "dist/psyke-folio", browser: ""}` → flattens output (index.html at root). Keep for Capacitor/surge.
`angular.json` styles order: **bootstrap → @tabler/icons-webfont → src/styles.css** (global tokens override Bootstrap `--bs-*` vars).

## Flow
`main.ts` `bootstrapApplication(AppComponent, appConfig)`
`app.config.ts` → providers: `provideBrowserGlobalErrorListeners()`, `CardsService`, `PersonalDataService`, `SearchService` (plain classes, NOT `providedIn`). Zoneless is the v22 default: no provider, no zone.js polyfill.
`AppComponent` (imports CVStatic) → `<cvstatic>` → `<cvstatic-header>` + `<cvstatic-stickybar>` + `<cvstatic-qrcode>` + `<main class="cards">` `*ngFor` → `<personal-card>` → `<personal-card-info>`

All components standalone: `imports: [...]` lists directives/children/pipes explicitly; `styleUrl` for single css.
Imports are **relative** (`../../model/...`); `baseUrl` removed (TS 6 deprecates it).

## Files
- `app.component.*`: shell, template=`<cvstatic>`, `title` unused, empty css
- `app.config.ts`: root providers (bootstrap config)
- `app.component.spec.ts`: renders full tree, asserts name + first card (provides CardsService, PersonalDataService, SearchService)
- `cvstatic/cvstatic.component.ts`: reads `CardsService.cards`, injects `SearchService`
- `cvstatic-header.component.*`: **single responsive hero** (photo + name + description + facts grid); extracts `name`/`description` from PersonalDataService, rest→`personal_data`; `updated="23/10/2026"` HARDCODED. (desktop/mobile subcomponents removed)
- `stickybar`: pill navbar, glass surface, `nav.cv-nav`; click→`scrollToCard()`; **skips index 0** (`*ngIf indice>0`); brand "CV"→`scrollToTop()`. Scroll target = `rect.top + scrollY - (nav.offsetHeight + 16)`, `behavior:"smooth"` (auto if `prefers-reduced-motion`), clamped ≥0. `cardId(card)` = `card-<title spaces→->` (shared with personal-card + observer). Active item = `activeId` signal from IntersectionObserver (`rootMargin:"-100px 0px -60% 0px"`, **card whose top is closest to the observer line wins** — required because `.cards` is 2-column so several cards share a row; setup deferred in `queueMicrotask`, skipped if IO undefined). Also hosts the **search bar** (see Search). Spec: `cvstatic-stickybar.component.spec.ts` (12 tests)
- `qrcode`: footer + `assets/qrcoden.png`; `.printstack` hidden on screen, shown in `@media print` (page 1, centered vertical card: `.qr-img` 7rem, `.qr-text` .8125rem)
- `personal-card`: `<section class="section-card" id=cardId>` + icon badge header (`h2.section-title`); `host` binding `[class.no-print-break]="!card.printBreakAfter"`; passes `[cardTitle]` + `[columns]` to info
- `personal-card-info`: CORE render, `ngSwitch` on `type`, `.info-row` grid (key/value), `.row-label`/`.row-chip` full-width, `.row-sep` hairline, skill bars; inputs `personalData`, `cardTitle`, `columns`; injects `SearchService` (row filtering)
- `services/cards.service.ts`: `_cards:Card[]` = all content
- `services/personal-data.service.ts`: header bio (name, description, birth, residence) + CRUD
- `services/search.service.ts`: query signal + `isActive` (≥2 chars) + `matchCount` + `matches/rowVisible/cardVisible`; accent-insensitive (`NFD` + `\p{Diacritic}`)
- `model/*`: `Personal`(iface), `PersonalData`(wrapper+sentinels), `Card`, `StringConstant`(long texts)
- `pipe/markdown.pipe.ts`: markdown→HTML (via `[innerHtml]`); spec
- `pipe/highlight.pipe.ts`: wraps query matches in `<mark>`; applied **before** `markdown`; skips URLs of `[label](url)`; spec
- `pipe/levels.pipe.ts`: 0/25/50/75/100 → label; spec
- `styles.css`: design tokens (`:root`), base typography, utilities, tooltip, search UI, print-only skill layout, page-break, print
- `index.html`: `lang="it"`, title "Davide Galati — CV", meta description, `theme-color #5566c9`
- `assets`: `propic`(no ext), `qrcoden.png`(used), `qrcode.png`(unused)
- Removed in v22 port: `app.module.ts`, `polyfills.ts`, `test.ts`, `karma.conf.js`, `src/environments/*`

## Model
```ts
Personal { key, value, type?, halfcolumn?, others_label?, others? }
Card(title, icon, personal_data, printColumns=1, printBreakAfter=true)
```
`PersonalData = { personal }` + sentinels: `H_SEP`→`<hr>`, `PBREAK`→page-break, `EMPTY`→halfcolumn empty cell. **No card uses `PBREAK` anymore** (renderer still supports it).

`type` values (rendered in personal-card-info.html):
- `label`: full-width uppercase header (`.value-label`), key cell hidden
- `range`: key = `.year-range` pill; value markdown; if `others` → label (`others_label`) + `<ul class="activity-list">` (dot bullets via `::before`)
- `skill`: key = name; value = `.skill-track` bar (`background-size: var(--level)` set via `[style.--level]="percentinfo(v)+'%'"`) + `.skill-ring` (print-only donut, conic-gradient + radial mask) + `level` pipe label. `generateLinear()` removed
- `hobby`: full-width `.chip` + ✓ (`::before`)
- `link`/`email`/`tel`: `<a href https://|mailto:|tel: value>`
- default/absent: plain markdown

`others[0]` overrides link/email/tel display label. `halfcolumn` → `.info-row.half` (2 per row ≥36rem, stacked below).

## Search
- UI: second row inside `nav.cv-nav` (`cvstatic-stickybar.component.html`): `.cv-search` + `#searchBox` input + clear button + `.cv-search-count` ("N risultati"); `/` focuses, `Esc` clears (`(document:keydown)` → `onKeydown`)
- `SearchService.query()` is read by templates directly (`[value]`, `|highlight:search.query()`), so it works zoneless
- Cards are hidden with `[class.is-filtered-out]` (`display:none`) — **NOT `*ngIf`**: keeps DOM nodes stable for IntersectionObserver and avoids re-creating components while typing
- Rows filtered via `search.rowVisible(data, cardTitle)`; if the card title matches, all its rows stay visible
- `matchCount` counts card-title hits + matching rows (sentinels excluded); `.no-results` block shows when 0
- Styling lives in `styles.css` prefixed by `cvstatic-stickybar` (component CSS budget)

## Edit recipes
1. bio/name/desc → `personal-data.service.ts` (header keys = `name`, `description`)
2. long texts → `model/string.constants.model.ts` (`StringConstant.*`)
3. cards/items → `cards.service.ts`: `new Card("Title","ti ti-icon",[PersonalData...])`
4. `updated` date → `cvstatic-header.component.ts`
5. icons → Tabler Icons 3.56.0 `ti ti-*` (Card arg2 / nav icon span)
6. colors/radii/shadows/fonts → `styles.css` `:root` tokens: `--bg-color`, `--surface`, `--surface-muted`, `--fg-color`, `--muted-color`, `--secondary-color`, `--secondary-light-color`, `--secondary-dark-color`, `--border-color`, `--radius-*`, `--shadow-*`, `--font-sans`, `--font-mono`
7. header layout → `cvstatic-header.component.css`
8. page breaks → `Card.printBreakAfter` (data) + `cvstatic.component.css` (`@media print` on `.cards > *`)
9. print columns → `Card.printColumns` (3rd ctor arg `4`) + print rules in `styles.css` (`personal-card-info .info.multi-column`)
10. photo → `assets/propic` (keep name) or update `cvstatic-header.component.html`
11. QR/URL → `cvstatic.qrcode.component.html`
12. new component → standalone, add to parent `imports` (no NgModule)

## Add card
Append `new Card(title, icon, [..])` to `_cards`. Auto: shows in page + stickybar (skips idx0); id=`card-<title dashes>`; scroll offset = nav height + 16px; active highlight via IntersectionObserver. **Duplicate titles break nav + ids**.
Print: every card forces `break-after:page`; pass `printBreakAfter=false` for small cards that should share the page with the next one.

## Add type
3 edits: left key `ngSwitch` + right value `ngSwitch` (personal-card-info.html) + css (mind 4kb budget). Reuse `percentinfo()`/`level` for bars, `[style.--level]` for fills.

## Pipes
- `markdown`: ONLY `[t](url)`, `*em*`, `**strong**`. No escaping/headings/lists/code. Injected via `[innerHtml]` (Angular sanitizes). Emits `class="buildedemp"` (styled globally in styles.css).
- `highlight`: pure, needs the query as arg; `<2` chars → unchanged. Run **before** `markdown`. Leaves `(url)` parts alone.
- `level`: 0 `Infomative`(typo), 25 `Basse`, 50 `Discrete`, 75 `Buone`, else `Ottime`. Input = pct (`25*score`).

## Styling utils (styles.css)
Tokens + base (body bg/fg, links, `:focus-visible`, `mark`, custom scrollbar). Utilities: `.section-card` (surface+border+radius+shadow, hover lift), `.section-title`, `.icon-badge`, `.year-range`, `.chip`, `.muted-label`, `.text-xs`, `.codecustom` (mono), `.buildedemp`, `.navtip`/`.navtip-bubble` (tooltip, CSS-only hover/focus-within), `.page-break-*`, `.noprint`, `.cv-search*` (scoped by `cvstatic-stickybar`). `print-color-adjust: exact`; `@media print { @page{size:A4 portrait; margin:0} body{margin:1.6cm} }`. Removed: Fira Code CDN import, `.text-blur*`, `.text-border*`, `.blurbox`, `.really-small`, `.mtooltip*`.

## Print
Stickybar `.noprint` (`display:none`); qrcode `.printstack` only in print (page 1, after hero, `margin-top:20.75rem` → QR top 560px, just below A4 mid); `.cards > *` → `break-after:page` (last + `.no-print-break` excluded); `.section-card` print `margin-top:.75rem` (12px gap between stacked sections); hero compacted (smaller photo/name).
**Verified: headless Chrome print → 7 pages** (A4). Layout: 1 hero + QR · 2 contatti · 3 istruzione (single page) · 4 esperienze · 5 altre esperienze IT · 6 competenze linguistiche + skills · 7 altre competenze digitali + hobby.
Skills card prints as **3 CSS columns** (`printColumns=3`), compact rows `name … ring + label`, bars hidden; rings = `conic-gradient(from -90deg, --secondary-color var(--level), --border-color 0)` + radial-gradient mask (14px). `mark` is neutralised in print. Chrome print: enable backgrounds.

## Gotchas
- `.cards` uses `column-count:2` (masonry-ish) ≥1200px; **in print must be `column-count:auto`** — a 1-column multicol container still fragments and silently cancels `break-after:page`
- Cards are unequal heights: grid would leave gaps, columns avoid them; reading order is column-major → nav highlight must use "closest to observer line", not "first intersecting"
- IntersectionObserver in `ngOnInit` sees no cards (siblings not yet in DOM) → must defer (`queueMicrotask`)
- `[style.--level]` / `[style.--cols]` are required for custom-property bindings (not `[ngStyle]`)
- Services with constructor deps need `@Injectable()` (only `SearchService` has one)
- `[innerHtml]` content is NOT component-scoped → `mark` styling must be global (`styles.css`)
- Component CSS budget is 2kB: search UI and the print multi-column block live in `styles.css` scoped by tag (`cvstatic-stickybar`, `personal-card-info`)
- `CardsService` setter recursive (`this.cards=cards`) → use `this._cards`; setter currently unused
- `PersonalDataService.removePersonal`: `filter()` not reassigned → no-op
- `personal_data` getter rebuilds via `buildFromPersonalData` → **drops `type`/`halfcolumn`/`others`/`others_label`**
- `AppComponent.title` unused; `app.component.css` empty media queries
- `assets/propic` has no extension → dev server sends no Content-Type (browser sniffs); rename to `propic.png` + 1 template if it ever fails
- Shell guard: `$()` in command args blocked; CDP scripts must live in the project temp dir

## Commit checklist
1. `npm run build` (strict templates + css budget)
2. `npm test -- --watch=false`
3. screen desktop+mobile + print preview
4. update `updated` if content changed
5. don't commit `dist/`, `node_modules/`, `android/`

## Aggiornamenti 2026-12-12
- Formattazione: applicate le regole 8–9 di `/home/psykedady/Sviluppo/PsykeVerse/AGENTS.md` ai file modificati: due spazi, CSS con una dichiarazione per riga, template e TypeScript leggibili su più righe. `.editorconfig` ora imposta due spazi.
- Icone: Tabler Icons webfont 3.56.0 sostituisce Fork Awesome. `Personal` include `icon?` e `iconSrc?`; le icone dei siti sono nei titoli, sopra i link. Logo P/v in `src/assets/psykeverse.svg`, reso con maschera CSS e `currentColor`.
- Contatti: sezione Siti, ordine PsykeVerse, GitHub, Telegram, Twitter. Categoria AWS: Cloud.
- Deploy: `.github/workflows/deploy-surge.yml`, push su main o avvio manuale; Node `.nvmrc`, build e Surge su psykefolio.surge.sh; necessario secret SURGE_TOKEN.
- Correzione hobby responsive: il contenuto Markdown è dentro `.hobby-text`, unico elemento flex oltre al segno di spunta; link e testo mantengono il flusso inline. Spunta non comprimibile, testo a capo, chip con raggio 1rem per evitare forme ovali su più righe. Build verificata; restano warning budget bundle e CSS componente.
