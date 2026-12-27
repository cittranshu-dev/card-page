(() => {
  "use strict";

  const profile = {
    name: "CITTRANSHU SARMA",
    role: "Student · Aspiring Engineer",
    about: "I'm Cittranshu Sarma, a student and aspiring engineer passionate about Robotics, Artificial Intelligence, Coding and Technology. I love building innovative projects, exploring new ideas and turning imagination into reality.",
    tagline: "Learn. Build. Innovate.",
    photo: "profile-photo.webp",
    instagram: "cittranshu_robotic_world",
    whatsapp: "+91 98541 61400",
    whatsappMessage: "Hi Cittranshu Sarma",
    linkedin: "https://www.linkedin.com/in/cittranshu-sarma-92b90343a",
    gmail: "cittranshusarma@gmail.com"
  };

  const clean = (value) => String(value ?? "").trim();
  const byId = (id) => document.getElementById(id);
  const name = clean(profile.name) || "Your Name";

  byId("person-name").textContent = name;
  byId("role-label").textContent = clean(profile.role);
  byId("about-copy").textContent = clean(profile.about);
  byId("tagline").textContent = clean(profile.tagline);

  const portrait = byId("avatar-photo");
  portrait.alt = `Portrait of ${name}`;
  portrait.src = clean(profile.photo);

  const links = byId("contact-links");
  links.replaceChildren();

  function addLink(label, detail, href, icon) {
    const anchor = document.createElement("a");
    anchor.className = "contact-link";
    anchor.href = href;
    anchor.setAttribute("aria-label", `${label}: ${detail}`);
    if (/^https?:\/\//i.test(href)) {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }

    const badge = document.createElement("span");
    badge.className = "link-icon";
    badge.setAttribute("aria-hidden", "true");

    const fallback = document.createElement("span");
    fallback.className = "logo-fallback";
    fallback.textContent = icon.fallback;

    const image = document.createElement("img");
    image.className = "platform-logo";
    image.src = icon.src;
    image.width = 32;
    image.height = 32;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => image.remove());

    badge.append(fallback, image);

    const copy = document.createElement("span");
    copy.className = "link-copy";

    const title = document.createElement("span");
    title.className = "link-title";
    title.textContent = label;

    const value = document.createElement("span");
    value.className = "link-detail";
    value.textContent = detail;

    copy.append(title, value);
    anchor.append(badge, copy);
    links.append(anchor);
  }

  const instagram = clean(profile.instagram);
  const instagramHandle = instagram.replace(/^@/, "");
  if (instagramHandle) {
    const instagramUrl = /^https?:\/\//i.test(instagramHandle)
      ? instagramHandle
      : `https://www.instagram.com/${instagramHandle}/`;
    addLink("Instagram", `@${instagramHandle}`, instagramUrl,
      { src: "logo-instagram.webp", fallback: "ig" });
  }

  const whatsapp = clean(profile.whatsapp);
  const whatsappDigits = whatsapp.replace(/\D/g, "");
  if (whatsappDigits) {
    const message = encodeURIComponent(clean(profile.whatsappMessage));
    addLink("WhatsApp", whatsapp,
      `https://wa.me/${whatsappDigits}?text=${message}`,
      { src: "logo-whatsapp.webp", fallback: "wa" });
  }

  const linkedin = clean(profile.linkedin);
  if (linkedin) {
    addLink("LinkedIn", "CITTRANSHU SARMA", linkedin,
      { src: "logo-linkedin.webp", fallback: "in" });
  }

  const gmail = clean(profile.gmail);
  if (gmail) {
    addLink("Gmail", gmail, `mailto:${gmail}`,
      { src: "logo-gmail.webp", fallback: "@" });
  }

  const toast = byId("toast");
  let toastTimer;
  const showMessage = (message) => {
    toast.textContent = message;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toast.textContent = ""; }, 2400);
  };

  const copyText = async (value) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    field.setSelectionRange(0, field.value.length);
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  };

  byId("share-button").addEventListener("click", async () => {
    try {
      const copied = await copyText(window.location.href);
      showMessage(copied ? "Profile link copied." : "Copy the page address from your browser.");
    } catch {
      showMessage("Copy the page address from your browser.");
    }
  });

  byId("save-contact").addEventListener("click", () => {
    const escapeVCard = (value) => clean(value)
      .replace(/\\/g, "\\\\").replace(/\n/g, "\\n")
      .replace(/,/g, "\\,").replace(/;/g, "\\;");
    const lines = ["BEGIN:VCARD", "VERSION:3.0", `FN:${escapeVCard(name)}`];
    if (gmail) lines.push(`EMAIL;TYPE=INTERNET:${escapeVCard(gmail)}`);
    if (whatsapp) lines.push(`TEL;TYPE=CELL:${escapeVCard(whatsapp)}`);
    if (linkedin) lines.push(`URL:${escapeVCard(linkedin)}`);
    lines.push("END:VCARD");

    const blob = new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
    const download = document.createElement("a");
    const objectUrl = URL.createObjectURL(blob);
    download.href = objectUrl;
    download.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "contact"}.vcf`;
    download.click();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  });
})();
