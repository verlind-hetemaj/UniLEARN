/* shelf_storage.js - reads and writes My Shelf in the browser (localStorage).
 * Shared by books.html and shelf.html.
 * One shelf per user: key "unilearn_shelf_<userId>".
 * Every item is { type: "book", id: "b-sse-1", status: "todo", savedAt: "..." }.
 * Only the ID is stored; the full book is looked up in books_data.js, so the data never gets out of date.
 */

function getUserId() {
  const saved = sessionStorage.getItem("unilearn_session") || localStorage.getItem("unilearn_session");
  return saved ? JSON.parse(saved) : "guest";   // "guest" until the real login is built (Phase 2)
}

function getShelf(userId) {
  try {
    return JSON.parse(localStorage.getItem("unilearn_shelf_" + userId) || "[]");
  } catch (error) {
    return [];                                  // damaged data = empty shelf, the page must not crash
  }
}

function saveShelf(userId, shelf) {
  localStorage.setItem("unilearn_shelf_" + userId, JSON.stringify(shelf));
}

function isSaved(bookId) {
  return getShelf(getUserId()).some(item => item.type === "book" && item.id === bookId);
}

function addToShelf(bookId) {
  const userId = getUserId();
  if (isSaved(bookId)) return;                  // no duplicates: the ID is unique
  const shelf = getShelf(userId);
  shelf.push({ type: "book", id: bookId, status: "todo", savedAt: new Date().toISOString() });
  saveShelf(userId, shelf);
}

function removeFromShelf(bookId) {
  const userId = getUserId();
  const shelf = getShelf(userId).filter(item => !(item.type === "book" && item.id === bookId));
  saveShelf(userId, shelf);
}