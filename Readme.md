# Altmetric Badge for Research Papers 🍩

## 📖 Introduction

This is a **Tampermonkey/Userscripts** user script that automatically displays the **Altmetric Badge** (the colorful donut) on major academic publisher websites.

It is designed to help researchers quickly assess the social impact, news coverage, and policy citations of a paper without leaving the page.

### Why this script?
* **WebVPN Support:** Compatible with university proxy systems (`webvpn.<university>.edu.cn`, e.g., `webvpn.zju.edu.cn`).
* **Works Everywhere:** One script for all users, including mainland China. The icon is embedded, so no requests go to Google.

## ✨ Features

* **Broad Support:** Works on 60+ publishers and databases, including ScienceDirect, Nature, Cell, The Lancet, NEJM, Wiley, Springer, IEEE, ACS, RSC, APS, IOP, Taylor & Francis, Oxford Academic, PNAS, AAAS/Science, PLOS, MDPI, Frontiers, JSTOR, PubMed / PMC, arXiv, bioRxiv / medRxiv, and more.
* **Economics:** AEA journals, Econometrica (Wiley), JPE (UChicago), QJE / REStud (Oxford), REStat (MIT Press), SSRN, NBER, Edward Elgar, IMF eLibrary, Now Publishers, Project MUSE, and more.
* **Smart Toggle:** A floating button sits in the bottom-right corner. Click it to open the Altmetric panel, click it again to close it.
* **Fallback for Restricted Sites:** On sites whose security policy blocks the Altmetric panel (e.g., NBER), the button opens the paper's Altmetric page in a new tab instead (found via the page's DOI, arXiv ID, or PubMed ID).
* **No Google Requests:** The Altmetric logo is embedded as Base64, so it always displays, even without access to Google services.

## 📥 Installation

First, make sure you have installed a script manager like **Tampermonkey** (Chrome/Edge/Firefox) or **Userscripts** (Safari).

Then install the script:

👉 **[Install Altmetric Badge](https://raw.githubusercontent.com/skymagician/Altmetric-Badge-UserScript/main/Altmetric-Badge.user.js)**

*(Click the link above and your script manager should ask to install it automatically)*

### ⚠️ Upgrading from v1.x (CN / Global versions)

Since v2.0, the separate **CN** and **Global** versions have been merged into a single script, `Altmetric-Badge.user.js`. The old files have been removed, so the old versions **will no longer receive updates**.

If you installed **Altmetric Badge (CN)** or **Altmetric Badge (Global)**:

1. Delete the old script in your script manager.
2. Install the new version using the link above.

## 🤖 Credits & Acknowledgements

This project was developed with the assistance of **Google Gemini**.
Gemini acted as a technical co-pilot, contributing to:
* **Compatibility:** Creating the Base64 icon solution for network independence.
* **Documentation:** Drafting the release notes and documentation.

Later versions were developed with the assistance of **Claude** (Anthropic), via Claude Code, contributing to:
* **Bug Fix:** Making the logo button a real toggle, so a second click closes the Altmetric panel.
* **Unification:** Merging the CN and Global versions into a single script with an embedded logo.
* **Reliability:** Making sure the panel always becomes visible after loading.

## ⚖️ Disclaimer

1.  **Unofficial Tool:** This script is an independent open-source project and is **not** affiliated with Altmetric LLP.
2.  **Data Source:** All data is fetched directly from Altmetric's public embed API.
3.  **License:** MIT License.