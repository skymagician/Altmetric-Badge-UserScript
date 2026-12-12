// ==UserScript==
// @name         Altmetric Badge
// @name:en      Altmetric Badge
// @name:zh      Altmetric 徽章
// @namespace    http://tampermonkey.net/
// @version      2.4.0
// @description  Automatically shows the Altmetric badge on academic publisher websites. Embedded icon, works without access to Google.
// @author       skymagician
// @match        https://webvpn.zju.edu.cn/*
// @match        https://doi.org/*
// @match        https://*.sciencedirect.com/*
// @match        https://*.nature.com/*
// @match        https://*.wiley.com/*
// @match        https://*.springer.com/*
// @match        https://*.tandfonline.com/*
// @match        https://academic.oup.com/*
// @match        https://*.aeaweb.org/*
// @match        https://*.sagepub.com/*
// @match        https://*.cambridge.org/*
// @match        https://ieeexplore.ieee.org/*
// @match        https://*.acm.org/*
// @match        https://*.pnas.org/*
// @match        https://*.sciencemag.org/*
// @match        https://*.science.org/*
// @match        https://*.jamanetwork.com/*
// @match        https://*.bmj.com/*
// @match        https://*.uchicago.edu/*
// @match        https://arxiv.org/*
// @match        https://*.plos.org/*
// @match        https://*.mdpi.com/*
// @match        https://*.frontiersin.org/*
// @match        https://*.biomedcentral.com/*
// @match        https://*.springeropen.com/*
// @match        https://*.hindawi.com/*
// @match        https://peerj.com/*
// @match        https://elifesciences.org/*
// @match        https://f1000research.com/*
// @match        https://*.copernicus.org/*
// @match        https://royalsocietypublishing.org/*
// @match        https://*.cell.com/*
// @match        https://*.thelancet.com/*
// @match        https://*.nejm.org/*
// @match        https://*.ahajournals.org/*
// @match        https://journals.lww.com/*
// @match        https://journals.asm.org/*
// @match        https://journals.physiology.org/*
// @match        https://*.jmir.org/*
// @match        https://karger.com/*
// @match        https://*.thieme-connect.com/*
// @match        https://*.thieme-connect.de/*
// @match        https://pubs.acs.org/*
// @match        https://pubs.rsc.org/*
// @match        https://journals.aps.org/*
// @match        https://iopscience.iop.org/*
// @match        https://pubs.aip.org/*
// @match        https://opg.optica.org/*
// @match        https://*.spiedigitallibrary.org/*
// @match        https://ascelibrary.org/*
// @match        https://journals.ametsoc.org/*
// @match        https://*.annualreviews.org/*
// @match        https://*.jstor.org/*
// @match        https://pubsonline.informs.org/*
// @match        https://psycnet.apa.org/*
// @match        https://*.emerald.com/*
// @match        https://*.degruyter.com/*
// @match        https://*.degruyterbrill.com/*
// @match        https://brill.com/*
// @match        https://direct.mit.edu/*
// @match        https://read.dukeupress.edu/*
// @match        https://*.ssrn.com/*
// @match        https://*.biorxiv.org/*
// @match        https://*.medrxiv.org/*
// @match        https://pubmed.ncbi.nlm.nih.gov/*
// @match        https://pmc.ncbi.nlm.nih.gov/*
// @match        https://www.ncbi.nlm.nih.gov/pmc/*
// @match        https://europepmc.org/*
// @match        https://*.nber.org/*
// @match        https://*.elgaronline.com/*
// @match        https://elibrary.imf.org/*
// @match        https://www.elibrary.imf.org/*
// @match        https://*.nowpublishers.com/*
// @match        https://muse.jhu.edu/*
// @match        https://*.ingentaconnect.com/*
// @include      https://webvpn.*.edu.cn/*
// @grant        GM_addStyle
// @grant        GM_openInTab
// @grant        GM.openInTab
// @icon         data:image/png;base64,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
// @license      MIT
// @downloadURL  https://raw.githubusercontent.com/skymagician/Altmetric-Badge-UserScript/main/Altmetric-Badge.user.js
// @updateURL    https://raw.githubusercontent.com/skymagician/Altmetric-Badge-UserScript/main/Altmetric-Badge.user.js
// ==/UserScript==

