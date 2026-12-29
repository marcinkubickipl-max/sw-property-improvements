const menu = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.classList.toggle("is-open", open);
}

menu?.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
nav?.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
menu?.closest("header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

const filterButtons = document.querySelectorAll("[data-filter]");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    document.querySelectorAll("[data-category]").forEach((item) => {
      item.hidden = category !== "All" && item.dataset.category !== category;
    });
    filterButtons.forEach((peer) => peer.setAttribute("aria-pressed", String(peer === button)));
  });
});

const photoDialog = document.querySelector("#photo-dialog");
document.querySelectorAll("[data-photo]").forEach((button) => {
  button.addEventListener("click", () => {
    const source = button.querySelector("img");
    const image = photoDialog.querySelector("img");
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    photoDialog.showModal();
  });
});
photoDialog?.querySelector("[data-close-photo]").addEventListener("click", () => photoDialog.close());

const guestFilter = document.querySelector("[data-guests]");
guestFilter?.addEventListener("change", () => {
  let matches = 0;
  document.querySelectorAll("[data-capacity]").forEach((listing) => {
    listing.hidden = Number(listing.dataset.capacity) < Number(guestFilter.value);
    if (!listing.hidden) matches++;
  });
  document.querySelector("[data-match-count]").textContent = matches === 1 ? "1 apartment listed" : `${matches} apartments listed`;
});

const quoteForm = document.querySelector("[data-quote]");
const quoteResult = document.querySelector("[data-quote-result]");
const message = document.querySelector("[data-quote-text]");
const copyStatus = document.querySelector("[data-copy-status]");
quoteForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = new FormData(quoteForm);
  message.value = `Hi, I’d like to discuss a quote for ${values.get("service").toLowerCase()} in ${values.get("postcode").trim().toUpperCase()}. ${values.get("project").trim()}`;
  quoteResult.hidden = false;
  copyStatus.textContent = "Copy the text and paste it into your message. You can attach photos there.";
  message.focus();
});

document.querySelector("[data-copy]")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    copyStatus.textContent = "Message copied. Open Messages to paste it.";
  } catch {
    message.focus();
    message.select();
    copyStatus.textContent = "The text is selected. Use your device’s Copy command.";
  }
});
