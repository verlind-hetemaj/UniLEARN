/* books.js - everything the Books page needs: data, search, filters, sorting, details window, save button.
 * Unknown details are null and show as "To be verified". Never invent an ISBN.
 */

/* ============ 1. BOOK DATA ============ */
const books = [
  { id: "b-sse-1", spec: "SSE", title: "Clean Architecture", authors: ["Robert C. Martin"], publisher: "Pearson (Prentice Hall)", edition: null, year: 2017, isbn: null, level: "Intermediate",
    subjects: ["Software Architecture", "Software System Design", "Software Engineering"],
    short: "Principles for building software that stays maintainable as it grows.",
    detail: "Explains how to separate business rules from frameworks, databases and user interfaces, using SOLID principles and component design rules. Helpful for any course that asks you to justify architecture decisions.",
    reason: "Directly supports Software Architecture and Software System Design." },
  { id: "b-sse-2", spec: "SSE", title: "Head First Design Patterns", authors: ["Eric Freeman", "Elisabeth Robson"], publisher: "O'Reilly Media", edition: "2nd Edition", year: 2020, isbn: null, level: "Beginner",
    subjects: ["Design Patterns and Code Refactoring", "Software System Design"],
    short: "A visual, beginner-friendly introduction to classic object-oriented design patterns.",
    detail: "Teaches patterns such as Strategy, Observer, Decorator and Factory through illustrated examples and exercises, with code that shows when and why to apply each pattern.",
    reason: "A gentle first book for Design Patterns and Code Refactoring." },
  { id: "b-ce-1", spec: "CE", title: "Computer Networking: A Top-Down Approach", authors: ["James Kurose", "Keith Ross"], publisher: "Pearson", edition: "9th Edition", year: null, isbn: null, level: "Intermediate",
    subjects: ["Computer Network II", "Computer Networks and Communication"],
    short: "Network concepts taught from the application layer down to the link layer.",
    detail: "Starts from familiar applications such as the web and email, then explains transport, network and link layers, with wireless networks and network security included.",
    reason: "Covers the core protocol knowledge behind the networking subjects." },
  { id: "b-ce-2", spec: "CE", title: "Computer Networks", authors: ["Andrew S. Tanenbaum", "Nick Feamster", "David Wetherall"], publisher: "Pearson", edition: "6th Edition", year: 2021, isbn: null, level: "Intermediate",
    subjects: ["Computer Network II", "Fundamentals of Telecommunication and Wireless Networks", "Computer Networks and Communication"],
    short: "A classic bottom-up textbook covering physical layer to applications.",
    detail: "A thorough reference on network design from the physical layer upward, including wireless and mobile networks, which fits the telecommunication topics of this specialization.",
    reason: "Complements the top-down view with physical-layer and wireless detail." },
  { id: "b-wmp-1", spec: "WMP", title: "Learning Web Design", authors: ["Jennifer Robbins"], publisher: "O'Reilly Media", edition: "6th Edition", year: null, isbn: null, level: "Beginner",
    subjects: ["Front-end Web Development", "Web Design and Development"],
    short: "A friendly start to HTML, CSS, images and responsive design.",
    detail: "Covers semantic HTML, CSS layout with Flexbox and Grid, responsive design and web graphics, with exercises that build up to complete pages.",
    reason: "Matches the front-end topics of Web Design and Development." },
  { id: "b-wmp-2", spec: "WMP", title: "Eloquent JavaScript", authors: ["Marijn Haverbeke"], publisher: "No Starch Press", edition: "4th Edition", year: 2024, isbn: null, level: "Beginner",
    subjects: ["Front-end Web Development", "Server-Side Programming", "Web Design and Development"],
    short: "A modern, in-depth introduction to JavaScript and programming.",
    detail: "Moves from language basics to data structures, asynchronous programming, the browser DOM and Node.js, with project chapters.",
    reason: "Builds the JavaScript foundation used across front-end and server-side work." },
  { id: "b-de-1", spec: "DE", title: "Fundamentals of Data Engineering", authors: ["Joe Reis", "Matt Housley"], publisher: "O'Reilly Media", edition: null, year: 2022, isbn: null, level: "Intermediate",
    subjects: ["Data Processing Systems", "Data Modelling and Databases", "Fundamentals of Big Data Technologies"],
    short: "The data engineering lifecycle: ingestion, storage, transformation and serving.",
    detail: "Gives a technology-neutral view of how data systems are designed and operated, including architecture, orchestration, security and data management.",
    reason: "Frames the whole Data Engineering specialization." },
  { id: "b-de-2", spec: "DE", title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow", authors: ["Aurélien Géron"], publisher: "O'Reilly Media", edition: "3rd Edition", year: 2022, isbn: null, level: "Intermediate",
    subjects: ["Machine Learning Models", "Fundamentals of Artificial Intelligence", "Data Science and Visualisation with Python"],
    short: "Practical machine learning with Python, from classic models to neural networks.",
    detail: "Combines theory with code: end-to-end ML projects, model evaluation, and deep learning with Keras and TensorFlow.",
    reason: "Hands-on companion for Machine Learning Models and the Python data course." },
  { id: "b-cs-1", spec: "CS", title: "Computer Security: Principles and Practice", authors: ["William Stallings", "Lawrie Brown"], publisher: "Pearson", edition: "5th Edition", year: null, isbn: null, level: "Intermediate",
    subjects: ["Cyber Security", "Infrastructure Security and Data Protection", "Cryptography", "Introduction to Information Security"],
    short: "A broad university textbook on security concepts, threats and defences.",
    detail: "Covers cryptographic tools, authentication, access control, software and system security, and management topics in one structured text.",
    reason: "Core textbook coverage of the Cyber Security specialization." },
  { id: "b-cs-2", spec: "CS", title: "Security Engineering", authors: ["Ross Anderson"], publisher: "Wiley", edition: "3rd Edition", year: 2020, isbn: null, level: "Advanced",
    subjects: ["Cyber Security", "Big Data Security", "Infrastructure Security and Data Protection", "Introduction to Information Security"],
    short: "A guide to building dependable systems, drawing on real-world failures.",
    detail: "Examines why systems fail and how to design them to resist attack, covering human factors, economics, hardware, networks and privacy.",
    reason: "A deeper, real-world perspective after the Stallings textbook." },
  { id: "b-gm-1", spec: "GM", title: "Fundamentals of Computer Graphics", authors: ["Steve Marschner", "Peter Shirley"], publisher: "CRC Press", edition: "5th Edition", year: 2021, isbn: null, level: "Advanced",
    subjects: ["Computer Graphics Basics", "3D Modelling and Rendering"],
    short: "The standard introduction to the mathematics and algorithms of rendering.",
    detail: "Covers ray tracing, the graphics pipeline, transformations, shading, textures and curves, with the linear algebra needed.",
    reason: "Supports Computer Graphics Basics and 3D Modelling and Rendering." },
  { id: "b-gm-2", spec: "GM", title: "Computer Animation: Algorithms and Techniques", authors: ["Rick Parent", "Andrew Hogue"], publisher: null, edition: "4th Edition", year: null, isbn: null, level: "Advanced",
    subjects: ["Introduction to Computer Animation", "3D Modelling and Rendering"],
    short: "How motion is represented, controlled and simulated in computer animation.",
    detail: "Explains keyframing, motion capture, kinematics, physically based simulation and facial animation algorithms.",
    reason: "Fits Introduction to Computer Animation." },
  // Common Computer Science books
  { id: "b-com-1", spec: "COMMON", title: "Introduction to Algorithms", authors: ["Thomas H. Cormen", "Charles E. Leiserson", "Ronald L. Rivest", "Clifford Stein"], publisher: "MIT Press", edition: "4th Edition", year: 2022, isbn: null, level: "Advanced",
    subjects: ["Introduction to Algorithms", "Algorithms and Data Structures"],
    short: "The standard reference on algorithm design and analysis.",
    detail: "Rigorous coverage of sorting, data structures, graph algorithms, dynamic programming and complexity.",
    reason: "Reference for both algorithms subjects." },
  { id: "b-com-2", spec: "COMMON", title: "Operating System Concepts", authors: ["Abraham Silberschatz", "Peter B. Galvin", "Greg Gagne"], publisher: "Wiley", edition: "10th Edition", year: 2018, isbn: null, level: "Intermediate",
    subjects: ["Operating Systems"],
    short: "Processes, memory, storage and security in modern operating systems.",
    detail: "A widely used OS textbook covering process management, synchronization, memory, file systems and protection.",
    reason: "Standard companion for Operating Systems." },
  { id: "b-com-3", spec: "COMMON", title: "Database System Concepts", authors: ["Abraham Silberschatz", "Henry F. Korth", "S. Sudarshan"], publisher: "McGraw-Hill", edition: "7th Edition", year: 2019, isbn: null, level: "Intermediate",
    subjects: ["Database Systems", "Data Modelling and Databases"],
    short: "Relational model, SQL, database design and transaction processing.",
    detail: "Covers the relational model, SQL, schema design, indexing, query processing and transactions.",
    reason: "Standard companion for Database Systems." },
  { id: "b-com-4", spec: "COMMON", title: "Artificial Intelligence: A Modern Approach", authors: ["Stuart Russell", "Peter Norvig"], publisher: "Pearson", edition: "4th Edition", year: 2020, isbn: null, level: "Advanced",
    subjects: ["Fundamentals of Artificial Intelligence"],
    short: "A comprehensive introduction to AI: search, knowledge, learning and agents.",
    detail: "Surveys problem solving, logic, probabilistic reasoning, machine learning and the ethics of AI.",
    reason: "Broad reference for Fundamentals of Artificial Intelligence." }
];

