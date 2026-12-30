(() => {
  "use strict";
  const wave = document.querySelector("[data-wave]");
  const heights = [9,16,10,23,34,17,27,41,21,35,46,29,15,36,48,24,14,29,42,19,32,46,21,34,12,27,17,9,19,10];
  if (wave) for (const h of heights) {
    const bar = document.createElement("i");
    bar.style.setProperty("--h", h + "px");
    wave.append(bar);
  }
  const release = window.BAIXADOR_RELEASES || {};
  const button = document.getElementById("windows-download");
  const releaseLink = document.getElementById("windows-releases");
  const status = document.getElementById("windows-status");
  const allowed = value => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && url.hostname === "github.com" && /^\/[^/]+\/[^/]+\/releases\//.test(url.pathname) ? url.href : "";
    } catch { return ""; }
  };
  const download = allowed(release.windowsDownloadUrl);
  const details = allowed(release.windowsReleaseUrl);
  if (download && details) {
    button.href = download;
    button.removeAttribute("aria-disabled");
    document.getElementById("windows-button-label").textContent = "Baixar Windows V" + release.windowsVersion;
    releaseLink.href = details;
    releaseLink.hidden = false;
    status.textContent = "Executável Windows x64. Baixe a versão oficial na Release e consulte os requisitos de instalação.";
  } else {
    button.addEventListener("click", event => {
      event.preventDefault();
      status.setAttribute("tabindex", "-1");
      status.focus();
    });
  }
})();
