# PsykeFolio — map (token-optimized)

Angular 22.2 SPA, **standalone components + zoneless** (no NgModule, no zone.js), NO routing. Static CV/portfolio, one page, print-to-PDF oriented. Data hardcoded in TS (no backend/API/DB). Capacitor 8.5 (`webDir` `dist/psyke-folio`, appId `co.psyke`, `android/` gitignored). Deployed surge: psykefolio.surge.sh.

## Commands
- `npm start` = ng serve (Vite dev server)
- `npm run build` = ng build → `dist/psyke-folio` (application builder, prod default)
- `npm test` = ng test (Vitest + jsdom; `--watch=false` for CI)
- Node 26 (Angular 22 engines: ^22.22 || ^24.15 || >=26)

Budgets: initial 500kB warn/1MB err; **anyComponentStyle 2kB warn/4kB err** (component CSS >4kB FAILS build).
`outputPath: {base: "dist/psyke-folio", browser: ""}` → flattens output (index.html at root). Keep for Capacitor/surge.

## Flow
`main.ts` `bootstrapApplication(AppComponent, appConfig)`
`app.config.ts` → providers: `provideBrowserGlobalErrorListeners()`, `CardsService`, `PersonalDataService` (services are plain classes, NOT `providedIn`). Zoneless is the v22 default: no provider, no zone.js polyfill.
`AppComponent` (imports CVStatic) → `<cvstatic>` → `<cvstatic-header>` + `<cvstatic-stickybar>` + `<cvstatic-qrcode>` + `*ngFor` cards → `<personal-card>` → `<personal-card-info>`

All components standalone: `imports: [...]` lists directives/children/pipes explicitly; `styleUrl` for single css; header desktop/mobile keep `styleUrls` (shared css + own).
Imports are **relative** (`../../model/...`); `baseUrl` removed (TS 6 deprecates it).

## Files
- `app.component.*`: shell, template=`<cvstatic>`, `title` unused, empty css
- `app.config.ts`: root providers (bootstrap config)
- `app.component.spec.ts`: renders full tree, asserts name + first card
- `cvstatic/cvstatic.component.ts`: reads `CardsService.cards`
- `cvstatic-header.component.ts`: extracts `name`/`description` from PersonalDataService, rest→`personal_data`; `updated="23/10/2026"` HARDCODED
- `cvstatic-header.component.html`: desktop `d-none d-md-block` / mobile `d-md-none`
- `header-desktop` / `header-mobile`: img `assets/propic` (no ext), key/value lists
- `stickybar`: navbar, click→`scrollToCard()`; **skips index 0** (`*ngIf indice>0`). Scroll target = `rect.top + scrollY - nav.offsetHeight - 16`, `behavior:"smooth"`, clamped ≥0 (never `rect.top` alone). Spec: `cvstatic-stickybar.component.spec.ts`
- `qrcode`: footer + `assets/qrcoden.png`; `.printstack` hidden on screen, shown in `@media print`
- `personal-card`: title (`legend`) + info; DOM id `card-<title spaces→->`
- `personal-card-info`: CORE render, `ngSwitch` on `type`, skill bars
- `services/cards.service.ts`: `_cards:Card[]` = all content
- `services/personal-data.service.ts`: header bio (name, description, birth, residence) + CRUD
- `model/*`: `Personal`(iface), `PersonalData`(wrapper+sentinels), `Card`, `StringConstant`(long texts)
- `pipe/markdown.pipe.ts`: markdown→HTML (via `[innerHtml]`); spec
- `pipe/levels.pipe.ts`: 0/25/50/75/100 → label; spec
- `styles.css`: CSS vars, text utilities, page-break, print; remote Fira Code `@import`
- `assets`: `propic`(no ext), `qrcoden.png`(used), `qrcode.png`(unused)
- Removed in v22 port: `app.module.ts`, `polyfills.ts`, `test.ts`, `karma.conf.js`, `src/environments/*`

## Model
```ts
Personal { key, value, type?, halfcolumn?, others_label?, others? }
```
`PersonalData = { personal }` + sentinels: `H_SEP`→`<hr>`, `PBREAK`→page-break, `EMPTY`→halfcolumn empty cell.

