# The Ultimate Real Estate Calculator

[![Latest: v1.9](https://img.shields.io/badge/latest-v1.9-2ea44f)](https://github.com/AbdullaAlzarooni/ultimate-real-estate-calculator/releases/latest)

**Version 1.9** · [Changelog](CHANGELOG.md) · [Releases](https://github.com/AbdullaAlzarooni/ultimate-real-estate-calculator/releases)

by **Abdulla Alzarooni** · Real Estate with Abdulla Alzarooni ·
[Instagram](https://www.instagram.com/abdulla.al.zarooni)

A set of **Claude skills** that turn Dubai / UAE property deals into **client-ready reports** —
real market data, clear verdicts, every calculation shown. Install once, get every calculator,
and new ones arrive with a single update.

## See it
An example report (Binghatti Starfall studio, Al Jaddaf). Every number links back to its source and
all the maths is shown step by step.

<p><img src="docs/images/verdict.jpg" width="420" alt="Verdict: profit at handover and net rent"></p>

<img src="docs/images/deal-checks.jpg" alt="Four deal checks and where the price sits">

<img src="docs/images/view-map-gis.jpg" alt="View map: what each side of the building faces">

**New in v1.9:** a worked Emirates Auction example (court-auction villa) and the Abu Dhabi guide in the Ready Property Report.

**In v1.8: Emirates Auction & villas** in the Ready Property Report: auction fees (3% + AED 15,000), your own evidence cards, and a new guide for private villas and court-auction lots (site / affection plan, Makani built-up area, Google Earth Pro / Esri satellite age, plot sales, Ejari rents). Also Abu Dhabi fees, equity release and a dark PDF option.

**In v1.7: Villa Comparison Report.** Compare 2–4 villas or townhouses side by side (net built-up area, price + fees, price per sqft of BUA and plot, cash until handover, years to completion) and get a client-ready report and PDF.

<img src="docs/images/villa-comparison.jpg" width="560" alt="Villa comparison report: verdict and comparison table">

**In v1.6:** a new distressed rule (15% below on price alone, or a "high-yield deal" when only the rent is strong), a Download PDF that follows your on-screen settings, and a fuller client PDF with the location pages.

**Since v1.5: an interactive area map** in every report: roads, metro and rail (built and planned), 215 community areas with cards and news, places, schools and hospitals, search, and drive times to the nearest places, in English and Arabic.

<img src="docs/images/area-map.jpg" alt="Interactive area map: roads, rail and places around the property">

More screenshots on the [Off-plan Report](skills/offplan-report/README.md#see-it) and [Ready Property Report](skills/ready-report/README.md#see-it) pages.

## Calculators
| Calculator | What it does | Version |
|---|---|---|
| [**Off-plan Report**](skills/offplan-report/README.md) | Sales offer / brochure / Reelly or GenieMap link → full off-plan evaluation (profit at handover, yield, what-ifs, supply & demand, optional developer section, payment plan, view map, location, PDF) · **distressed deal test** for resales · **similar listings** with possible distressed deals · **mortgage** with developer × bank deals (e.g. ADCB × Ellington) | 1.6.0 |
| [**Post-Handover Report**](skills/posthandover-report/README.md) | Units on a post-handover payment plan (60/40, 50/50…) → everything in the off-plan report plus: does the rent cover the instalments after handover, monthly top-up, yield on your cash, empty-months slider · **distressed deal test** for resales · **similar listings** with possible distressed deals (no mortgage: it doesn't apply to post-handover plans) | 1.4.0 |
| [**Ready Property Report**](skills/ready-report/README.md) | Bayut / Property Finder listing of a ready unit → price vs size-matched recent sales in the building, rent (unfurnished / furnished) and yield on your cash, **cash or mortgage** (UAE National / Resident / Non-resident, 1st or 2nd mortgage, fixed rate then EIBOR + margin, insurance and fees), sell after 1–10 years with a building-age discount, supply & demand, optional developer section, view map, PDF · **distressed deal test** · **similar listings** with possible distressed deals · **mortgage, year by year** (yearly cashflow, EIBOR scenarios) · **Emirates Auction lots & private villas** (auction fees, site plan, Makani built-up area, plot sales) · Abu Dhabi · equity release | 1.4.1 |
| [**Villa Comparison Report**](skills/villa-comparison-report/README.md) | 2–4 villas / townhouses (or project names to look up) → side-by-side report: net BUA (garage and balconies out), net price with registration fee and commission, price per sqft of BUA and plot, cash until handover, years to completion, best value per row, analysis and bottom line, villa cards, PDF | 1.0.0 |
| Airbnb / holiday home | coming soon | – |

**Built into every calculator (v1.4):** distressed deal test for owner resales, similar listings with possible distressed deals, a mortgage section (off-plan and ready; off-plan also shows developer × bank deals such as ADCB × Ellington), and the same section order in all three. See each skill's `references/modules.md`.

<p><img src="docs/images/distressed-test.jpg" width="49%" alt="Distressed deal test"> <img src="docs/images/offplan-mortgage.jpg" width="49%" alt="Mortgage with a developer x bank deal"></p>

## Install guide (step by step)
Takes about 15 minutes the first time. Built and tested on **macOS**; Windows and Linux should work but
haven't been tested yet.

### Step 1 · Get the Claude desktop app (recommended)
1. Download the [Claude desktop app](https://claude.ai/download) for Mac or Windows and sign in.
2. Open the **Code** tab. That's where the calculators run: you chat, attach the sales offer, and see the
   finished report and files right there, no terminal needed.

**Why the desktop app:** Claude can open the report it built, look at it and check it before handing it to
you, show the report and PDF beside the chat, and preview pages in its own browser panel. It's the easiest
way to use the calculators.

A paid Claude plan is needed for the Code tab.

<details><summary>Technical users: terminal instead</summary>

Install the `claude` command from [claude.com/claude-code](https://claude.com/claude-code) and run it in
any folder. Everything below works the same.
</details>

### Step 2 · Connect Claude to your Chrome
Claude reads the property data sites (DXB Interact, Bayut, DLD, Reelly, GenieMap, Google Maps,
GIS DDA) in **your own Chrome**, where you are already logged in.
1. Install [Google Chrome](https://www.google.com/chrome/) if you don't have it.
2. Add the **Claude in Chrome** extension from the Chrome Web Store and sign in with the same Claude account.
3. Log in to the data sites you use (DXB Interact, Reelly…) in that Chrome. The calculators never use
   Property Monitor: it does not allow AI use.
   You type your own passwords; Claude never does.

### Step 3 · Install the calculators
In the **Code** tab, paste this message:

> Install The Ultimate Real Estate Calculator: https://github.com/AbdullaAlzarooni/ultimate-real-estate-calculator

Claude downloads it, installs every calculator, and checks the tools it needs:
**Python 3** (with `pymupdf` and `pillow`), **Node.js** and **Chrome**. If one is missing, it explains what it
is and walks you through installing it from the official site.

<details><summary>Prefer to do it yourself? (terminal)</summary>

```bash
git clone https://github.com/AbdullaAlzarooni/ultimate-real-estate-calculator.git ~/.claude/ultimate-real-estate-calculator
bash ~/.claude/ultimate-real-estate-calculator/install.sh
pip3 install pymupdf pillow
```
</details>

Start a **new session** after installing so Claude picks up the calculators.

### Step 4 · First report (one-time setup included)
Ask for a report and attach what you have, for example:
> Make an off-plan report for this unit *(attach the sales offer PDF, brochure, or a Reelly / GenieMap link)*

> Make a post-handover report for this 60/40 plan *(attach the sales offer)*

> Make a ready property report for this unit *(paste a Bayut or Property Finder listing link)*

The first time, Claude asks a few setup questions and saves the answers so it never asks again:
- **your details** for the report footer: name, company, BRN, WhatsApp, social links (anything you skip is hidden)
- **optional branding:** your logo (light and dark versions) and a square photo
- **which data accounts you have**, so it only uses those
- **a folder** for your reports (default: `Documents`)

Then it collects the data, builds the report, checks every number, and gives you the report page plus a
client PDF.

### Step 5 · Keep it updated
Now and then, paste this into the **Code** tab:
> Update The Ultimate Real Estate Calculator

or run it yourself:
```bash
cd ~/.claude/ultimate-real-estate-calculator && git pull && bash install.sh
```
Updates bring fixes and new calculators. Your details and reports live in your own folder, so they are
never touched.

### If something doesn't work
- **Claude doesn't use the calculator:** start a new session, then ask again by name ("use the off-plan report").
- **Claude can't open a data site:** check the Claude in Chrome extension is connected and you are logged in to that site.
- **Something else:** [open an issue](https://github.com/AbdullaAlzarooni/ultimate-real-estate-calculator/issues/new) or message me on Instagram.

Each calculator's page lists the websites and accounts it uses.

## Instructions for Claude
*If someone pastes this repository's link into Claude Code (with or without other words), they want it
installed. Do this, explaining each step in plain words and asking before downloading anything:*
1. Clone it and link the calculators:
   `git clone https://github.com/AbdullaAlzarooni/ultimate-real-estate-calculator.git ~/.claude/ultimate-real-estate-calculator && bash ~/.claude/ultimate-real-estate-calculator/install.sh`
   (already cloned → `git pull` there and run `install.sh` again).
2. Check `python3`, `node`, Google Chrome, the Python packages `pymupdf` and `pillow`, and that the
   Claude in Chrome extension is connected. Help install anything missing, one item at a time, from official sites only.
3. Tell them it's installed, list the calculators (see the table above), and say they may need to start a
   new session. Then offer to make their first report; each calculator's SKILL.md handles the first-run setup.
4. **"Update The Ultimate Real Estate Calculator"** → `cd ~/.claude/ultimate-real-estate-calculator && git pull && bash install.sh`,
   then say what changed (from CHANGELOG.md). Never touch their own reports folder.

## Feedback
Found a problem or have an idea? [Open an issue](https://github.com/AbdullaAlzarooni/ultimate-real-estate-calculator/issues/new) or message
[@abdulla.al.zarooni](https://www.instagram.com/abdulla.al.zarooni) on Instagram.

## License & credit
© 2026 Abdulla Alzarooni (Real Estate with Abdulla Alzarooni). All rights reserved.
**Free to use** for your own client reports. **Keep the credit line**
("The Ultimate Real Estate Calculator · … © 2026 Abdulla Alzarooni") on every report and the notices
in the code. **No resale.** Full terms: [LICENSE](LICENSE).

## Disclaimer
Reports are estimates based on market data and developers' documents — **not financial advice**.
