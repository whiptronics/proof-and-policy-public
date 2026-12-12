# Changelog

## 0.6.6: DABS's FY2026 report, and fixes from a press-readiness review (2026-12-11)

Prepared by Claude; not reviewed by a person. Data values were added (DABS's FY2026 annual report), two robustness
bounds moved by about $0.1M, and some wording changed. The headline figures did not change.

- **DABS's FY2026 annual report is in the dataset** (the maintainer, on a press-readiness review of the website:
  "Yes, start fixes"). 35 values from its income statement (p. 31), five-year summary (p. 33, the FY2026 column only)
  and operations summary, entered manually by the AI assistant and not reviewed by a person. Its earlier years'
  columns were not entered: as the newest edition they would replace earlier figures, and the report misprints
  FY2023's school-meals transfer as FY2022's.
  - The headline stays on FY2025, the latest year the state's audited accounts can check; the audited FY2026 accounts
    are not published yet. The scenario tool opens on the latest year with audited figures and offers FY2026 with a
    caution note. The two-minute case and Public Funding say what FY2026 shows: sales of $545.4M (1.1% below FY2025),
    $93.0M for the General Fund and $56.1M for school meals.
  - Page 19 prints the on-premise and off-premise shares the other way round from every earlier report (off-premise
    22%). Both are recorded as an unresolved conflict, and the households' share stays FY2025's 82%.
  - FY2026's gross margin, 45.3%, is the lowest DABS has reported. It replaces FY2021's as the low end of the worked
    example's margin range, so the robustness bounds that use it move by about $0.1M (the ceiling case is now
    −$6.2M, was −$6.3M).
- **The two-minute case's "What the figures assume"** lists only the inputs both designs share, without the October
  worked example's sensitivity column (its −$16.0M to −$5.0M) and the five inputs only that example uses.
- **Fixes from the same review** (the maintainer: "Yes, do 5–15"). No figure changed.
  - Start here says the maintainer supports the change and that the research reports the results that hurt the case
    along with the ones that help, instead of "it does not campaign for one". Its tagline and research card say what
    grocery wine would cost or save the state, instead of "protecting state revenue" and "keep Utah's revenue whole".
  - The peer-reviewed Tennessee study is cited as partly funded by FMI, the food retailers' trade association, as its
    funding statement says.
  - "Transcribed by hand" now says the values were entered manually by the AI assistant, on every page, legend and
    note.
  - The $10 bottle's $2.96 is labeled "school meals, other transfers and non-operating items such as depreciation".
  - The two grocery counts are explained where each appears: 459 SNAP-authorized food stores for distances, 411 Census
    grocery establishments for license fees. The distances assume every store would sell wine.
  - The change matrix adds M18, an open federal antitrust question: whether a grocer price the commission fixes meets
    the active-supervision test of *Midcal* (1980). Design B now leaves three legal questions open, not two.
  - The two-minute case's same-shelf-price bars use the headline's 90% DABS price, not 80%.
  - The framework and Five designs pages name the four alternatives to today.
  - The Tennessee example is labeled a descriptive example and points to its list of missing data, instead of
    "incomplete".

## 0.6.5: Light by default, and a first visit that makes sense faster (2026-12-02)

Prepared by Claude; not reviewed by a person. No data value, figure or finding changed; some wording did.

- **Light is the default appearance** (the maintainer: "on the top of the list to be default to light mode").
  Settings → Appearance lists Light first, and a reader who has chosen nothing gets Light whatever the device's
  setting; before, the default was Match my device, so a phone or computer in dark mode opened the site dark. Match my
  device is still a choice, now saved like the others. Readers who had chosen Match my device before get Light and
  the hint, and must choose it again: that choice used to be saved as no key at all.
