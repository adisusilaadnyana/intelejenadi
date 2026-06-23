const SOCIAL_ICONS = {
  github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.36-3.37-1.36-.45-1.17-1.11-1.48-1.11-1.48-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.36 1.11 2.94.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.2 9.2 0 0 1 12 6.84c.85.004 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.59.69.49A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.35-1.85 3.58 0 4.24 2.36 4.24 5.43v6.31ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22 0H2C.9 0 0 .9 0 2v20c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2Z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm-5 4.5A5.5 5.5 0 1 1 6.5 14 5.51 5.51 0 0 1 12 8.5Zm0 2A3.5 3.5 0 1 0 15.5 14 3.5 3.5 0 0 0 12 10.5ZM18 6.75a1 1 0 1 1-1-1 1 1 0 0 1 1 1Z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.77L22.7 22h-6.6l-4.6-6.02L5.8 22H2.7l7.27-8.32L1.3 2h6.77l4.16 5.49L18.9 2Zm-2.3 18h1.77L7.03 4H5.17L16.6 20Z"/></svg>`,
};

function renderAvatar(avatarEl, avatarConfig) {
  if (avatarConfig.imageUrl) {
    const img = document.createElement("img");
    img.src = avatarConfig.imageUrl;
    img.alt = `${CONFIG.name} profile photo`;
    avatarEl.appendChild(img);
    return;
  }

  avatarEl.textContent = avatarConfig.initials || CONFIG.name.charAt(0);
}

function renderLinks(container, links) {
  links.forEach((link) => {
    const anchor = document.createElement("a");
    anchor.className = "link-btn";
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";

    if (link.icon) {
      const icon = document.createElement("span");
      icon.className = "link-icon";
      icon.textContent = link.icon;
      anchor.appendChild(icon);
    }

    const label = document.createElement("span");
    label.className = "link-label";
    label.textContent = link.title;
    anchor.appendChild(label);

    container.appendChild(anchor);
  });
}

function renderSocials(container, socials) {
  socials.forEach((social) => {
    const anchor = document.createElement("a");
    anchor.className = "social-btn";
    anchor.href = social.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.setAttribute("aria-label", social.name);
    anchor.innerHTML = SOCIAL_ICONS[social.icon] || social.name.charAt(0);
    container.appendChild(anchor);
  });
}

function init() {
  document.title = `${CONFIG.name} | Links`;
  document.getElementById("name").textContent = CONFIG.name;
  document.getElementById("bio").textContent = CONFIG.bio;
  document.getElementById("footer-text").textContent = CONFIG.footer;

  renderAvatar(document.getElementById("avatar"), CONFIG.avatar);
  renderLinks(document.getElementById("links"), CONFIG.links);
  renderSocials(document.getElementById("socials"), CONFIG.socials);
}

init();
