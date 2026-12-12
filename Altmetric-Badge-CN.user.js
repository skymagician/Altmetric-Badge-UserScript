// ==UserScript==
// @name         Altmetric Badge (CN)
// @namespace    http://tampermonkey.net/
// @version      1.2
// @description  Automatically shows the Altmetric badge on academic publisher websites (China-Optimized). Uses Base64 icon for fast loading without VPN.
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
// @grant        GM_addStyle
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cGF0aCBkPSJNNTAgNTAgTDUwIDAgQTUwIDUwIDAgMCAxIDEwMCA1MCBaIiBmaWxsPSIjRkYzQjMwIi8+PHBhdGggZD0iTTUwIDUwIEwxMDAgNTAgQTUwIDUwIDAgMCAxIDUwIDEwMCBaIiBmaWxsPSIjRjFDNDBGIi8+PHBhdGggZD0iTTUwIDUwIEw1MCAxMDAgQTUwIDUwIDAgMCAxIDAgNTAgWiIgZmlsbD0iIzAwN0FGRiIvPjxwYXRoIGQ9Ik01MCA1MCBMMCA1MCBBNTAgNTAgMCAwIDEgNTAgMCBaIiBmaWxsPSIjMDBBOUNDIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iMjUiIGZpbGw9IiNGRkZGRkYiLz48L3N2Zz4=
// @license      MIT
// @downloadURL  https://raw.githubusercontent.com/skymagician/Altmetric-Badge-UserScript/main/Altmetric-Badge-CN.user.js
// @updateURL    https://raw.githubusercontent.com/skymagician/Altmetric-Badge-UserScript/main/Altmetric-Badge-CN.user.js
// ==/UserScript==

(function () {
  "use strict";
  // === Config ===
  // SVG Base64 Icon (Network Independent)
  const LOGO_BASE64 =
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cGF0aCBkPSJNNTAgNTAgTDUwIDAgQTUwIDUwIDAgMCAxIDEwMCA1MCBaIiBmaWxsPSIjRkYzQjMwIi8+PHBhdGggZD0iTTUwIDUwIEwxMDAgNTAgQTUwIDUwIDAgMCAxIDUwIDEwMCBaIiBmaWxsPSIjRjFDNDBGIi8+PHBhdGggZD0iTTUwIDUwIEw1MCAxMDAgQTUwIDUwIDAgMCAxIDAgNTAgWiIgZmlsbD0iIzAwN0FGRiIvPjxwYXRoIGQ9Ik01MCA1MCBMMCA1MCBBNTAgNTAgMCAwIDEgNTAgMCBaIiBmaWxsPSIjMDBBOUNDIi8+PGNpcmNsZSBjeD0iNTAiIGN5PSI1MCIgcj0iMjUiIGZpbGw9IiNGRkZGRkYiLz48L3N2Zz4=";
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
  btn.innerHTML = `<img src="${LOGO_BASE64}" alt="Altmetric">`;
  document.body.appendChild(btn);

  // Altmetric bookmarklet renders the panel as #altmetric-wrapper > #alt_overlay
  var SCRIPT_SEL = 'script[src*="d1bxh8uas1mnw7.cloudfront.net"]';
  var isToggling = false;
  function getPanel() {
    return document.querySelector("#altmetric-wrapper #alt_overlay");
  }
  function closePanel() {
    var closeLink = document.querySelector("#altmetric-wrapper .close-overlay");
    if (closeLink) closeLink.click(); // use Altmetric's own close (slide-up animation)
    setTimeout(() => {
      var wrapper = document.getElementById("altmetric-wrapper");
      if (wrapper) wrapper.remove();
      document.querySelectorAll(SCRIPT_SEL).forEach((s) => s.remove());
      isToggling = false;
    }, 300);
  }
  btn.onclick = function (e) {
    e.stopPropagation();
    e.preventDefault();
    if (isToggling) return;
    isToggling = true;
    if (getPanel()) {
      closePanel();
    } else {
      loadScript();
    }
  };

  function loadScript() {
    btn.classList.add("is-loading");
    document.querySelectorAll(SCRIPT_SEL).forEach((s) => s.remove());
    var oldWrapper = document.getElementById("altmetric-wrapper");
    if (oldWrapper) oldWrapper.remove();
    var script = document.createElement("script");
    script.setAttribute(
      "src",
      "https://d1bxh8uas1mnw7.cloudfront.net/assets/content.js?" + Date.now(),
    );
    script.setAttribute("type", "text/javascript");
    script.setAttribute("async", "true");
    document.body.appendChild(script);
    var done = () => {
      clearInterval(checkTimer);
      clearTimeout(timeout);
      btn.classList.remove("is-loading");
      isToggling = false;
    };
    var checkTimer = setInterval(() => {
      if (getPanel()) done();
    }, 200);
    var timeout = setTimeout(done, 8000);
  }
  if (AUTO_OPEN) {
    isToggling = true;
    setTimeout(loadScript, 1500);
  }
})();
