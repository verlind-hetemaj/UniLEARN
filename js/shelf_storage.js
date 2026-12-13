

function getUserId() {
  const saved = sessionStorage.getItem("unilearn_session") || localStorage.getItem("unilearn_session");
  return saved ? JSON.parse(saved) : "guest";   
}

function getShelf(userId) {
  try {
    return JSON.parse(localStorage.getItem("unilearn_shelf_" + userId) || "[]");
  } catch (error) {
    return [];                                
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
  if (isSaved(bookId)) return;                  
  const shelf = getShelf(userId);
  shelf.push({ type: "book", id: bookId, status: "todo", savedAt: new Date().toISOString() });
  saveShelf(userId, shelf);
}

function removeFromShelf(bookId) {
  const userId = getUserId();
  const shelf = getShelf(userId).filter(item => !(item.type === "book" && item.id === bookId));
  saveShelf(userId, shelf);
}