- **A first-visit hint** (the maintainer: "the first time you open up the app have a little notification display
  for 5 seconds then fade out for an additional 5 seconds that you can change the color scheme"). Under the gear:
  "Prefer dark? Change the color scheme here, in Settings." It shows once per browser, never takes a click or tap,
  and is not printed. Where the browser blocks storage it never shows, because it could not be remembered.
- **A first visit makes sense faster** (the maintainer, on the top five findings of a first-visit audit of
  proofandpolicy.us: "Yes, fix them"). No figure changed.
  - Start here opens on its question. The header drops the release line when the host has a footer that carries it
    (the website's does), and the website shows no intro above Start here, so on a 375 px phone the question starts
    at 321 px instead of 927 px and both buttons are on the first screen. The buttons now sit above the longer lede.
  - The website's call to contact legislators moves from above the question to after section H, through a new
    `startAction` slot in `App`, so a visitor learns what the vote is about first.
  - The browser tab keeps "Wine in Utah Grocery Stores" on Start here (it used to switch to "Start here" as the page
    loaded), and the website's other pages open with "Independent research on wine in Utah grocery stores."
  - The way home: the title links to Start here, Start here is the first page of The Proposal, and The Proposal's tab
    opens it.
  - One name per page. Start here's links use each page's own name (Two-minute case, Same shelf price, Proposed
    framework, What happened elsewhere, Public health & safeguards, Five designs compared, Definitions & methods)
    instead of "Utah briefing", "Explore the Numbers", "The design model" and the like.
  - The two-minute case ends where it says: after "What the research shows" (about 590 words), a note says "That's the
    two-minute case" and points onward; the detail behind each figure follows unchanged. Before, nothing marked the
    end of a 3,851-word page.
- **Smaller first-visit fixes from the same audit** (the maintainer: "Yes, add them"). No figure changed.
  - Dates read in words ("law as of October 6, 2026") in the header, Start here, the two-minute case, Proposed
    changes and the save bar, through a new `longDate` in `lib/format.ts`. Downloads and data files keep ISO dates.
  - Opening Public Funding no longer writes the default scenario into the address: it stays `?v=funding` until a
    setting changes, and `fs=` goes again when every setting is back at its default. A link copied from the address
    bar on arrival is now the short one.
  - The Settings note says the website's text versions of pages are always Light (its prerender now makes them so).

## 0.6.4: charts say what is under the pointer, a Crimson appearance, copy fixes (2026-11-22)

Prepared by Claude; not reviewed by a person. No data value, figure or finding changed; some wording did.

- **Every chart says what is under the pointer** (the maintainer: "hovering your mouse over areas of graphs should
  tell you information. For example, this graph does not tell you which states are which."). Pointing at a bar, a
  point, a year on a line chart, a state on the map, a waterfall step, a timeline mark or a grid cell shows a small
  box with its name and value, in the same words and number format as that chart's "Show the numbers" table: one
  function builds the table's row and the box's text. On a touch screen a tap shows it and a tap elsewhere closes it.
  The pointer can move onto the box without losing it, Escape closes it, and it stays until the pointer leaves. It
  sits beside, above or below what it describes, never over it, and inside the screen down to 320 px and with
  doubled text, where a box taller than the room scrolls. Keyboard and screen-reader users keep the tables; the box
  adds no tab stop. The vector (SVG) chart download carries each mark's text as its title. The Same shelf price and
  Five designs tables, and their CSV downloads, have headings in words with their units ("State liquor store (% of
  Utahns)") instead of machine column names, so their boxes and text versions read in words too.
- **A Crimson appearance** (the maintainer: "also add in a crimson color scheme like our "honor" color scheme from
  mixology by whip"). Settings → Appearance adds Crimson: the near-black and warm white of Mixology by Whip's Honor
  colors, with a flare red for links, focus and the chosen option. Chart colors are Dark's, because captions name
  them. Every color pair the tests measure passes in Crimson as in Light and Dark.
- **Settings gives focus back at once** (the maintainer: "fix the Settings focus delay"). Closing the dialog returns
  focus to the gear immediately; before, Chrome took 150-500 ms, and in a background tab focus stayed inside the
  closed dialog.
- **Copy fixes from a read of every text page** (the maintainer, on the review's findings: "Yes, into 0.6.4").
  Template faults: "a" before numbers said with a vowel ("an 8.9%", "an 11.1%"), "A everyday table bottle", a
  doubled period in eight chart captions, raw coded law values ("5.0% ABV" for "5.0pct abv", "$13.10" for
  "usd 13.10") and a raw unit id, a negative zero ("−0.0¢"), nested brackets, and the Utah page's corrections, whose
  dates printed as empty brackets because a bare `on:` key in YAML reads as the boolean true. The scenario page sent
  one missing input to the wrong section. British spellings (realise, labelling, relabelling) are American now, and
  about thirty sentences are plainer. Out-of-date text: package agencies' pay "was not read" (the FY27 grid is), the
  statute copies "are not yet saved" (both versions are), and safeguards' price point described the grocer-set-price
  case without saying so. The Utah page's 51 state stores is dated (June 30, 2025, FY2025 annual report) beside the
  store locator's 52 in November 2026. Negative numbers print with a minus sign, and apostrophes are straight where
  six pages mixed curly ones in. The website's build now fails on these patterns in its text pages.

## 0.6.3: the funding chart's labels fit (2026-11-22)

One chart's layout. Prepared by Claude; not reviewed by a person. No data, figure or wording changed.

- **Where the money goes: the six-destinations chart's labels fit** (the maintainer: "fix the clipped labels on the
  funding chart"). At desktop width four labels started left of the chart and two were cut short with "…". The
  labels now use the same layout as the Briefing charts: the full name, wrapped onto a second or third line where
  needed, at the fixed 13 px row-label size, with the amounts at the bar-value size. Checked at 320, 375, 561, 579,
  657 and 1169 px chart widths with normal and doubled text: every label inside the chart, none overlapping
  another or a bar. No figure or wording changed.

## 0.6.2: new color scheme and a Settings menu (2026-11-21)

At the maintainer's request ("I would like the color scheme to be updated, and give options in a settings section in
the top right like we do for all of our other sites"). Prepared by Claude; not reviewed by a person. Colors only:
no page's layout or figures changed, and the only wording changed is the color names in chart captions.

- **New color scheme** from the public-value mockup (devplan `05_visual_mockup`): cream page, white cards with a soft
  shadow, ink text, teal links and accents, rust as the second series. Dark is built from the mockup's navy
  sections, with teal and mint accents. Every token has a value in both, including the chart series, map, beverage,
  waterfall, coverage-state and gain/loss tokens. The six chart series stay apart under red-green color blindness
  (smallest OKLab distance: 0.061 light, 0.030 dark, up from 0.015).
- **Settings** (a gear at the top right of the header): Appearance is Match my device (the default, as before),
  Light or Dark. A choice other than Match my device is kept in this browser under `alcohol-dashboard.theme.v1`,
  next to the saved-analysis keys, and applied before the first paint by `web/public/theme.js`, a same-origin
  file, so the site's script policy is unchanged. The dialog works by keyboard: Escape closes it, focus starts on
  the chosen option and returns to the gear. The `/read/` text pages carry no script, so they follow the device.
- **Chart captions name the new colors.** Captions, legends and text alternatives (24 lines in six files) said "blue",
  "orange", "green" or "brown" for colors the new palette changed. They now say teal, red, blue or purple, and the
  state's sales tax and the wholesaler's margin got shades that keep "teal is the state" and "orange shades are the
  sellers' margins" true. A test checks that each named color holds in both appearances.
- **Contrast fixes found on the way:** control borders (`--line-strong`, 2.7:1) and warning text (`--warn-line`,
  3.6:1) were below WCAG's minimums in light, the coverage "◧" cell's ink was 2.6:1 in light and 3.7:1 in dark,
  and the "!" and "L" cells drew white ink on light cells in dark. All now pass.
- **Tests:** `web/src/lib/theme.test.ts` (12 tests) checks every token in every appearance, that the two copies
  of the dark tokens match, 70 text and mark contrast pairs in each appearance (composited where a fill is
  translucent), the series' separation, the colors the captions name, the theme-color values and the before-paint
  script. No model or data
  changed.

## 0.6.1: five public-value comparators on the Public Funding page (2026-11-21)

Devplan item PPF-404, at the maintainer's direction ("Yes, add them"). Prepared by Claude; not reviewed by a person.

- **Public Funding, public-value scale.** Five new rows, each read from a newly pinned file and checked against its
  printed words. The full cost of one school lunch ($5.55: USDA's School Nutrition and Meal Cost Study, national,
  school year 2014-15, weighted by lunches, not adjusted for inflation) and a Utah teacher's average total
  compensation in FY2025 ($116,031.57 over 25,773 teachers, Transparent Utah's dashboard, whose mean the script
  reproduces; benefits included, with teaching pay and USBE's salary-only average in the note) replace the two rows
  that said "Not available". New: the teaching supplies money for one K-6 classroom teacher ($500 a year, Utah Code
  53F-2-527(2); $250 for grades 7-12), one Highway Patrol trooper's ongoing yearly cost ($135,300, the patrol's 2022
  estimate) and one new district elementary school ($31M, the middle of three in USBE's 2023 and 2024 capital outlay
  reports). The school is a one-time cost, so the page reads it as one school every so many years.
- **New pinned sources:** `usda_school_meal_costs`, `usbe_educator_salaries`, `utah_auditor_teacher_pay` (the
  dashboard's CSV, imported by hand; it names individual teachers, so the raw file is not redistributed),
  `utah_code_teacher_supplies`, `utah_uhp_position_costs` and `usbe_capital_outlay` (two reports): 7 assets.
- **Tests:** 6 new web tests for the rows and their wording; the provenance audit now covers 48 assets and 55
  citations, 0 problems. No model changed: `public-funding@1.0` and `policy-designs@1.0` as in 0.6.0.

## 0.6.0: the same shelf price, five designs compared, where the money goes, and the policy pages (2026-11-20)

Development plan of 2026-11-19. Prepared by Claude under the maintainer's direction; not reviewed by a person. Audit:
docs/review/devplan-2026-11-19-audit.md; checks: docs/review/verification-report-2026-11-19.md.

- **Public Funding: "Where the Money Goes"** (`?v=funding`, `lib/publicFunding.ts`, `public-funding@1.0`), from the
  maintainer's Public Funding devplan (additive; no existing model changed). Eight chapters at first (two more below): what DABS reported for
  FY2025 ($551.35M liquor sales; six listed destinations summing to $204.5M, including $56.9M for school meals, with
  the page 30 income statement reconciled and its $19.6M unitemized remainder left unassigned); Utah's FY2024 current
  spending per pupil ($11,347, 49th of 50 states; 50th of 51 with D.C., Census) beside NAEP 2024, where Utah is
  significantly higher than the national public average on all four assessments by NCES's tests; a revenue lab that
  adds a per-program ledger (school meals, enforcement, the underage drinking campaign) to the design engine, with a
  one-bottle receipt, a price and revenue map, a stress test, documented-inputs-only mode, share links, print and
  CSV/JSON downloads; the deposit sections of Utah Code 32B-2 as read 2026-11-20, S.B. 180 (2026, not passed) and a
  bill completeness checklist; a public-value scale; Census district finances; and the evidence vault. At today's
  shelf price with DABS as wholesaler the lab shows the same −$4.54M a year as `?v=sameprice` and each program's
  share of it. New pinned sources: Utah Code 32B-2-301, -304, -305, -306; the legislature's school meals brief and
  S.B. 180 text and fiscal note; Census's FY2024 school finance tables and unit file; NAEP 2024 (8 files). Methods and
  reconciliation: docs/public-funding/methods.md.
- **Public Funding, gap-closing pass** (same day, at the maintainer's direction). A "What cuts the other way?" chapter:
  the Task Force's finding against further privatization (a 44.4% median rise in per capita sales of the privatized
  beverage), Washington's 2012 spirits price rise (15.5% for 750 ml), lottery earmarks reaching schools at 50 to 70
  cents on the dollar, and Washington's 2025 bill to restore local liquor shares, each with what it cuts against and
  how it differs from these designs, plus the searches that found nothing. The law ledger now checks each quote
  against the Utah Code version in force during FY2025 (32B-2-301 before 2025-05-07 not found, and said so) and warns
  once its reading is six months old. The map marks a 0% grocer margin "×" and a margin below the grocery average "?".
  New comparators: the federal reimbursement for one free lunch in SY2024-25 ($4.43, labeled a reimbursement rate, not
  a cost) and USBE's own FY2024 per-pupil figure beside Census's for every district. Accessibility: chart text was
  black in dark mode (now the text color; map symbols at least 5.00:1 against their composited cells), the map's
  symbols now draw at phone widths, table captions and a live summary of the four conditions were added. Evidence:
  docs/public-funding/qa/.
- **Public Funding, Tennessee and Colorado (PPF-407)** (same night, at the maintainer's request). A chapter "What
  happened in Tennessee and Colorado?" sets Utah beside the two states on who sells wine, how each state takes its
  share (Utah's markup; $1.21 a gallon; 7.33 cents a liter), what that is on one bottle, where the money goes
  (Colorado: 85% to the old age pension fund; Tennessee: not read) and wine bought per adult (NIAAA). Tennessee's
  wine-tax account FY2012-FY2025 under its two printed labels; Colorado's NIAAA figures beside the national ones; a list
  of what the comparisons cannot show. Context only: nothing enters the model. One new pinned source (Tennessee's
  Alcohol Tax Manual, June 2025).
- **Same shelf price leads** (`?v=sameprice`, `lib/samePrice.ts`), at the maintainer's direction: DABS stays the
  wholesaler and sells to licensed grocers below its shelf price, and grocers charge today's state-store price, so a
  bottle costs the same in either store. Charts start at today's price and show who covers the grocer's margin; a
  grocery premium is shown only as the alternative design, not the headline. At a 10% margin with license fees
  covering the new administration the state gives up $4.54M a year if DABS saves nothing, $3.51M with the allocated
  savings and $0.09M if its wages also fall with sales; household wine purchases 7.1% higher ($10.80M) would cover the
  first, which is not measured. The two-minute case, start page, Utah overview, framework, hard questions and
  legislative briefing lead with it. "Better for everyone" is not stated as a finding.
- **Consumer access** (`scripts/consumer_access.py`, `consumerAccess.generated.ts`): distance from each Utah 2020
  Census block group's population center to the nearest state store (52), package agency (36) and SNAP-authorized
  grocery store (459), from DABS's store locator and USDA's retailer locator read 2026-11. Half of Utahns live within
  0.77 miles of a grocery store and 2.03 miles of a state store; 88.8% live closer to a grocery store than to any DABS
  outlet. No state store opens on Sunday (Utah Code 32B-2-503, read 2026-11-20). Straight-line distance, not driving.
- **Package agencies** (`scripts/dabs_package_agency_grid.py`, `lib/packageAgency.ts`): DABS's FY2027 compensation grid
  (Rev. 07-2026, 15 steps by classes A-G), read from its PDF. Utah already pays private package agencies, which must
  sell at the commission's price (32B-2-605(7)), a fixed amount by bottles sold; a typical grocery store's share of
  the wine that moves (about 6,826 bottles) would earn about 25% of its wine sales on that grid. The grid covers all
  products; applying it to wine alone is this page's assumption.
- Pennsylvania's licensee price (state stores sell to licensees at retail less 10%) is cited from a press report and
  labeled with a new evidence strength, `press_report`.

- **Headline change: no store savings in any headline.** The design comparison counts no DABS cost as saved; the
  allocated 2.28 cents a dollar (card fees, agency contracts, bags) is shown beside it as illustrative. DABS wholesale
  at today's shelf price is now +$0.36M a year at the fixed 30% share (was +$1.4M with the allocation), and private
  wholesale with a charge equal to DABS's margin +$0.63M (was +$1.7M). The start page and the two-minute case follow.
  The earlier sections of the technical appendix keep their dated figures, with a pointer. The local graph package's
  titles (`scripts/grocery_wine_chart_text.py`) lead with no store savings where the export has that figure (U1, U2,
  U4, S0, F2; the summary chart's bars count none) and name the assumed 2.28 cents wherever a figure includes it; the
  purchase-flow model counts it in every case.
- **Five designs compared** (`?v=designs`, `policy-designs@1.0`): today, DABS wholesale to licensed grocers, licensed
  private wholesale with a state charge, authorized direct supply and a hybrid, on the alternatives' own ledger. The
  share that moves can fall with the grocery premium (convenience limits 60%, 30% and 15%, illustrative), where B
  comes out −$0.20M to −$0.50M. Break-evens, a revenue-neutrality frontier, five charts, a what-if panel and a criteria
  table with no single score. `scripts/policy_designs_check.py` recomputes every figure in Python (verify step 22).
- **Policy pages:** the proposed framework (14 points, phasing) with a statutory change matrix (`statute-matrix@1.0`,
  17 provisions, Utah Code read 2026-11-19); other states with evidence strength; safeguards and indicators; hard
  questions. Navigation regrouped: The Proposal, Economics, Other States, Safeguards, Research & Data. A "How we know"
  panel opens the inputs, assumptions, calculation, limits and reproduction of each major figure.
- **Generated documents:** derivations (`docs/methods/policy-designs.md`), the input register with provenance classes
  (`docs/methods/financial-inputs.md`), the policy pages' review copies, and a two-page legislative briefing printed to
  PDF with local headless Edge (`npm run docs:framework`, `npm run brief:legislative`). Tests fail when a committed copy
  differs from what the model renders.
- The federal legal note says what 27 U.S.C. 203 and 205 require and that 27 CFR part 1 was not read.
- No page scrolls sideways at 320 or 375 px with doubled text, whether the page's own text size or the browser's font
  setting is doubled: Utah's status chips wrap in their legend and lists, label-and-value lists put each label above
  its value when narrow, long ids in lists wrap, file pickers and text fields fit the screen, and the Downloads counts
  table scrolls within its box. Layout only; nothing changes at desktop widths.
- The source panel's "Local copy (development server)" link now appears only on the development server. On the
  website it pointed to `/local-raw/`, a route only the development server has, and Google's crawler logged about 420
  of them as not found (Search Console, November 2-4).
- The public build (`config/builds/public.yaml`) again lists every preview source except the license-gated CDC
  Chronic Disease Indicators: the 12 sources added for these pages (DABS's store locator and package agency grid,
  USDA's retailer locator and meal rates, Census population centers and school finances, NAEP 2024, Utah Code retail
  and earmark sections, the school-meal brief, USBE finance and Tennessee's tax manual) had been left out, so the
  release manifest did not pin them. `tests/test_build_configs.py` now fails if the two lists drift apart.
- The statutory change matrix still said "discount" and, in row M04, only that DABS's markup floor needs no change at
  today's shelf price. M03 and M04 now say "DABS's price to grocers" and add that the framework's same shelf price,
  with that price below the shelf price, needs the bill to set it apart from the floor (as framework point 5 already
  said). Pennsylvania's licensee price reads "the retail price less 10%". Which designs need each row is unchanged.
  The wording test now also reads the matrix, the framework and the policy pages.

## 0.5.1: one label on the bottle chart (2026-11-15)

Wording only; no model, input or result changed. The bottle chart's table wrote DABS's lower price to grocers as a
"discount", the word 0.4.0 retired; its basis column now says DABS sells to grocers at 80% of its shelf price, as the
rest of the site does. Found in the website check of 0.5.0, after its tag was pushed and before its release files were
attached or the website deployed, so 0.5.0 was never released with files or shown on the website; 0.5.1 is 0.5.0 with
this label changed. Prepared by Claude under the maintainer's direction; not reviewed by a person.

## 0.5.0: one bottle, DABS's accounts, producer-direct supply, and a start page on wine in Utah grocery stores (2026-11-15)

Additions only; no published result changed. The 13 alternatives, the price-and-share grid and the purchase flows
export byte-identical to 0.4.0 apart from the commit stamp, and "8 of 13 designs" still holds. Prepared by Claude
under the maintainer's direction; not reviewed by a person. Details: docs/review/implementation-report-2026-11-15.md.

- **Start page** "Wine in Utah Grocery Stores": four questions, then the proposal, the economics, the evidence and the
  tradeoffs, each figure computed by the briefing's own functions; the nationwide research follows.
- **One bottle** (bottle@1.0): landed cost to shelf price, the statute's floor, who receives each part today and under
  three designs, each part labeled by basis; where DABS's FY2025 markup went.
- **DABS's FY2025 accounts** from sales to net profit as a waterfall; the statement's identities are checked in code.
- **Producer-direct supply** (scenario D, producer-direct@1.0): a private design with a state charge equal to DABS's
  markup, where the producer's delivery cost and any premium replace the wholesaler's margin. Main case +$1.7M a year
  at fixed volume; +$1.0M to +$2.1M across its grid. Needs new state authority; federal questions not researched.
- **Chart notes** read "What this shows", "What it does not establish" and "Explore further".
- **How current the figures are**, on the briefing; grocery-wine licensing is not privatization, on the Tennessee page.
- The evidence key no longer pushes the page sideways at phone width with doubled text.

## 0.4.0: the Utah briefing, and grocery-wine pages that lead with the designs that keep revenue whole (2026-11-15)

Presentation, wording and labels only. No model, input or result changed: the engine files (`wineAccounting.ts`,
`wineAlternatives.ts`, `wineFlows.ts`) differ from 0.3.1 in wording alone, and the worked example is still
−$12,105,858 (private supply, 20% replacement tax) and −$7,315,464 (DABS sells to grocers at 80% of its shelf price) a
year on a $96,154,809 FY2025 wine base. Prepared by Claude under the maintainer's direction; not reviewed by a person.

- **What the grocery-wine pages lead with (changed emphasis, same results).** In 0.3.1 the start page and the
  grocery-wine pages led with the matched-price worked example, in which the state loses revenue. They now lead with
  the two designs the same model already reported that keep state revenue whole: DABS as wholesaler at today's price
  (+$1.4M a year) and private supply with a state charge equal to DABS's markup per bottle (+$1.7M a year), with
  grocery wine about 39% and 51% above state-store prices and state stores unchanged. The losing designs are still
  shown, as the designs to avoid (DABS at 80% with matched prices −$8.6M; a 20% replacement tax with matched prices
  −$13.3M; the October worked example −$7.3M and −$12.1M), and so are the cases where the two designs fall short (the
  exploratory buy-less readings, about $2.0M to $4.2M a year). Both designs and every one of these figures were in
  0.3.1's model and export; `web/src/lib/briefing.test.ts` pins each, so a model change fails the test before it
  reaches a page.
- **Utah briefing** (`?v=briefing`, method utah-briefing@2.0): a two-minute page with three charts computed from the
  alternatives report: where the money from a $100 bottle goes under each design, how the state comes out ahead step
  by step, and the state's result in eight cases (ahead in 6 of 8 for both designs; short only in the two buy-less
  readings). Every chart frame carries its title, units, how to read it, what it cannot show, sources, release and
  method versions, the numbers as a table, and PNG/SVG/CSV downloads.
- **Navigation and start page:** grouped navigation (Overview, Utah research, Compare states, Explore data, Methods &
  data), per-view titles and search descriptions, and a start page whose featured findings are computed live.
- **Evidence labels (relabeled; none upgraded):** the worked example's assumption table uses six evidence classes
  (published source, calculated, proxy, illustrative, policy choice, unmeasured) instead of source/assumption/policy,
  with review status kept separate. Wine's share of sales moved from "source" to "calculated" (it is summed from the
  monthly reports); gross margin, households' share and sellers' margins from "assumption" to "proxy"; the 30% move,
  matched prices, 5¢ avoided cost and $500,000 new cost to "illustrative".
- **"Discount" is now DABS's price to grocers** wherever a reader sees it: "a 20% discount" is "DABS sells to grocers
  at 80% of its shelf price", and break-evens are written as the lowest price to grocers (at least 96.1% of today's
  shelf price, for a discount of at most 3.9%). The scenario tool's lever is entered as that price but stored as
  before, so saved scenarios and old addresses load unchanged. The `discount` field, ids, export column names and file
  names are unchanged.
- **Chart package** (`scripts/grocery_wine_*.py`): titles say what each chart shows in plain words, each claim still
  computed from the export and checked; the designs that keep revenue whole come first, the October references last.
- **American spelling** in the words readers see (modeled, license, neighbor, liter, labeled and others). Data keys,
  column names, CSV headers and file names keep their spelling (`litres`, `neighbours_avg_pct`).
- **Version string:** `alcohol_data.__version__` said 0.1.0 in the 0.3.0 and 0.3.1 builds (it is written into each
  manifest as `code_version`); it now matches, and `tests/test_versions.py` fails if the five places disagree.

## 0.3.1: corrections from the public-release audit (2026-10-27)

An AI-assisted audit of the live site and both repositories (report: docs/review/public-release-audit-2026-10-27.md).
No model, input or headline figure changed: the worked example is still −$12,105,858 (private, 20% tax) and
−$7,315,464 (DABS, 20% discount) a year, recomputed by hand from the DABS FY2025 report and the statutes. Prepared by
Claude; not reviewed by a person.

- **AI disclosure** (`web/src/lib/disclosure.ts`): on Definitions & methods (fuller), on printed pages, in every
  download's README, in the website footer and in this README.
- **Map hung on measures missing from the build.** Choosing either CDC Chronic Disease Indicators measure (left out of
  the public build) left the map on "Loading" for good. The map now checks the build first and lists only measures
  the build holds; Utah at a glance does the same; Start here no longer advertises liver-disease deaths.
- **Grocery-wine page.** The worked example's last row is "Net change for the state (revenue change, plus store
  costs avoided, less new costs)": it was labeled a change in revenue while the revenue row above it falls by more
  ($13.9M and $9.1M) because the net adds the assumed avoided costs. The findings say "leave the state worse off" for
  the same reason. Three references to the unpublished graph package now point to this page or the public export.
- **Tennessee worked example.** The wine-tax account's averages in "Revenue" are constant 2024 dollars and now say so
  (the panel above shows the same window in nominal dollars, $12.6M against $16.9M). An incomplete window prints "not
  computed" instead of "undefined".
- **Wording that contradicted other pages.** Definitions & methods said no similarity score is computed (the
  comparison finder computes one). Utah at a glance called its finder run "default settings" while leaving no state
  out for its grocery-wine law (the finder's default does, which is why the finder ranks 48 states and Utah at a glance
  50). Ranks are "among states and DC". The Sources table counted the U.S. total and Census regions as jurisdictions
  ("52 jurisdictions"); it now says "50 states and DC, the U.S. total".
- **Scenario tool.** A fall in purchases larger than a channel sells (negative grocery or state-store purchases) is
  rejected; a DABS discount above the gross margin (selling below cost) is computed but flagged.
- **Dead link.** TTB moved its list of state alcohol authorities; the `state_alcohol_law` landing page is updated.
- README: Utah at a glance shows 11 measures in the public build (13 with CDC CDI); review status worded plainly.

## 0.3.0: first public release as Proof & Policy (2026-10-26)

The project is published under the name **Proof & Policy**: this repository (code, curated data, documentation and
the local research dashboard) at github.com/whiptronics/proof-and-policy-public, and a hosted copy of the dashboard at
proofandpolicy.us. Everything in the nationwide-expansion entry below is included. Prepared by Claude; not reviewed
by a person.

- **Public build** `config/builds/public.yaml`: the preview build without CDC Chronic Disease Indicators, whose ODbL
  license gate is still open (DATA_LICENSE.md). Chronic liver disease mortality is therefore absent from the release
  and the website; local builds with `preview.yaml` still have it.
- **Dashboard framing** (`web/src/App.tsx`): optional title, introduction, hidden views and footer, so a host can
  embed the dashboard without changing its views. The defaults are the local dashboard as before, renamed
  "Proof & Policy research dashboard".
- **Left out of the public repository**: the maintainer's private working log, a draft email and a two-page brief
  prepared privately for one reader, with its review packet. The technical appendix stays, with references to that
  correspondence removed; no figure or method changed.
- No model, input or result changed. Versions: Python package and dashboard 0.3.0.

## Nationwide expansion (2026-10-07 to 2026-10-19; released in 0.3.0)

The project is broadening from the Utah and Tennessee questions into a nationwide resource, and from there
toward a policy simulator (milestones in docs/plans/nationwide-expansion.md). Tennessee stays as a worked
example. Not published.

- **Grocery-wine purchase flows and corrected conclusions** (2026-10-19; by Claude, not reviewed by a person; run on
  Ethan's PC only; nothing pushed or sent). Technical appendix, section "Purchase flows".
  - `web/src/lib/wineFlows.ts` (`wine-purchase-flows@1.0`):
    - **Five sources of grocery wine**, kept apart: wine households already buy at DABS, beer, spirits, wine now bought
      outside Utah, and additional wine. Each of the last four has a channel split, so it can also be bought at DABS.
    - **Before-and-after totals** by beverage and channel, in dollars, liters and pure alcohol. A decomposition by
      source must add back to the change. School and enforcement deposits are allocations under two readings, never
      added.
    - **Preserved-collection designs**, labeled as proposed designs. Their per-bottle terms are read from the
      alternatives' price stacks.
    - **Channel choice:** fewer shoppers move as the grocery premium rises (a straight line). Declined purchases stay
      at DABS unless a scenario says otherwise.
    - **Substitution** as participation × intensity × purchase weight, on a pure-alcohol, volume or spending basis.
    - **Costs:** variable store costs, handling, administration, license receipts, and a restructuring case.
    - **Break-even solvers.**
  - **Price response is now exploratory:** the old market-wide price response is the "migrant_response" case. Its
    results still reproduce the alternatives' price_constant case exactly.
  - `web/src/lib/wineFlowScenarios.ts`:
    - 21 named scenarios: accounting, channel choice, illustrative, exploratory and cost cases.
    - Substitution, price × channel-choice and migration grids.
    - Break-even tables and frontiers (migration; the state's collection per bottle).
    - A one-at-a-time sensitivity table.
  - **Export:** 15 `flows_*` files in `export:grocery-wine`, plus `export_files.json` (what the run wrote).
  - **Independent check:** `scripts/grocery_wine_flows_check.py` recomputes every scenario, grid point, break-even
    (from its own linear solution) and sensitivity row with separate closed forms. It is in `verify.bat` and
    `verify.sh` (now 21 steps).
  - **Graphs:** F1–F11 (`scripts/grocery_wine_flow_graphs.py`).
    - Every chart now also writes the exact values it drew (`graphs/<chart>.csv`, read back from the figure).
    - The package gets `manifest.json`/`.csv`; `scripts/grocery_wine_bundle_docs.py` writes the data dictionary, the
      source and assumption register, and the regenerated-dataset list.
  - **Wording:**
    - U3, U6 and U12 are labeled exploratory. The S0 and U8 subtitles are qualified.
    - Universal claims are forbidden by `check_titles` ("necessarily costs", "only pays for itself", "no option that
      preserves").
    - `brief.md`, the technical appendix, the dashboard (`?v=initiative`: new section "Where grocery wine would come
      from"; the price response relabeled) and the deck are revised.
  - **Evidence:**
    - The beer excise ($13.35 a barrel) was described as unsourced. It is the FY2025 rate in Utah Code 59-15-101 (policy
      event `ut_beer_tax_1335`), which also covers heavy beer.
    - The Wine Opinions under-40 survey is registered as a source lead and cited for overlap only (23%).
    - Four evidence gaps were added (substitution, channel choice, beer market, DABS wine costs).
  - **Results (30% moving, FY2025):**
    - Preserved designs: +$0.5M to +$1.7M. 20% DABS discount: −$8.6M. 20% private tax: −$13.3M.
    - Break-even, 20% discount: 6.1% of households' beer, 29.2% of their spirits, or 17.6% more wine.
    - Break-even, 20% tax: 15.3% of beer, none from spirits (replacing spirits lowers receipts), or 40.9% more wine.
    - No Utah evidence gives any of these shares: the overall result is inconclusive.
  - **Checks:**
    - 38 new vitest tests and 6 new pytest tests.
    - Mutations caught: four model mutations in both the tests and the Python check, one data-guard mutation, one
      check mutation, and three deck mutations.
    - `brief.pdf` was not rerendered (reportlab is not installed here).

- **Census national gross margins in the dataset** (2026-10-18; by Claude, not reviewed by a person; on Ethan's PC).
  - Source `census_trade_margins`: the Annual Retail Trade Survey's gross margin as a percent of sales (2022
    benchmarked, `gmper.xlsx`) and the Annual Wholesale Trade Survey's table 4 (2022 revised), saved 2026-10-15 and
    pinned. New adapter `census_trade_margins.py` parses eight rows by NAICS code, each checked against its label:
    retail total, 445, 4451, 4453, 452311; merchant-wholesale total, 4244, 4248. 243 `nation:us` observations,
    1992/1993-2022, with cell references; "S" suppressed, the 1992 "x" unavailable, never zero.
  - The grocery-wine comparison's 28.0% grocer and 29.5% wholesaler references are now these records (cells C16, E73),
    held there by a test; wording that said "read online, not saved" was corrected on the scenario page, in the
    review packet and in the research queue.
  - Checks: 6 tests, 5 adapter mutations caught, build 0 quarantined, release validation 0 errors.

- **Grocery price × grocery share for the grocery-wine arrangements** (2026-10-18; by Claude, not reviewed by a person;
  run on Ethan's PC only). Technical appendix, section "Grocery price and grocery share".
  - `web/src/lib/winePriceShare.ts` (`wine-price-share@1.0`): four arrangements on a grid of grocery price premiums
    (0–60%, consumer price with state sales tax) and shares of covered household purchases moving (0–50% of
    $151,454,746), with and without the 2.28¢ savings, at fixed volume and with the conditional price response
    (1,248 cells). It runs the existing engine through shared helpers added to `wineAlternatives.ts` (`evaluateFixed`,
    `priceResponse`, a `priceRatio` override); the existing export is unchanged apart from its timestamp and commit.
    Break-even shares, the premiums that keep receipts whole at 30%, the grocer's margin at each price, below-cost and
    28%-reference markers, and the six named alternatives placed on their grids (all reproduced exactly).
  - Exported as `price_share.json` and seven `price_share_*.csv` files; recomputed cell by cell by
    `scripts/grocery_wine_alternatives_check.py`; shown on `?v=initiative` (views/PriceShareSection.tsx) and drawn as
    graphs U9–U13, now with a PDF beside every PNG and a `provenance.json` per package.
  - Results at 30% moving: only DABS supplying at today's price and the 45.4% charge keep receipts whole anywhere; the
    first only with the grocer at or near cost at low premiums; with the price response DABS at today's price is whole
    only up to a 6.5% premium and the 45.4% charge only from 89.1%.
  - Checks: 22 tests in winePriceShare.test.ts; 11 code mutations (10 caught; the 11th is equivalent: below cost
    together always implies the grocer below cost) and 8 corrupted export copies (all caught by the independent check);
    the page at 1300 and 375 px in both color schemes and in print (headless Edge on the PC).
  - `scripts/verify.bat` and `verify.sh` write one log per run plus a latest-run copy, and run both exports and the
    independent check (20 steps).

- **Grocery-wine comparison: household purchases only, matched prices with sellers' margins, two guarantees; a
  DABS records request drafted** (2026-10-15; by Claude, not reviewed by a person). Audit section 11.
  - Only household purchases move (`utah-wine-scenario@1.5`, `hh=`): DABS's FY2025 report (p. 18, a chart) puts
    off-premise sales at 82% of all its sales; transcribed (`ut_dabs_off_premise_sales_share`,
    `ut_dabs_on_premise_sales_share`; 2 manual observations, 2 measures) and used for wine as an assumption, ±15 points.
    A blank household share now takes it, so analyses saved earlier restore with less wine moving.
  - `utah-wine-arrangements@1.1`: matched consumer prices as the reference case (`pc=matched`); "Can sellers live with
    it?" shows what wholesalers and grocers keep after the wine and the tax, at the entered lever and at the state's
    break-even, and the shelf price at which the state breaks even and sellers earn the margins entered (`gw=`, `gg=`;
    the worked example assumes Census's 2022 national averages, 29.5% and 28.0%, read online and not saved). The
    entered grocery price is the alternative; the return-to-state-stores reading is labeled exploratory.
  - Arrangement 3's guarantee is two proposals, fixed (set once) and proportional (on sales actually lost), both shown in
    every case including the exploratory return case; `er=today` reads as fixed.
  - Wording: "FY2023 settled" became "first-published figures largely agree; later restatement remains unexplained".
  - Draft request C to DABS (docs/gaps/utah-missing-records.md; not sent): the figures behind the on-/off-premise chart
    and wine sales by customer type; the FY2023 restatement and the FY2024 difference.
  - Results (FY2025 worked example, matched prices): arrangement 1 −$12,105,858, arrangement 2 −$7,315,464; at the
    state's break-even, sellers keep 3.9 cents a dollar in either; both hold only at a shelf price 45% (arrangement 1)
    or 31% (arrangement 2) above the state store's. The earlier worked proposal (DABS as wholesaler) is now −$7,315,464
    (was −$8,811,541) because only household purchases move.
  - Checks (Linux, in the cloud workspace): build (220,113 observations), `validate --profile release` 0 errors and 2
    warnings (595 hand-entered values and 23 intervals await review), reports, exports, `pytest` 404 passed, ruff, `npm
    test` 301 passed, `npm run build`, headless Chromium at 1300 and 390 px and in print. No Windows run.

- **The grocery-wine comparison audited and corrected; FY2022-FY2023 documents saved; FY2023's first printing largely agrees** (2026-10-14,
  night, later; by Claude, not reviewed by a person). Audit: docs/review/grocery-wine-model-audit.md.
  - Saved through the desktop app's browser (bytes checked against what the sites served) and pinned: DABS's 87th and
    88th annual reports and the State of Utah ACFRs for FY2022 and FY2023 (`utah_dabs_annual_report_fy2022`, `_fy2023`,
    `utah_acfr_fy2022`, `_fy2023`). 110 manual observations (`extracted_unreviewed`), five new measures
    (`ut_abs_fund_income_before_transfers`; DABS card fees, delivery, agency contracts, bags). All six online readings
    checked; none is left unchecked.
  - FY2023 as first printed largely agrees with DABS (523,992; within $1.0 million); the FY2024 and FY2025 ACFRs restate it
    17,500 lower, unexplained. FY2024 differs in its own first printing (unresolved). `formula_change` returns the first
    printing beside the latest edition. The enforcement deposit's pass-through is supported by FY2022 and FY2024 cash
    lines (still inferred).
  - Incorrect, now fixed: arrangement 3 mixed the channel-shift and purchase-change cases (now shown in both); the
    worked example held the share moving fixed while grocery wine cost more than the same wine in state stores and read
    the price response as less drinking (now also read as a return to state stores; a price-parity case added); "nothing
    reverses the sign" was a one-at-a-time result stated as joint (narrowed; joint scenarios added).
  - Clarified: the replacement tax's base (retail level, on the price before the tax and sales tax); what the $6.5
    million guarantee is (a proposed term; it redistributes the loss); a price build-up for each arrangement (markups
    apart from margins); the avoidable cost beside DABS's own expense lines (2.3%-9.8% of sales) and its 14.9% total;
    a straight-line demand curve beside constant elasticity (scenario model 1.4); what the model does and does not
    represent, with the substitution evidence (no credible cross-price estimate; privatization studies show more of the
    newly available beverage without offsetting falls).
  - Results kept as they fall: under the worked assumptions both arrangements lower state revenue in every case and
    joint scenario shown at the entered tax and discount.
  - Checks (Linux only): `pytest` 404 passed, `vitest` 290 passed, web build, ruff, `validate --profile release` 0
    errors and 2 warnings (593 hand-entered values and 23 intervals await review). No Windows run.

- **Grocery-wine arrangements compared; the FY2023-FY2024 gap narrowed** (2026-10-14, night; by Claude, not reviewed by a person).
  - Utah revenue scenarios, section 6 (`?v=scenario&cmp=1`; `web/src/lib/arrangements.ts`, `utah-wine-arrangements@1.0`):
    three proposed arrangements on one baseline, side by side: (1) private retail with an explicit replacement tax and
    ordinary sales tax, (2) DABS as wholesaler with grocers retailing (receipts, the cost of the wine and the grocer's
    margin apart), (3) either with an explicit allocation to school meals and enforcement (the total unchanged; a
    guarantee above the proceeds shown as a funding requirement). For each: today's and the proposed state revenue,
    the margin displaced, the replacement revenue, sales tax, cost changes, the allocation, the consumer price, the
    volume bought, the break-even lever (solved with the price response when it applies; "no break-even in the
    supported range" when there is none) and the assumptions that reverse the sign. The channel shift comes first and
    each purchase change entered (price response, recapture, access) is added on its own and reconciled by channel. A
    chart moves one chosen assumption across its span. A baseline table gives each figure's source, year, units,
    coverage and standing; the audited fund's sales are a cross-check, never an input.
  - Worked comparison `compare_fy2025` (FY2025; every assumption stated). Its results are kept as they fall: under
    its assumptions both arrangements lower state revenue. Review packet: docs/review/utah-grocery-wine-comparison-packet.md
    (six source values and six readings, each with document, page and where it enters).
  - Scenario model 1.3: a replacement tax can reach the shelf price (`taxToPrice`; omitted, results are those of 1.2).
  - Bounded look at the FY2023-FY2024 gap (docs/fiscal-reconciliation.md): the two formulas of 2026-10-14 reconciled
    term by term (`fiscal_bridge.formula_change`; FY2023's $1.07 million and $16.5 million are one gap against two
    comparators); the gap is on the revenue side and in FY2024 in cash receipts too (two new manual observations,
    `ut_abs_fund_receipts_from_customers`); the FY2023 ACFR's first FY2023 figures read online (`acfr23_*` provisional
    figures: net profit, sales growth 4.08% and liquor expenses 383,789, which the later editions print 19,380 lower);
    cost corrections kept apart from revenue. Unresolved, with its residual kept. Addresses found for DABS's 87th and
    88th reports and the FY2022-FY2023 ACFRs (not downloaded).
  - Checks (Linux only): `pytest` 403 passed, `vitest` 279 passed, web build, ruff, `validate --profile release` 0
    errors and 2 warnings (483 hand-entered values and 23 intervals await review). No Windows run.

- **Seven source documents saved, checked and transcribed** (2026-10-14, evening; by Claude, not reviewed by a person).
  - Saved through the desktop app's browser on the maintainer's computer and pinned: DABC's 81st, 84th and 86th
    annual reports (FY2016, FY2019, FY2021), the State of Utah ACFRs for FY2025 and FY2024, and the Pennsylvania Auditor
    General's State Stores Fund audits for FY2025 and FY2024 (new sources `utah_acfr`, `pa_auditor_general_plcb`).
  - All 270 online readings from them were found in the saved PDFs (259 in the right row and year column, 11 by
    reading the page); none was wrong. `provisional_figures.csv` now records each check and the record that replaces
    it; the three FY2022 ACFR readings stay unchecked.
  - 252 new manual observations (`extracted_unreviewed`): the DABC five-year summaries FY2012-FY2021, the Alcoholic
    Beverage Services Fund in the two ACFRs (16 new measures `ut_abs_*`, `ut_liquor_sales_allocated_school_lunch` and
    `pa_plcb_ssf_*`), and the Pennsylvania State Stores Fund lines. The reconciliation bridge and the Utah-Pennsylvania
    comparison now read only saved records.
  - Findings: DABS's annual sales are before sales tax by its own Note B (documented). The audited fund books the
    school-meals deposit outside its sales (documented: paid out as collections, booked by the Income Tax Fund); the
    enforcement deposit is still inferred. The audited fund's operating revenue matches DABS's sales less the deposits
    plus other income within $0.9 million FY2015-FY2021 and in FY2025 but is about $16 million lower in FY2023 and
    FY2024; Census followed the audited figure only in FY2024, which is why the bridge's FY2024 residual is large
    (cause unresolved).
- **FY2024 residual on every basis; a worked grocery-wine proposal** (2026-10-14, later; `utah-wine-scenario@1.2`,
  `scenario-ranges@1.2`; by Claude, not reviewed by a person).
  - FY2024: the three figures given for the gap ($27-32 million on 2026-10-13, $7.7-12.7 million and $17.5-21.9
    million on 2026-10-14) come from one equation (DABS sales − deposits − Census receipts) with the enforcement
    deposit left out, counted twice (the five-year summary's two printed lines) or counted once (the rates in law,
    which on 578,856 equal DABS's printed combined transfer within $2 thousand). No source revision is involved.
    `fiscal_bridge.deposit_bases` computes every basis from the build; Utah at a glance shows them in the existing
    FY2024 box. Also found in DABS's own FY2024 report (pinned): its income statement prints the 583,836 sales figure
    and does not add up for FY2024 (120,756 against a printed 113,347).
  - Utah revenue scenarios: a wholesale arrangement (DABS sells to grocers at its shelf price less a discount;
    `rm=wholesale`, `dc=`), scenario A step by step (the steps add up to the net change; the school-meals and
    enforcement deposits appear only as today's allocation of the margin that moves, not as losses), the break-even
    lever for scenarios A and B (B including any price response), and the value at which each assumption would
    reverse the sign. Results for inputs saved under 1.1 are unchanged.
  - One worked proposal, opened from the scenario page: grocery wine with DABS as wholesaler at a 20% discount, 30% of
    wine moving, prices unchanged, 5% avoidable cost, $500,000 of new costs, on FY2025 DABS sales and the FY2026
    monthly wine share. Result: −$8.8 million a year (−9.2% of state revenue from wine); break-even discount 4.1%;
    no single assumption reverses the sign within its documented range. Hand-checked in tests.
  - The seven priority downloads had not arrived; no provisional figure was promoted.
- **Why Utah's liquor-sales figures differ; Utah beside Pennsylvania; verification scripts** (2026-10-14; bridge
  `utah-liquor-bridge@1.0`; schema `dashboard-export@1.6`; by Claude, not reviewed by a person).
  - **Correction.** The entry below said the gap between DABS's sales and Utah's Census receipts "is the statutory 10%
    school-meals deposit". That was too definite and incomplete: Utah law takes two percent-of-gross deposits (10% for
    school meals and 1%, 0.875% or 1.695% for the alcohol enforcement fund), the pattern is a numerical
    reconciliation, and that Census and the auditors leave the deposits out is inferred, not documented. FY2024's
    residual is $17.5 million (or $21.9 million), not "$27-32 million", once the enforcement deposit is counted.
  - Statutory deposit rates by fiscal year (`metadata/legal_history/utah_liquor_deposit_rates.csv`), each with its
    evidence: documented from the pinned 2010 S.B. 167 and 2011 S.B. 314 for FY2012; read online for the 10% through
    FY2026 and the enforcement rate for FY2013-FY2014, FY2022-FY2023 and FY2024-FY2026; inferred for FY2015-FY2021.
  - Year-by-year bridge FY2012-FY2025 (`src/alcohol_data/fiscal_bridge.py`): DABS sales, the deposits at the statutory
    rates and as DABS reported them, Census receipts (or the audited fund's sales for FY2025) and the residual. 12 of
    14 years agree within $0.15 million; FY2023 and FY2024 stay unresolved, FY2024 investigated on its own. Fixed
    earmarks are not subtracted. The Census T10 break of FY2018 stays an open question.
  - 273 figures read through a web reader from DABC's 81st, 84th and 86th annual reports, the FY2025, FY2024 and FY2022
    State of Utah ACFRs and the Pennsylvania Auditor General's FY2025 and FY2024 audits
    (`data/curated/research/provisional_figures.csv`): provisional notes with page and line, not pinned and not in the
    database; the printed subtotals are checked and every known printing difference is listed in the tests.
  - Utah at a glance: "Why Utah's liquor-sales figures differ" (`reconciliation.json`): the bridge table and residual
    chart, statements labeled documented, documented read online, reconciles numerically, inferred or unresolved (no
    scores), FY2024, the sales-tax basis by series, the deposit rates, and Utah beside Pennsylvania's State Stores Fund
    for FY2023-FY2025 with each measure marked comparable, partly or not (no single "profit" column).
  - Validation check `compare_utah_census_receipts_vs_dabs_sales` now uses the bridge on pinned years only and says
    the exclusion is inferred.
  - Utah revenue scenarios: the DABS sales label cites DABS's "Sales net of Taxes" for the annual series only (the
    monthly gross sales' tax basis stays unresolved); the results say how much of the margin that moves is the
    school-meals and enforcement deposits (no total changes). Every input assessed for a sourced default (dashboard
    README); none changed, and saved links and analysis files restore as before.
  - `scripts/verify.sh` and `scripts/verify.bat` replace the stale `..\verify-2026-10-11.bat` (outside the repository,
    missing six steps, and checking formatting on a script that was never formatted); docs/reproduction.md.
- **Utah's Census receipts against DABS; peer statements traced; download checklist** (2026-10-13, evening; by
  Claude, not reviewed by a person).
  - Validation info check `compare_utah_census_receipts_vs_dabs_sales`: Utah's Census receipts are 0.890-0.893 of
    DABS's "Revenue from Liquor Sales" in FY2020-FY2023, and the gap is the statutory 10% school-meals deposit (Utah
    Code § 32B-2-304(5)) plus about the Parents Empowered and underage drinking amounts; FY2024 leaves $27-32 million
    unexplained. Census's FY2024 figure equals the audited ACFR's fund sales to the thousand.
  - Read through a web reader, not pinned, and recorded in docs/fiscal-reconciliation.md: DABC's FY2016, FY2019 and
    FY2021 annual reports (the annual sales series is labeled "Sales net of Taxes", and Census's receipts are 0.884-0.890
    of it in FY2012-FY2019); the Pennsylvania Auditor General's audit of the State Stores Fund (FY2024 sales net of
    taxes equal Census's Pennsylvania receipts); the Idaho State Liquor Division's FY2024-FY2025 reports (Census's
    receipts are 0.79 of total sales, unexplained); the introduction of Virginia ABC's FY2025 ACFR. A lead for the
    Utah T10 break of FY2018 (the school-meals deposit) is recorded as a question for Census.
  - Research queue: new gap `gap_peer_store_finances` and leads `lead_pa_plcb_audited_statements`, `lead_va_abc_acfr`,
    `lead_id_isld_annual_reports` and `lead_or_olcc_financials`; `gap_ut_dabs_sales_basis`, `gap_stc_series_breaks`,
    `lead_ut_audited_lcf` and `lead_ut_dabs_reports_fy2012_2019` (title corrected to the 77th-88th reports,
    FY2012-FY2023) updated. docs/sources/download-checklist-2026-10-13.md lists every file to save by hand for
    milestone 2 (a), (c) and (d). No data value, scenario default or review status changed.
- **Census liquor-store receipts FY2016-FY2024 from the Individual Unit Files** (2026-10-13; parser
  `census_unit_liquor_stores` 1.0; schema `dashboard-export@1.5`; by Claude, not reviewed by a person).
  - New parser for the ten unit-file zips: both layouts (Census state codes and 14-character IDs to FY2016, FIPS
    codes and 12-character IDs from FY2017), the 50 state governments (type 0) each checked against its state's
    name in the directory, its fiscal-year end and the state-by-level file's level 2 lines (a state that fails
    is rejected whole), item flags kept, the existing measure rules (a measure only from items present; a total
    counting an absent item as zero is flagged and names it). New flags `census_expenditure_without_revenue`
    (Kentucky FY2015-FY2016) and `census_expenditure_equals_revenue` (Mississippi FY2020-FY2024). New
    comparability groups: capital outlay and total expenditure from FY2022 (no G item), and Oregon's current
    operations and total from the unit files. All ten files read with no rejection: 506 observations (build:
    219,747), sixteen state governments with receipts every year.
  - FY2015: the 2017 state-by-type release stays preferred and the 2020 unit-file release is a competing
    candidate; 33 measure cells agree and 20 differ (Alabama, Kentucky, New Hampshire, Ohio, Oregon, Virginia,
    Wyoming). Kentucky's three cells come only from the 2020 release and are preferred from it, flagged.
  - Validation: info checks `compare_census_fy2015_releases` (the 20 cells) and
    `census_unit_file_repeats_and_equal_items` (10 values repeating the previous year, 5 Mississippi years with
    current operations equal to receipts). `reconcile_census_liquor_store_files` still compares IndFin with the
    state-by-type files only.
  - Store-cost regression: `run` takes a last year and the export holds the shown estimate at FY2015
    (`DISPLAY_LAST_YEAR`; unchanged). `compare_extension` adds FY2016-FY2024 after leaving out flagged and
    carried-forward state-years and changes across a comparability group; every slope rises, none leaves the
    shown interval. Written to `cost_model.json` as `extension_check` and summarized under the scenario's cost
    evidence; not used as the estimate.
  - Dashboard: "through FY2015" texts replaced, the map no longer says "zero where the state runs no liquor
    stores" (true only of FY1972-FY2012), the measure is labeled "State liquor-store receipts (Census A90)"
    everywhere, and Compare says when the Census files cover a year but list no item for a state (no value, not
    a zero). Research gap `gap_census_liquor_store_revenue` closed; lead updated.
- **Census Individual Unit Files acquired; handoff** (2026-10-13; by Claude, not reviewed by a person).
  - Ethan saved the FY2015-FY2024 Individual Unit File zips; they were matched by contents and imported with
    `import-asset` (`census_govfin_unit_fy2015` to `_fy2024`, pinned). Not parsed: no data added.
  - Read from the files and recorded in docs/fiscal-reconciliation.md: state codes become FIPS codes in FY2017,
    the G (other capital outlay) items end in FY2022, and the FY2015 zip is a later Census release that differs
    from the loaded FY2015 file for seven states (Oregon's revenue doubles). FY2015 keeps the 2017 release
    preferred (unit FY2015 priority 15).
  - READMEs, the progress log's current state and the roadmap row updated for handoff; the next steps and the
    parser design are in docs/progress.md (2026-10-13).
- **FARS interval targets; Census acquisition checklist** (2026-10-12; schema `dashboard-export@1.4`; by Claude,
  not reviewed by a person).
  - FARS (`uncertainty@1.2`, parser 1.2): the interval for the underlying expected number uses Student's t on
    Rubin's degrees of freedom, as NHTSA does, instead of the normal z. It is at most 4.4% wider (the nation,
    2023) and 0.2% wider for the median state-year; the "about 15% narrow" figure applied only to the deaths
    that occurred, which had no interval. Those now get one from the imputation spread alone (t on 9 degrees
    of freedom): `extra.realized_total`, exported as `realized_ci_low` and `realized_ci_high`, shown in the
    record drawer and used in no comparison. Method: docs/methods/statistical-approximations.md section 2.
  - Census: the Individual Unit Files for FY2015-FY2024 are registered for manual import
    (`census_govfin_unit_fy2015` to `_fy2024`; no parser). `www2.census.gov` refuses this environment, so no
    year after FY2015 is added. The continuity checks a later year must pass first are in
    docs/fiscal-reconciliation.md. Validation now warns that these 10 assets are not acquired.
- **Statistical approximations checkpoint** (2026-10-12; schema `dashboard-export@1.3`; by Claude, not reviewed
  by a person). Methods and limits: docs/methods/statistical-approximations.md.
  - Before & after (`before-after@1.2`): published intervals become standard errors (the larger side of a
    skewed interval); a z-test of the difference in changes replaces the interval-overlap check; pooled
    comparison with leave-one-state-out results and the comparison states' own spread; log changes; errors on
    pre-period trends (three years minimum); placebo-in-time as a diagnostic. Compare tests each pair's gap.
  - Utah at a glance and the map: rank ranges that name what the intervals cover. The finder
    (`comparison-finder@1.1`): Mahalanobis distance with shrinkage, trend characteristics, match warnings.
  - FARS (`uncertainty@1.1`, parser 1.1): compound-Poisson count noise for the underlying expected number and
    Rubin's-rules imputation spread, stored apart; per-100,000 rates carry the interval; the map's jump flag
    allows for it.
  - Utah scenarios (`utah-wine-scenario@1.1`, `scenario-ranges@1.1`, `wine-margin@1.0`): price elasticity with
    pass-through, and cross-border recapture, as separate inputs; documented ranges; one-at-a-time and combined
    sensitivity scenarios with no probabilities (the library's Monte Carlo is not shown); the statutory wine
    margin offered as an assumption; optional bounds from the data.
  - Export: `cost_model.json`, an exploratory Census store-cost regression (`store-cost@1.0`), shown beside the
    avoidable-cost input and never filled in.
  - Not wired in: age standardization (`age-adjust@1.0`). Draft only: the Tennessee augmented synthetic control
    protocol; committing it is not approval to run it.
- **Officials and committees reference view** (2026-10-12; schema `dashboard-export@1.2`).
  - New source `openstates_people` (CC0 1.0; the cleaned `people-main-officials-only.zip`, pinned and kept as the source artifact). `alcohol-data officials check` reads the archive and checks record, committee and membership counts against SANITIZATION.md, ids, relationships and that no removed field returned.
  - Export writes `officials.json` and `officials/<code>.json`; the dashboard gets one view, "Officials & committees" (`?v=officials`): Utah and current-in-source by default, former officeholders kept apart, filters for jurisdiction, chamber, district, committee and a date, name search.
  - Committees carry subject relevance and documented-referral status separately (`data/curated/officials/committee_relevance.csv`, all unverified). No bills, votes, scores or outreach.
  - 22,692 records (8,438 current in the source, 13,924 former, 330 in current files with no open role), 3,042 committees, 38,864 memberships. See docs/research-dashboard/officials.md.
- **Simulator milestone 2(a): what DABS gross sales include** (2026-10-11).
  - The DABS adapter (parser version 1.1) profiles each monthly report: among products with 10 or more
    bottles, how many divide to a whole number of cents, and whether bottles agree with 9-liter cases and
    bottle size. New validation check `dabs_monthly_gross_sales_at_shelf_prices` (warn) reads the profile:
    72,650 of 82,161 product-months (88.4%) pass, so gross sales are statewide shelf prices times bottles.
  - Whether shelf prices include sales tax stays open. Evidence for and against, including the audited
    FY2025 ACFR's lower fund sales ($486.942 million against DABS's $551.346 million), is in
    docs/fiscal-reconciliation.md. New research gap `gap_ut_dabs_sales_basis`, new lead
    `lead_ut_dabs_price_lists`, `lead_ut_audited_lcf` updated, draft request 1 (e).
  - The Utah revenue scenarios label the DABS-based baseline "as DABS reports sales", treated as before
    sales tax and marked unconfirmed; the Beverages view and the measure notes say what gross sales are.
- **Simulator milestone 1: comparison framework and Utah at a glance** (2026-10-10).
  - **Utah liquor-control history.** Two new ledger claims and four intervals, verified day by day:
    the department is the only wholesaler of spirits and wine from 2003-05-05 (`ut_spirits_wholesale_state`,
    `ut_wine_wholesale_state`), and state stores plus contract package agencies are the retail channel for
    both from 2011-07-01 (`ut_spirits_retail_state_stores_and_agencies`,
    `ut_wine_retail_state_stores_and_agencies`). Utah Code 32B-2-501 (state stores) is pinned in every
    Historical Code version and rebuilt for 2011-2013 from 2010 S.B. 167. 28 evidence rows. Earlier days
    stay unknown.
  - **Peer arrangements, current law.** Baseline batch 10 (`batch_10_control_systems.yaml`, 15 snapshots):
    who wholesales and who sells spirits and wine in Virginia, Pennsylvania, Idaho and Oregon, from
    statute text. Snapshots only; no peer history yet.
  - **Liquor-control comparison** (`web/src/lib/control.ts`) in the Map, Revenue by state and the finder:
    verified on every day of the period, or "cannot be assessed" with current law shown beside it and
    never deciding it. The finder can mark candidates, leave out verified differences, or rank only
    verified matches and list the rest.
  - **Utah at a glance** (`?v=utah`): Utah's arrangement, latest values ranked only among states with a
    value for the same year, definition and form (`web/src/lib/glance.ts`), nine candidate states from the
    finder's own scoring (`rankCandidates`, moved into `web/src/lib/finder.ts`) with why, differences and
    gaps, a chart, links and two new saved starting points. Linked from Start here.
  - **Fixes found on the way:** the finder no longer offers "Use the top 4" when nothing was scored; the
    revenue table's arrangement column is compact; help text wraps at phone width with doubled text (a unit
    id made the Map scroll sideways); printed tables no longer split a row across pages.
  - **Tests:** 7 new web tests; 20 more Python test cases (277), most of them the existing interval and
    evidence checks running over the new records, plus a peer-snapshot export test and
    `test_committed_ledger_matches_the_claim_definitions` (claim code edited without regenerating the
    ledger now fails). 13 reintroduced bugs all failed.

- **Completeness audit.** `alcohol-data report completeness` writes docs/completeness.md,
  metadata/completeness.csv and metadata/series_breaks.csv. They give completeness by measure, jurisdiction, year and definition, with
  series breaks listed. `metadata/measure_concepts.csv` groups measures whose definitions changed, such as
  Tennessee account 11002: wine, then wine plus high-alcohol beer.
- **Policy catalog.** `metadata/policy_catalog.csv` and `policy_catalog_values.csv` define 28 dimensions
  across 12 domains, as the `policy_dimensions` and `policy_dimension_values` tables. Statewide permission
  is kept apart from local implementation. A new check, `policy_catalog_conformance`, enforces the catalog.
- **Dated snapshots.** The new `policy_snapshots` table holds what a source shows on one day, or in one
  year. Snapshots never become intervals and never count as verified history.
  - `scripts/policy_snapshots.py` cuts every excerpt from pinned bytes. A phrase that is not found verbatim
    stops the run.
  - `support_basis` records whether the text names the outlet type, creates a general license, or only
    implies the status.
- **Nationwide baseline**, batches 1 to 9: 163 snapshots covering 47 jurisdictions. The other 4 (AK, AL, IN,
  NJ) have source leads that need a manual download. Batch 9 adds Maryland (§ 4-205) and Oklahoma (37A O.S.
  § 2-109) from statute text, and the catalog value `chains_and_supermarkets_barred`. Finds can be anchored to one dated version of a section. The matrix is
  docs/policy-coverage.md (`alcohol-data report policy-coverage`).
- **Dashboard.** The policy timeline now takes any catalogued dimension and any jurisdiction. Snapshot-only
  states are drawn as unknown, with a dated marker.
- **Version ledger** (`alcohol_data.legal.version_ledger`) rebuilds a statute's versions for states without
  a historical code archive. It reads session-law markup in both directions and checks that every interval
  day is covered by exactly one version. It also cross-checks each rebuilt text against the next act and the
  code's history note. First use: Kentucky grocery wine and spirits, verified from 1998-07-15
  (`kentucky_legislature` source, four acts).
- **Tennessee 2016 interval** recoded from `conditional_or_special_channel` to `authorized_local_option`.
- **State liquor store finances** (expansion step 5). New source `census_govfin`: Census liquor store
  revenue (A90), total expenditure, current operations (E90) and capital outlay (F90 + G90) for every state
  government, FY1972 and FY1977-FY2012 from the keyless IndFin historical text database, and FY2008-FY2015
  from the yearly state-by-type files. Values Census leaves to a formula are computed by that formula and
  flagged `census_formula`. No profit or transfer is computed, and no retail system is read from a value.
  - New check `reconcile_census_liquor_store_files` (warning): the two files agree in all 425 shared cells.
  - New file format `zip` in the download signature check.
  - pyodbc was not needed; the FY1942-FY2008 Access database stays unread.
- **Context data, batch 1** (expansion step 6).
  - **Income:** new source `bea_regional`: BEA SAINC1 personal income and per capita personal income, U.S.,
    50 states and DC, 1929-2025 (release of 2026-09-30). Shown in the Compare view's income panel.
  - **Businesses:** new source `census_cbp`: County Business Patterns state files 2000-2023,
    establishments and employment for NAICS 445310 (beer, wine and liquor stores) and 722410 (drinking
    places), establishments for 445110 (supermarkets). Private employers only, so state-run stores are not
    counted; withheld employment is missing, never zero; the 2007 and 2017 disclosure changes are
    comparability groups. Measure ids carry the NAICS code. Shown in a new Compare panel.
- **Guided analysis tools** (Ethan's request of 2026-10-09; extends step 7).
  - **Start here** is the new first page: four questions, each opening a tool with editable inputs, plus a
    list of analyses saved in this browser.
  - **Before & after** (`?v=change`, method `before-after@1.0`): window averages, changes and percent
    changes for a state and comparison states over the same years, a descriptive difference in changes,
    pre-period trends and the difference those trends alone would give, annual and event-time charts,
    and every value considered with the reason it was or was not used. Verified dates come from the coded
    law; typed dates are labeled assumptions. Tennessee 2016 is the first example; its averages match the
    database recomputed independently.
  - **Find comparison states** (`?v=finder`, method `comparison-finder@1.0`): transparent similarity on
    chosen baseline characteristics with weights, minimum coverage and policy exclusions; missing data is
    ranked last, never counted as a match; outcomes after a change are never used. It says when no state
    is within 1 SD on a characteristic; for Utah in 2015-2019 only West Virginia is that close on adult
    drinking prevalence.
  - **Utah revenue scenarios** (`?v=scenario`, method `utah-wine-scenario@1.0`): channel shift and extra
    purchases kept apart, beer substitution on a stated basis, sourced/derived/assumed labels on every
    input, break-even values where the model has one, sensitivity, CSV and print.
  - **Saving** works the same in every tool: link, browser copy, analysis file with the build ID, method
    version and a results snapshot, results CSV, print layout, and a warning when a saved analysis was made
    with another build. Explore gained the same report panel (question, inputs, coverage, method, sources,
    limits).
  - **Tests:** 43 new web tests with hand-checkable numbers (fiscal-year boundaries, transition years,
    missing years, zero and negative bases, definition changes, incomplete comparison data, scaling,
    missing-data ranking, double counting, shifted versus new demand, three substitution bases), and a
    Python check that every measure the tools name is in the build. Eleven reintroduced bugs all failed.

- **Ethan's downloads of 2026-10-09, and nationwide comparisons** (docs/sources/downloads-2026-10-09.md).
  - **Inventory:** all 115 files listed with size, SHA-256 and outcome: 22 imported, 4 already in the
    dataset (identical bytes), 7 documentation, 1 duplicate copy, 81 not imported with the reason. The
    originals were not changed.
  - **New sources:** `utah_dabs_sales_analysis` (16 monthly reports, gross sales and 9-liter cases by
    beverage through `metadata/dabs_class_beverage_map.csv`; each report must add up to its printed totals;
    fiscal-year sums only for complete years, so FY2026); `cdc_cdi` (liver-disease mortality 2019-2022,
    age-adjusted binge drinking, binge frequency and intensity, YRBS 2019-2023; ODbL, so a new `release_gate`
    makes `alcohol-data package` refuse a release containing it); `census_msrs` (monthly state retail
    sales changes, 2019-2026); `census_economic_census` (NAICS 445310 establishments and sales, 2012 and
    2017); BEA SAPCE3 line 28 in `bea_regional` (residents' take-home alcohol spending, 1997-2025);
    `utah_tax_commission` (state sales tax rate, 4.85%, from a draft publication); `us_atlas` (state
    outlines for the map). Derived FARS deaths per 100,000 residents.
  - **Checks:** five new reconciliations (CDI against BRFSS and NIAAA, the two Economic Census files, DABS
    groups against printed totals, BEA states against the U.S.). CDI copies of other publishers' series are
    staged only where they carry a value, so they never displace or break the original series.
  - **Dashboard:** three new views. **Map** (`?v=map`): any of 14 measures (four beverages for alcohol sold) for every state, by year or
    month and beverage, as published, per resident, per resident 21+, in constant dollars or as a change
    since a chosen year; a ranked bar list and table from the same rows; missing, suppressed and zero drawn
    apart; one scale across periods with extremes trimmed and disclosed; a † on change maps where a series
    jumps 50% or more in one year; state details with trend, sources and links into the tools; CSV, PNG and
    print. **Beer, wine & spirits** (`?v=beverages`). **Revenue by state** (`?v=fiscal`). New export files
    `monthly.json`, `monthly/*.json` and `map.json`, and coverage code W (suppressed by the source). The
    scenario tool offers the sourced sales tax rate; outcome lists and the finder gained the new measures.
  - **Tests:** adapter tests for every new source, the fiscal-year and per-100,000 derivations, the map
    outline decoder, the release gate, the monthly and map exports, and web tests for the map scale, ranks,
    jumps, shares and same-month changes. 26 reintroduced bugs all failed.
  - **Sources on every chart** (Ethan: "make sure to include the sources"): a "Sources:" line under each
    chart and table of the three new views, worked out from what is drawn, including the inputs of derived
    values and the population or price series behind per-person and constant-dollar forms; the same line
    heads every CSV and is printed under the map image with its legend. The map image had lost its in-state
    labels (the label halo was copied without its paint order) and had no legend; both fixed.

- **Explore, policy matrix and saved analyses** (expansion step 7).
  - **Explore view:** any of the 85 metrics (up to four), any jurisdictions (up to six), any years, shown as
    published, in constant dollars, per resident, per resident 21+ or as an index. One chart per measure,
    a values table, a CSV bundle, and a chosen policy shown underneath as its verified status by calendar
    year. Charts mark only a verified change from one value to another, never the first verified day.
  - **Policy matrix view:** 51 jurisdictions against every coded dimension, either as verified status on one
    day or as the latest dated snapshot per cell with its own date. Where verified history covers a
    snapshot's day, the cell says whether they agree (no snapshot in this build falls on a verified day).
    CSV download.
  - **Saved analyses:** worked-example panels open in Explore with the same measures, states, years and
    conversion (one shared specification); four starting points in `config/dashboard/analyses/`, checked by
    the export, which refuses a `shows` list; selections can be saved in the browser or as a JSON file.
    New export file `analyses.json` (schema `dashboard-export@1.1`).
  - **Worked example:** its comparison-state reasons said "Grocery-wine law not coded"; Virginia and Kentucky
    are now verified for every day of 2011-2021, Arkansas on one day and Georgia on none. The sentences
    say so, and five new checked claims (`policy_constant`, `policy_known_days`) hold them.
  - **Fixed:** since step 5, Census liquor store rows exist for every state (often zero), so Compare called
    every state's T10 "limited" because "the dataset holds state liquor-store accounts", California's
    included. It now reads the year's Census value: revenue reported, none reported, or not in the
    dataset. Compare also shows Census liquor store revenue in its fiscal panel.
  - **Fixed:** point-in-time measures were labeled "July 1 estimate", wrong for CBP employment (pay period
    including March 12). Two pages scrolled sideways at 200% text on a phone (the worked example and
    Definitions); both wrap now, and every view was swept at 375 px with normal and doubled text.

- **Context data, batch 2** (expansion step 6).
  - **Youth drinking:** new source `cdc_yrbs`: YRBS high school current alcohol use and first drink before
    13, 1991-2017, and binge drinking (2017 definition), state and national, with confidence limits.
  - **Traffic safety:** new source `nhtsa_fars`: FARS traffic deaths and alcohol-impaired-driving deaths
    (driver BAC .08+, NHTSA's ten imputations averaged), 2000-2023, plus NHTSA's published state table.
    New check `reconcile_fars_vs_nhtsa_state_table`: the 2013 final file reproduces NHTSA's table exactly.
  - **Acquisition:** normalizer `unwrap_multipart_pdf` (crashstats serves PDFs in a multipart envelope);
    unwrapping normalizers run before the file-type check.
  - **Dashboard:** coverage families "Traffic safety" and "Context (prices, income, businesses)" (BEA and
    CBP had been listed under "Prices"); Compare panels for youth drinking and traffic deaths.
  - **Not used:** CDC Chronic Disease Indicators, licensed ODbL (an owner decision; see the lead).
- **History since 2000, batch 2** (expansion step 4).
  - **Virginia grocery wine** is verified for every day from 1997-07-01: under the general retail
    off-premises wine and beer license of `§ 4.1-209` to 2021-06-30 (eligibility inferred; no outlet type
    named), then under `§ 4.1-206.3` C 1, which names grocery stores. 55 Acts of Assembly chapters
    (source `virginia_legislature`) and two Internet Archive copies of official code pages
    (`virginia_archived_code_pages`).
  - **Version ledger:** a new markup convention, `va_lis_html_italic_strike`, reads HTML chapters (`<i>`
    insertions, `<s>` deletions); plain HTML pages are read without tags; a cross-check row may be undated,
    a value version may not.
  - **Arkansas:** the grocery store wine permit (Act 508 of 2017) is anchored on 2017-10-01 (source
    `arkansas_legislature`); later days are not yet verified.
  - **Georgia and Tennessee after 2016:** recorded as leads with the manual steps (no free route for
    Georgia; the Tennessee Secretary of State host still answers 403).
  - **Reproducibility:** new normalizer `strip_lis_page_variants` for Virginia Law Library pages, whose
    request date and footer vary between requests; the two Virginia code-page pins were moved to the
    normalized form of the same bytes.

## Research dashboard (unreleased; branch `research-dashboard`, 2026-10-07)

A local, read-only research dashboard and the data it needed. Not published.

- **Dashboard.** `web/` (Vite, React, TypeScript, Recharts; npm with a lockfile) has five views:
  - Coverage: a jurisdiction-by-year matrix with explicit states and family counts with denominators, plus a
    research queue;
  - Policy timeline: verified day runs only, with snapshots, ledger status and evidence;
  - Compare: state-level comparisons with an availability table that says why each comparison holds, is
    limited, or is disabled;
  - Revenue: separate fiscal components, conversions only where their inputs exist, policy markers and
    transition periods;
  - Sources: held files and leads not held.

  It also has a worked example, a definitions page and filtered CSV bundles with a README.
  See `docs/research-dashboard/README.md`.
- **Export.** `alcohol-data dashboard export` writes deterministic JSON from the built database and the
  curated registers to `web/public/data/` (git-ignored). Constant-dollar and per-person conversions are
  computed in Python with the canonical conventions and carry their input IDs. A test pins them to the
  canonical T10 derivations.
- **New curated registers** (`data/curated/research/`):
  - research gaps, in queue order;
  - source leads not held, with what was tried;
  - policy snapshots (the 1992 volume, never stretched into an interval);
  - operational-date overlay.
- **Tennessee Department of Revenue collections** (new source `tennessee_dor_collections`).
  - June editions FY2010-FY2025, parsed from the fiscal-year-to-date page by `adapters/tn_dor_collections.py`.
    Every ALCOHOLIC BEVERAGES class must add up to its printed TOTAL.
  - Five new measures: wine tax (account 11002 while printed "Wine Tax", FY2010-FY2017), account 11002 as
    "Wine Tax & High Alcohol Beer" (FY2018 on, not wine-only), the winery wine tax, the wine enforcement tax,
    and the class total.
  - 64 observations.
- **Utah Digests of Legislation 2001 and 2002** registered and pinned. They are not parsed and extend
  nothing.
- **Worked example: Tennessee 2016 food-store wine** (`config/dashboard/cases/`). Selection and exclusions
  (Pennsylvania 2016, Colorado 2023) are in `docs/research-dashboard/case-study-selection.md`. Every
  descriptive sentence is tied to a claim that the test suite re-checks against the database.
- 176 Python tests and 27 web tests.

## 0.2.0-preview (unreleased; local build 2026-10-07)

Utah legal history extended before 2014 (source-expansion plan, packages 1-6). Not published.

- Title 32A code pages: the Legislature's own section pages as captured by the Internet Archive
  (2008-07-10, 2010-07-29) are pinned for the eight predecessors. Every Title 32A text rebuilt from session
  laws matches them on the capture date (now `reconciled`), and they supply 32A-12-202 and 32A-3-104, which
  no bill printed. The grocery-wine and package-agency intervals now start 2003-05-05; new Title 32A
  dependency and exception rows.
- Review packet (`docs/review/utah-policy-review-packet.md`) and Utah source catalog
  (`docs/sources/utah-historical-source-catalog.md`), generated by `alcohol-data legal review-packet-utah`
  and shipped in the release docs with the missing-records list.

- Utah source expansion, package 4 (Title 32A). The Legislature's 2010 recodification table is pinned and
  parsed into a provision crosswalk (`utah_title32a_crosswalk.csv`, 414 mappings, all
  `finding_aid_unreviewed`). The 12 bills of 2003-2009 that amended the tracked sections' Title 32A
  predecessors are pinned, and those sections are rebuilt to their 2011-07-01 repeal. Reconstruction now
  treats a session's bills as amending the session-start text, handles subsection-level split effective
  dates, adopts the next official print (as reconstructed) where same-session bills conflict without a
  coordination clause, archives text that never operated, and records before-text differences that change
  no check. New `CHECKS_32A` and `CLAIMS_32A`; claims are verified under whichever title is in force. The
  beer-definition ceiling and the corroborating supply-chain claim are verified from 2003-05-05. The
  grocery-wine and package-agency claims stay unverified before 2011-07-01: no available record prints
  32A-12-202 or 32A-3-104 (added to `docs/gaps/utah-missing-records.md`).
- Utah source expansion, package 5 (beer tax). The session inventory now runs from 2002 S4 to 2013 S2:
  33 sessions, Digests 2003-2014 against the passed-bill indexes. The parser reads the pre-2010 layouts:
  year-less special-session headers, descriptions on the title line, chapter-only lines, glued bill
  numbers, the older "This act affects sections" header and "Chapters N, Laws of Utah YYYY" histories,
  and page markers inside bill text. 2003 S.B. 66 (ch. 307, effective 2003-05-05) is pinned. 59-15-101 is
  rebuilt from it and matches 2010 S.B. 167's print word for word. Beer tax verified from 2003-05-05: new
  interval `ut_beer_tax_1100` ($11, known from 2003-05-05, ended 2003-07-01). `ut_beer_tax_1280` now
  starts 2003-07-01. New claim `ut_beer_tax_2003_schedule` and checks `beer_tax_rate_before_2003_07_01`
  and `beer_tax_flat_rate`. The 1992 annotated Title 59 volume is registered for manual import (automated
  download refused). Records needed for earlier years and draft requests (unsent) are in
  `docs/gaps/utah-missing-records.md`.
- Utah source expansion, packages 2 and 3 (2011-07-01 to 2013-12-31). 2010 S.B. 167 (Laws of Utah 2010
  ch. 276) pinned with its effective-date clause (Title 32B takes effect 2011-07-01). Every 2010-2013
  general and special session is inventoried from the Digests of Legislation and cross-checked against
  the passed-bill indexes; three bills the 2014 digest omits were read from their enrolled text. Five bills
  changed a tracked section. The text in force is reconstructed from the enrolled bills' insertions and
  struck deletions. Pre-commencement amendments are applied before the first operative day. Same-day
  amendments are merged without ordering by bill number: definition by definition with numbering set
  aside where both bills renumber. Each state is checked against the next official print and the
  2014-01-01 code. New `utah_session_laws` source (23 files),
  `metadata/legal_history/utah_session_inventory.csv`, `utah_enactments.csv`,
  `utah_reconstructed_versions.csv`; `legal ledger-utah` writes them and splits claim runs by temporal
  status. Utah grocery-wine, package-agency, beer-ceiling and beer-tax intervals now start 2011-07-01
  (FY2012-FY2014 fully known). pypdf is now a runtime dependency (digest text).
- Utah source expansion, package 1 (audit). Grocery-wine claim narrowed to the ordinary off-premise retail
  authorization (`ordinary_grocery_wine_authorization`: not_authorized / conditional_or_special_channel); its
  indispensable dependencies are 32B-1-102, 32B-7-201 and 32B-4-402, with supply-chain provisions demoted to
  corroboration. Package agencies (32B-2-601, -603) coded as a separate special channel. New curated
  claim_dependencies and claim_exceptions registers. Policy `review_status` replaced by independent
  extraction, temporal, legal-review and claim status fields; validation rejects AI or machine entries
  recorded as human review. Explicit `as_of_date` (2026-10-06, America/Denver); exposure rows gain
  `future_days` and min/max bounds; new `policy_segments` table keeps known, unknown and disputed runs.
  Schema 1.1.0.
- Utah legal history: every Historical Code version since 2014-01-01 of six sections is pinned and checked
  (`alcohol-data legal discover-utah`, `legal ledger-utah`); Utah grocery-wine, beer-ceiling and beer-tax
  intervals are now verified day by day from 2014-01-01 (previously from 2019 or 2026). A test keeps curated
  intervals inside the verified days.
- Corrected Utah grocery-wine evidence: 32B-4-401(1) binds on-premise retail licensees, not grocery stores;
  replaced by the liquor supply-chain provisions (32B-4-401(2), 32B-11-208, 32B-11-608) and 32B-4-402.
- Tennessee 2014 Public Chapter 554 imported (manual download) and all Tennessee intervals recoded from the
  enacted text: food-store wine barred from signing (2014-03-20) until 2016-07-01, then by local option;
  added package-store beer sales (2014-07-01) and the Unfair Wine Sales Law (2016-07-01) as concurrent
  changes. 12 intervals, 31 evidence rows.
- `import-asset` refuses a file whose hash differs from an existing pin unless `--update-pin` is given.
- Pinned, unparsed documents absent from the local cache are recorded `pinned_not_local`.
- New test checks policy evidence excerpts against the pinned documents when present.

## 0.1.0-preview (unreleased; local build 2026-10-06)

First research preview.

- Acquisition with per-host rate limits, retries, format checks, SHA-256 pins, offline mode and manual
  import; OS trust store for TLS.
- Adapters: Census population estimates (four series), NIAAA apparent consumption (reports #124 and #122),
  CDC BRFSS prevalence (1995-2025, alcohol class), Census State Government Tax Collections (historical
  database and FY2023-FY2025 flat files), BLS CPI-U.
- Hand-transcribed Utah DABS financial summaries (FY2020-FY2025), unreviewed.
- Ten policy intervals for Utah and Tennessee with evidence; exposure by calendar and state fiscal year.
- Canonical DuckDB schema, preferred-value selection with every candidate kept, derived per capita and
  constant-dollar tax measures, lineage, coverage, validation (release gates and reconciliations),
  deterministic CSV/Parquet/DuckDB exports, release packaging.
