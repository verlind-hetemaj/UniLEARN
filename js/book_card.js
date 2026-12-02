/* book_card.js - the book card, the cover, the save button and the details window.
 * Shared by books.html and shelf.html. Needs books_data.js and shelf_storage.js loaded first.
 */

/* ============ 1. PAGE ELEMENTS ============ */
const cardTemplate = document.getElementById("bookCardTemplate");

const modal = document.getElementById("bookModal");
const modalClose = document.getElementById("modalClose");
const modalCover = document.getElementById("modalCover");
const modalTitle = document.getElementById("modalTitle");
const modalAuthors = document.getElementById("modalAuthors");
const modalBadges = document.getElementById("modalBadges");
const modalDetail = document.getElementById("modalDetail");
const modalInfo = document.getElementById("modalMeta");
const modalLinks = document.getElementById("modalLinks");
const modalSave = document.getElementById("modalSave");

/* ============ 2. SAVE BUTTONS ============ */
// Add the book if it is not on the shelf, remove it if it is
function toggleSave(bookId) {
  if (isSaved(bookId)) {
    removeFromShelf(bookId);
  } else {
    addToShelf(bookId);
  }
  updateSaveButtons();
  // shelf.html defines onShelfChange() to redraw its cards; books.html does not need it
  if (typeof onShelfChange === "function") onShelfChange();
}

// Make one save button say "Save" or "Remove"
function paintSaveButton(button) {
  const saved = isSaved(button.dataset.bookId);
  button.textContent = saved ? "Remove from My Shelf" : "Save to My Shelf";
  button.setAttribute("aria-pressed", saved);
  button.classList.toggle("btn-light", saved);
}

function updateSaveButtons() {
  document.querySelectorAll("[data-book-id]").forEach(paintSaveButton);
}

/* ============ 3. COVER ============ */
function showCover(box, book) {
  box.innerHTML = "";

  // Gray placeholder with the title (never a fake cover)
  const placeholder = document.createElement("div");
  placeholder.className = "cover-placeholder";
  placeholder.textContent = book.title;
  box.append(placeholder);

  // Real cover only when the book has a verified ISBN
  if (book.isbn) {
    const image = document.createElement("img");
    image.src = "https://covers.openlibrary.org/b/isbn/" + book.isbn + "-M.jpg?default=false";
    image.alt = "Cover of " + book.title;
    image.loading = "lazy";
    image.onload = () => placeholder.remove();
    image.onerror = () => image.remove();
    box.append(image);
  }
}

/* ============ 4. THE CARD ============ */
function makeCard(book) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);

  showCover(card.querySelector(".cover"), book);
  card.querySelector(".badge-spec").textContent = book.spec === "COMMON" ? "Common CS" : book.spec;
  const levelBadge = card.querySelector(".badge-level");
  levelBadge.textContent = book.level;
  levelBadge.classList.add("level-" + book.level.toLowerCase());
  card.querySelector(".book-title").textContent = book.title;
  card.querySelector(".book-authors").textContent = book.authors.join(", ");
  card.querySelector(".book-short").textContent = book.short;

  card.querySelector(".js-details").onclick = () => openModal(book);

  const saveButton = card.querySelector(".js-save");
  saveButton.dataset.bookId = book.id;
  saveButton.onclick = () => toggleSave(book.id);
  paintSaveButton(saveButton);

  return card;
}

/* ============ 5. DETAILS WINDOW (modal) ============ */
function addInfoRow(label, value) {
  const row = document.createElement("div");
  const term = document.createElement("dt");
  const description = document.createElement("dd");
  term.textContent = label;
  description.textContent = value || "To be verified";
  row.append(term, description);
  modalInfo.append(row);
}

function makeLink(url, text) {
  const link = document.createElement("a");
  link.href = url;
  link.textContent = text;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function openModal(book) {
  showCover(modalCover, book);
  modalTitle.textContent = book.title;
  modalAuthors.textContent = book.authors.join(", ");
  modalDetail.textContent = book.detail;

  // Badges
  modalBadges.innerHTML = "";
  const specBadge = document.createElement("span");
  specBadge.className = "badge";
  specBadge.textContent = specNames[book.spec];
  const levelBadge = document.createElement("span");
  levelBadge.className = "badge level-" + book.level.toLowerCase();
  levelBadge.textContent = book.level;
  modalBadges.append(specBadge, levelBadge);

  // Information rows
  modalInfo.innerHTML = "";
  addInfoRow("Publisher", book.publisher);
  addInfoRow("Edition", book.edition);
  addInfoRow("Publication year", book.year);
  addInfoRow("ISBN", book.isbn);
  addInfoRow("Related subjects", book.subjects.join(", "));
  addInfoRow("Why we recommend it", book.reason);

  // Links to find the book in libraries
  const search = encodeURIComponent(book.title + " " + book.authors[0]);
  modalLinks.innerHTML = "";
  modalLinks.append(
    makeLink("https://openlibrary.org/search?q=" + search, "Find in libraries (Open Library)"),
    makeLink("https://search.worldcat.org/search?q=" + search, "Library availability (WorldCat)")
  );

  modalSave.dataset.bookId = book.id;
  paintSaveButton(modalSave);
  modal.showModal();
}

modalClose.addEventListener("click", () => modal.close());
modal.addEventListener("click", event => { if (event.target === modal) modal.close(); });   // click outside closes it
modal.addEventListener("close", updateSaveButtons);
modalSave.addEventListener("click", () => toggleSave(modalSave.dataset.bookId));