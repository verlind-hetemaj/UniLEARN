/* books.js - the Books page: search, filters, sorting and showing the cards.
 * The book data is in books_data.js, the shelf storage in shelf_storage.js,
 * and the card, cover, save button and details window in book_card.js.
 */

/* ============ 1. PAGE ELEMENTS ============ */
const form = document.getElementById("filterForm");
const searchInput = document.getElementById("searchInput");
const specSelect = document.getElementById("specFilter");
const subjectSelect = document.getElementById("subjectFilter");
const levelSelect = document.getElementById("levelFilter");
const sortSelect = document.getElementById("sortSelect");
const clearButton = document.getElementById("clearBtn");
const emptyClearButton = document.getElementById("emptyClearBtn");

const grid = document.getElementById("bookGrid");
const countText = document.getElementById("resultCount");
const emptyBox = document.getElementById("emptyState");

/* ============ 2. FILTER AND SORT ============ */
function getVisibleBooks() {
  const searchText = searchInput.value.trim().toLowerCase();

  // A book is shown only if it passes ALL four checks at the same time
  const result = books.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchText) ||
      book.authors.join(" ").toLowerCase().includes(searchText);
    const matchesSpec = specSelect.value === "" || book.spec === specSelect.value;
    const matchesSubject = subjectSelect.value === "" || book.subjects.includes(subjectSelect.value);
    const matchesLevel = levelSelect.value === "" || book.level === levelSelect.value;
    return matchesSearch && matchesSpec && matchesSubject && matchesLevel;
  });

  // Sorting (books with an unknown year always go last)
  const sortBy = sortSelect.value;
  if (sortBy === "title-asc") result.sort((a, b) => a.title.localeCompare(b.title));
  if (sortBy === "title-desc") result.sort((a, b) => b.title.localeCompare(a.title));
  if (sortBy === "year-desc") result.sort((a, b) => (b.year || 0) - (a.year || 0));
  if (sortBy === "year-asc") result.sort((a, b) => (a.year || 9999) - (b.year || 9999));

  return result;
}

/* ============ 3. SHOW THE CARDS ============ */
function showBooks() {
  const visibleBooks = getVisibleBooks();

  grid.innerHTML = "";
  visibleBooks.forEach(book => grid.append(makeCard(book)));

  countText.textContent = "Showing " + visibleBooks.length + " of " + books.length + " books";
  emptyBox.hidden = visibleBooks.length > 0;      // show the message only when nothing matches
}

function clearFilters() {
  form.reset();          // puts every field back to its start value
  showBooks();
  searchInput.focus();
}

/* ============ 4. START THE PAGE ============ */

// Fill the subject dropdown with every subject used by the books (no repeats, A-Z)
const allSubjects = [...new Set(books.flatMap(book => book.subjects))].sort();
allSubjects.forEach(subject => {
  const option = document.createElement("option");
  option.value = subject;
  option.textContent = subject;
  subjectSelect.append(option);
});

// Search updates while typing; dropdowns update when changed
searchInput.addEventListener("input", showBooks);
specSelect.addEventListener("change", showBooks);
subjectSelect.addEventListener("change", showBooks);
levelSelect.addEventListener("change", showBooks);
sortSelect.addEventListener("change", showBooks);

clearButton.addEventListener("click", clearFilters);
emptyClearButton.addEventListener("click", clearFilters);
form.addEventListener("submit", event => event.preventDefault());   // Enter must not reload the page

// books.html?spec=SSE opens with Software System Engineering already selected
const specFromUrl = new URLSearchParams(window.location.search).get("spec");
if ([...specSelect.options].some(option => option.value === specFromUrl && specFromUrl !== "")) {
  specSelect.value = specFromUrl;
}

showBooks();