# Airbnb Report

[![Latest: 1.0.0](https://img.shields.io/badge/latest-1.0.0-2ea44f)](CHANGELOG.md)

What would this apartment really make on Airbnb? A client-ready report and PDF for **Dubai and Abu Dhabi**:
52 weeks of real Airbnb nightly rates, occupancy measured on Airbnb's host page, every real cost (Airbnb fee,
management, maintenance, tourism fee, service charge, furniture), 4 cases from today's market to a fact-based
upside, Airbnb vs long-term rent, mortgage and equity release.

<img src="../../docs/images/site/airbnb-hero.jpg" alt="Airbnb report: verdict">

<img src="../../docs/images/site/airbnb-rates.jpg" alt="Airbnb report: 52 weeks of nightly rates">

**How to use:** give Claude the unit (a listing link, sales offer or price list) and say cash or mortgage. Claude
reads the Airbnb prices, the host page and the rents and returns the report. See [SKILL.md](SKILL.md) and
`references/`.

**Dubai or Abu Dhabi:** set `emirate` in the data file. Registration (DLD 4% / DARI 2%), admin fees, tourism fee
(Tourism Dirham / 6% DCT fee) and mortgage fees switch automatically.

Version 1.0.0 · [Changelog](CHANGELOG.md)