// Full names for the specialization codes
const specNames = {
  SSE: "Software System Engineering", CE: "Communication Engineering", WMP: "Web & Mobile Programming",
  DE: "Data Engineering", CS: "Cyber Security", GM: "Graphics and Multimedia", COMMON: "Common Computer Science"
};

/* ============ 2. PAGE ELEMENTS ============ */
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

/* ============ 3. MY SHELF (save books) ============
 * Uses the same browser storage keys as the login pages,
 * so saved books also appear on shelf.html. */
function getUserId() {
  const saved = sessionStorage.getItem("unilearn_session") || localStorage.getItem("unilearn_session");
  return saved ? JSON.parse(saved) : null;   // null = nobody is logged in
}

function getShelf(userId) {
  return JSON.parse(localStorage.getItem("unilearn_shelf_" + userId) || "[]");
}

function isSaved(bookId) {
  const userId = getUserId();
  if (!userId) return false;
  return getShelf(userId).some(item => item.type === "book" && item.id === bookId);
}

function toggleSave(bookId) {
  const userId = getUserId();
  if (!userId) {                                   // guests must log in first
    window.location.href = "log_in.html?next=books.html";
    return;
  }
  let shelf = getShelf(userId);
  if (isSaved(bookId)) {
    shelf = shelf.filter(item => !(item.type === "book" && item.id === bookId));   // remove
  } else {
    shelf.push({ type: "book", id: bookId, status: "todo", savedAt: new Date().toISOString() });  // add
  }
  localStorage.setItem("unilearn_shelf_" + userId, JSON.stringify(shelf));
  updateSaveButtons();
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

/* ============ 4. COVER ============ */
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

/* ============ 5. FILTER AND SORT ============ */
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

/* ============ 6. SHOW THE CARDS ============ */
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

/* ============ 7. DETAILS WINDOW (modal) ============ */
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

/* ============ 8. START THE PAGE ============ */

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

// Details window
modalClose.addEventListener("click", () => modal.close());
modal.addEventListener("click", event => { if (event.target === modal) modal.close(); });   // click outside closes it
modal.addEventListener("close", updateSaveButtons);
modalSave.addEventListener("click", () => toggleSave(modalSave.dataset.bookId));

// books.html?spec=SSE opens with Software System Engineering already selected
const specFromUrl = new URLSearchParams(window.location.search).get("spec");
if ([...specSelect.options].some(option => option.value === specFromUrl && specFromUrl !== "")) {
  specSelect.value = specFromUrl;
}

showBooks();