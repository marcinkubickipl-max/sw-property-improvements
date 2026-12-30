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
if (photoDialog && typeof photoDialog.showModal === "function") {
  const photos = [...document.querySelectorAll("[data-photo]")];
  const image = photoDialog.querySelector("img");
  const caption = photoDialog.querySelector("[data-photo-caption]");
  const position = photoDialog.querySelector("[data-photo-position]");
  let activePhoto = 0;
  let opener;

  function showPhoto(index) {
    activePhoto = (index + photos.length) % photos.length;
    const source = photos[activePhoto].querySelector("img");
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    if (caption) {
      caption.textContent = photos[activePhoto].querySelector(".gallery-caption > span").textContent;
      position.textContent = `${activePhoto + 1} / ${photos.length}`;
    }
  }

  photos.forEach((trigger, index) => {
    trigger.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = trigger;
      showPhoto(index);
      photoDialog.showModal();
    });
  });
  photoDialog.querySelector("[data-close-photo]").addEventListener("click", () => photoDialog.close());
  photoDialog.addEventListener("close", () => {
    if (opener?.isConnected && !photoDialog.open) opener.focus();
  });

  if (caption) {
    photoDialog.querySelectorAll("[data-photo-step]").forEach((button) => {
      button.addEventListener("click", () => showPhoto(activePhoto + Number(button.dataset.photoStep)));
    });
    photoDialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        showPhoto(activePhoto + (event.key === "ArrowLeft" ? -1 : 1));
      }
    });
  }
}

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