`type` values (rendered in personal-card-info.html):
- `label`: centered separator, shows `value` only
- `range`: gradient box (`.rangebox`), key left, value markdown; if `others` → title + `<ul>` (label = `others_label`)
- `skill`: value 0..4 → pct=`25*value` → bar `generateLinear()` + `level` pipe
- `hobby`: markdown + ✓ (css `:before`)
- `link`/`email`/`tel`: `<a href https://|mailto:|tel: value>`
- default/absent: plain markdown

`others[0]` overrides link/email/tel display label.

## Edit recipes
1. bio/name/desc → `personal-data.service.ts` (header keys = `name`, `description`)
2. long texts → `model/string.constants.model.ts` (`StringConstant.*`)
3. cards/items → `cards.service.ts`: `new Card("Title","fa fa-icon",[PersonalData...])`
4. `updated` date → `cvstatic-header.component.ts`
5. icons → ForkAwesome `fa fa-*` (Card arg2 / stickybar template)
6. colors → `styles.css` `*{}` vars: `--bg-color`, `--fg-color`, `--secondary-color`, `--secondary-light-color`, `--secondary-dark-color`
7. header layout → `cvstatic-header.component.css` (+ desktop/mobile css)
8. page breaks → `cvstatic.component.html` + `.page-break-*` in styles.css
9. photo → `assets/propic` (keep name) or update 2 templates
10. QR/URL → `cvstatic.qrcode.component.html`
11. new component → standalone, add to parent `imports` (no NgModule)

## Add card
Append `new Card(title, icon, [..])` to `_cards`. Auto: shows in page + stickybar (skips idx0); id=`card-<title dashes>`; scroll offset 100px. **Duplicate titles break nav** (dup id).

## Add type
3 edits: left key `ngSwitch` + right value `ngSwitch` (personal-card-info.html) + css (mind 4kb budget). Reuse `percentinfo()`/`generateLinear()`/`level` for bars.

## Pipes
- `markdown`: ONLY `[t](url)`, `*em*`, `**strong**`. No escaping/headings/lists/code. Injected via `[innerHtml]` (Angular sanitizes).
- `level`: 0 `Infomative`(typo), 25 `Basse`, 50 `Discrete`, 75 `Buone`, else `Ottime`. Input = pct (`25*score`).

## Styling utils (styles.css)
Fira Code CDN (`.codecustom`); `.text-border`, `.text-border-light`, `.text-blur`, `.text-blur-more`, `.blurbox`, `.really-small`, `.mtooltip`/`.mtooltiptext`, `.buildedemp`, `.page-break-after-always`/`-before-always`/`-inside-always`, `.noprint`. `print-color-adjust: exact`; `@media print { @page{margin:0} body{margin:1.6cm} }`. Bootstrap 5.3.8 + ForkAwesome loaded via `angular.json` styles.

## Print
Stickybar `.noprint` hidden; qrcode `.printstack` only in print; each card `.page-break-after-always` (except last). Chrome print: enable backgrounds. Verified: headless print → 13 pages.

## Gotchas
- `CardsService` setter recursive (`this.cards=cards`) → use `this._cards`; setter currently unused
- `PersonalDataService.removePersonal`: `filter()` not reassigned → no-op
- `personal_data` getter rebuilds via `buildFromPersonalData` → **drops `type`/`halfcolumn`/`others`/`others_label`**
- stickybar `scrollToCard`: `new Promise(()=>{scrollTo(0,0);setTimeout(..900)})` executor runs sync, promise never resolves (works, weird)
- navbar brand `href=""` reloads page
- `personal-card-info` right col has `col-md-9` + `col-md-{8|9}` (duplicate, last wins)
- `AppComponent.title` unused; `app.component.css` empty media queries
- `assets/propic` has no extension → dev server sends no Content-Type (browser sniffs); rename to `propic.png` + 2 templates if it ever fails

## Commit checklist
1. `npm run build` (strict templates + css budget)
2. `npm test -- --watch=false`
3. screen desktop+mobile + print preview
4. update `updated` if content changed
5. don't commit `dist/`, `node_modules/`, `android/`
