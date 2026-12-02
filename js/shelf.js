/* shelf.js - the My Shelf page: shows the books the user saved.
 * The book data is in books_data.js, the shelf storage in shelf_storage.js,
 * and the card, cover, remove button and details window in book_card.js.
 */

/* ============ 1. PAGE ELEMENTS ============ */
const grid = document.getElementById("bookGrid");
const countText = document.getElementById("resultCount");
const emptyBox = document.getElementById("emptyState");

/* ============ 2. FIND THE SAVED BOOKS ============ */
// The shelf only keeps IDs; here each ID is turned back into its full book object
function getShelfBooks() {
  const items = getShelf(getUserId()).filter(item => item.type === "book");
  items.sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));      // newest first

  return items
    .map(item => books.find(book => book.id === item.id))
    .filter(book => book !== undefined);                                // ignore IDs that no longer exist
}

/* ============ 3. SHOW THE CARDS ============ */
function showShelf() {
  const shelfBooks = getShelfBooks();

  grid.innerHTML = "";
  shelfBooks.forEach(book => grid.append(makeCard(book)));

  countText.textContent = shelfBooks.length === 1
    ? "You have 1 saved book"
    : "You have " + shelfBooks.length + " saved books";
  emptyBox.hidden = shelfBooks.length > 0;       // show the message only when the shelf is empty
}

// book_card.js calls this after a book is added or removed
function onShelfChange() {
  showShelf();
}

/* ============ 4. START THE PAGE ============ */
// Keep the page correct if the shelf is changed in another browser tab
window.addEventListener("storage", showShelf);

showShelf();