(function () {
    'use strict';
    // === Config ===
    // Embedded Altmetric logo (128x128 PNG), no network request needed
    const LOGO_URL = "data:image/png;base64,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";
    const BOTTOM_DISTANCE = "30px";
    const AUTO_OPEN = false;

    const css = `
        #altmetric-master-btn { position: fixed; bottom: ${BOTTOM_DISTANCE}; right: 0; z-index: 2147483647; background: #fff; border: 1px solid #ddd; border-right: none; padding: 8px; border-radius: 8px 0 0 8px; cursor: pointer; box-shadow: -2px -2px 10px rgba(0,0,0,0.1); width: 48px; height: 48px; transition: all 0.2s ease; display: flex; align-items: center; justify-content: center; user-select: none; }
        #altmetric-master-btn:hover { width: 58px; background: #fcfcfc; box-shadow: -2px -4px 12px rgba(0,0,0,0.15); }
        #altmetric-master-btn img { width: 32px; height: 32px; object-fit: contain; transition: transform 0.3s ease; }
        #altmetric-master-btn:active img { transform: scale(0.9); }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        #altmetric-master-btn.is-loading img { animation: spin 0.8s linear infinite; opacity: 0.8; }
    `;
    const styleEl = document.createElement("style");
    styleEl.innerHTML = css;
    document.head.appendChild(styleEl);

    var btn = document.createElement("div");
    btn.id = "altmetric-master-btn";
    btn.title = "Toggle Altmetric Badge";
    btn.innerHTML = `<img src="${LOGO_URL}" alt="Altmetric">`;
    document.body.appendChild(btn);

    // Altmetric bookmarklet renders the panel as #altmetric-wrapper > #alt_overlay
    var SCRIPT_SEL = 'script[src*="d1bxh8uas1mnw7.cloudfront.net"]';
    var isToggling = false;
    var isLoading = false;
    var fallbackDone = false;

    // === Fallback: when the page's CSP blocks Altmetric (e.g. NBER), open the details page in a new tab ===
    function getMeta(names) {
        for (var i = 0; i < names.length; i++) {
            var el = document.querySelector('meta[name="' + names[i] + '" i]');
            if (el && el.content) return el.content.trim();
        }
        return '';
    }
    function findDoi() {
        var cands = [getMeta(['citation_doi', 'prism.doi', 'bepress_citation_doi', 'dc.identifier', 'dc.identifier.doi']),
                     decodeURIComponent(location.pathname)];
        for (var i = 0; i < cands.length; i++) {
            var m = cands[i].match(/10\.\d{4,9}\/[^\s?#"<>]+/);
            if (m) return m[0];
        }
        return '';
    }
    function getDetailsUrl() {
        var base = 'https://www.altmetric.com/details.php?';
        var doi = findDoi();
        if (doi) return base + 'doi=' + encodeURIComponent(doi);
        var arxiv = getMeta(['citation_arxiv_id']);
        if (arxiv) return base + 'arxiv_id=' + encodeURIComponent(arxiv);
        var pmid = getMeta(['citation_pmid']);
        if (pmid) return base + 'pmid=' + encodeURIComponent(pmid);
        return '';
    }
    function openTab(url) {
        // GM APIs open the tab even though we're no longer inside the click handler (no popup blocker)
        if (typeof GM !== 'undefined' && GM.openInTab) return GM.openInTab(url, false);
        if (typeof GM_openInTab === 'function') return GM_openInTab(url, false);
        window.open(url, '_blank');
    }
    function fallback() {
        if (!isLoading || fallbackDone) return;
        fallbackDone = true;
        stopLoading();
        var url = getDetailsUrl();
        if (url) {
            btn.title = 'This site blocks the Altmetric panel. Click to open the Altmetric page in a new tab.';
            openTab(url);
        } else {
            btn.title = 'This site blocks the Altmetric panel, and no DOI / arXiv ID / PubMed ID was found on this page.';
        }
    }
    document.addEventListener('securitypolicyviolation', function (e) {
        var u = e.blockedURI || '';
        if (u.indexOf('d1bxh8uas1mnw7.cloudfront.net') !== -1 || u.indexOf('altmetric.com') !== -1) fallback();
    });

    var stopLoading = function () {};
    function getPanel() { return document.querySelector('#altmetric-wrapper #alt_overlay'); }
    function closePanel() {
        var closeLink = document.querySelector('#altmetric-wrapper .close-overlay');
        if (closeLink) closeLink.click(); // use Altmetric's own close (slide-up animation)
        setTimeout(function () {
            var wrapper = document.getElementById('altmetric-wrapper');
            if (wrapper) wrapper.remove();
            document.querySelectorAll(SCRIPT_SEL).forEach(function (s) { s.remove(); });
            isToggling = false;
        }, 300);
    }
    btn.onclick = function (e) {
        e.stopPropagation(); e.preventDefault();
        if (isToggling) return;
        isToggling = true;
        if (getPanel()) { closePanel(); }
        else if (fallbackDone) { isToggling = false; var url = getDetailsUrl(); if (url) openTab(url); }
        else { loadScript(); }
    };

    function loadScript() {
        btn.classList.add('is-loading');
        isLoading = true;
        document.querySelectorAll(SCRIPT_SEL).forEach(function (s) { s.remove(); });
        var oldWrapper = document.getElementById('altmetric-wrapper');
        if (oldWrapper) oldWrapper.remove();
        var script = document.createElement("script");
        script.setAttribute("src", "https://d1bxh8uas1mnw7.cloudfront.net/assets/content.js?" + Date.now());
        script.setAttribute("type", "text/javascript");
        script.setAttribute("async", "true");
        script.onerror = fallback; // fired when CSP or the network blocks content.js
        document.body.appendChild(script);
        var done = function () { clearInterval(checkTimer); clearTimeout(timeout); btn.classList.remove('is-loading'); isToggling = false; isLoading = false; };
        stopLoading = done;
        var checkTimer = setInterval(function () {
            if (!getPanel()) return;
            done();
            // Altmetric's slideDown animation occasionally never starts, leaving the panel hidden
            setTimeout(function () { var o = getPanel(); if (o && getComputedStyle(o).display === 'none') o.style.display = 'block'; }, 1500);
        }, 200);
        var timeout = setTimeout(done, 8000);
    }
    if (AUTO_OPEN) { isToggling = true; setTimeout(loadScript, 1500); }
})();
