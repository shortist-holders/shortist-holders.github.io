/* Visual chrome for the prebuilt /swap/ app. Does not change wallet or swap logic. */
(function () {
  var LOGO = "/assets/sh-diamond-white.png";

  function ensureBackground() {
    if (!document.body) return;
    if (!document.body.querySelector(":scope > .bg")) {
      var bg = document.createElement("div");
      bg.className = "bg";
      var grid = document.createElement("div");
      grid.className = "grid";
      document.body.insertBefore(grid, document.body.firstChild);
      document.body.insertBefore(bg, document.body.firstChild);
    }
  }

  function ensureBrand(header) {
    if (!header || header.querySelector(".brand")) return;
    var brand = document.createElement("a");
    brand.className = "brand";
    brand.href = "/";
    brand.innerHTML =
      '<img alt="SH" src="' + LOGO + '" width="202" height="278">' +
      '<div class="name">Shortist Holders <span>(SH)</span></div>';
    header.insertBefore(brand, header.firstChild);
  }

  function ensureFooter(root) {
    if (!root || root.querySelector("footer.foot")) return;
    var wrap = root.querySelector(".wrap") || root;
    var foot = document.createElement("footer");
    foot.className = "foot";
    foot.innerHTML =
      '<div class="l"><img alt="SH" src="' + LOGO + '"> Shortist Holders (SH) · Sui</div>' +
      '<div class="r">#HodlSH</div>';
    wrap.appendChild(foot);
  }

  function sync() {
    ensureBackground();
    var header = document.querySelector("header.top");
    ensureBrand(header);
    var root = document.getElementById("root");
    if (root && root.querySelector("header.top")) ensureFooter(root);
  }

  var obs = new MutationObserver(sync);
  obs.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", sync);
  } else {
    sync();
  }
})();
