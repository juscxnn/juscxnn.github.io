// Only constant actions are sent. Do not report full URLs, link text or form contents.
(() => {
  const apps = new Set(["film", "booth", "games", "home", "tools", "meemap"]);
  const handle = (event) => {
    if (!event.isTrusted || event.defaultPrevented || (event.type === "auxclick" && event.button !== 1)) return;
    const link = event.target.closest?.("a[href]");
    if (!(link instanceof HTMLAnchorElement)) return;
    const app = link.hostname.split(".")[0];
    let action;
    if (link.protocol === "https:" && apps.has(app) && link.hostname === app + ".justinxa.com") {
      action = "project_" + app;
    } else if (link.protocol === "mailto:") {
      action = "email_click";
    } else if (link.origin === location.origin && link.pathname === "/contact.vcf") {
      action = "contact_download";
    }
    if (action) window.jusTrack?.(action);
  };
  document.addEventListener("click", handle);
  document.addEventListener("auxclick", handle);
})();
