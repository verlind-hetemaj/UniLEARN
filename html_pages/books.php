<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UniLEARN</title>
    <link rel="icon" href="../images/img/logo (2).png" type="png">
    <link rel="stylesheet" href="../css/navigation.css">
    <link rel="stylesheet" href="../css/text.css">  
    <link rel="stylesheet" href="../css/books.css">
    <link rel="stylesheet" href="../css/footer.css">  
    <script src="../js/direction.js" defer></script>
    <script src="../js/books_data.js" defer></script>
    <script src="../js/shelf_storage.js" defer></script>
    <script src="../js/book_card.js" defer></script>
    <script src="../js/books.js" defer></script>
</head>
<body>
    <header>
            <div class="logo_spot" onclick="backToHome()">
            <img src="../images/img/logo (2).png" alt="Logo" class="logo_kryesore">
            <h4>UniLEARN</h4>
            </div>
        <nav id="navigation">
            <ul>
                <li><a href="home.php">Home</a></li>
                 <li><a href="subjects.php">Subjects</a></li>
                <li><a href="courses.php">Courses</a></li>
                <li><a href="books.php">Books</a></li>
                <li><a href="shelf.php">My Shelf</a></li>
            </ul>
        </nav>


    <div id="btn">
            
                <button onclick="loginDirection()" class="login">Log In</button>
                <button onclick="signupDirection()" class="signup">Sign Up</button>
    </div>

    
        
    </header> 
     <main id="main" class="wrap">
        <section class="hero">
            <span class="pill">Textbooks &amp; References</span>
            <h1>Academic Books</h1>
            <p>Search recommended textbooks by specialization, subject and difficulty, then save them to My Shelf.</p>
        </section>

        
        <section class="filters" aria-labelledby="filtersHeading">
            <h2 id="filtersHeading" class="visually-hidden">Search, filter and sort books</h2>
            <form id="filterForm" class="filter-grid" role="search">
                <div class="field field-search">
                    <label for="searchInput">Search by title or author</label>
                    <input type="search" id="searchInput" placeholder="Search your Book..." autocomplete="off">
                </div>
                <div class="field">
                    <label for="specFilter">Specialization</label>
                    <select id="specFilter">
                        <option value="">All specializations</option>
                        <option value="SSE">Software System Engineering (SSE)</option>
                        <option value="CE">Communication Engineering (CE)</option>
                        <option value="WMP">Web & Mobile Programming (WMP)</option>
                        <option value="DE">Data Engineering (DE)</option>
                        <option value="CS">Cyber Security (CS)</option>
                        <option value="GM">Graphics and Multimedia (GM)</option>
                    </select>
                </div>
               <div class="field">
                    <label for="subjectFilter">University subjects</label>
                    <select id="subjectFilter"><option value="">All subjects</option></select>
                </div>
                <div class="field">
                    <label for="levelFilter">Difficulty</label>
                    <select id="levelFilter">
                        <option value="">All levels</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                </div>
                <div class="field">
                    <label for="sortSelect">Sort by</label>
                    <select id="sortSelect">
                        <option value="title-asc">Title A–Z</option>
                        <option value="title-desc">Title Z–A</option>
                        <option value="year-desc">Year (newest first)</option>
                        <option value="year-asc">Year (oldest first)</option>
                    </select>
                </div>
                <div class="field field-clear">
                    <button type="button" class="btn btn-light" id="clearBtn">Clear filters</button>
                </div>
            </form>
        </section>

        <section aria-labelledby="resultsHeading">
            <h2 id="resultsHeading" class="visually-hidden">Book results</h2>
            <p id="resultCount" class="result-count" role="status" aria-live="polite"></p>
            <div id="bookGrid" class="book-grid"></div>

            <div id="emptyState" class="empty-state" hidden>
                <h3>No books found</h3>
                <p>No book matches your search and filters. Try another keyword or clear the filters.</p>
                <button type="button" class="btn" id="emptyClearBtn">Clear filters</button>
            </div>

           
        </section>
    </main>

    <template id="bookCardTemplate">
        <article class="book-card">
            <div class="cover">
                <img src="" alt="" class="book-cover-img">
            </div>
            <div class="book-body">
                <div class="badges"><span class="badge badge-spec"></span><span class="badge badge-level"></span></div>
                <h3 class="book-title"></h3>
                <p class="book-authors"></p>
                <p class="book-short"></p>
                <div class="card-buttons">
                    <button type="button" class="btn btn-light btn-small js-details">View Details</button>
                    <button type="button" class="btn btn-small js-save" aria-pressed="false">Save to My Shelf</button>
                </div>
            </div>
        </article>
    </template>

    
    <dialog id="bookModal" aria-labelledby="modalTitle">
        <button type="button" class="btn btn-light btn-small modal-close" id="modalClose">Close</button>
        <div class="modal-top">
            <div class="cover" id="modalCover"></div>
            <div>
                <h2 id="modalTitle"></h2>
                <p class="book-authors" id="modalAuthors"></p>
                <div class="badges" id="modalBadges"></div>
                <p id="modalDetail"></p>
            </div>
        </div>
        <dl class="modal-info" id="modalMeta"></dl>
        
        <p class="modal-links" id="modalLinks"></p>
        <div class="card-buttons">
            <button type="button" class="btn btn-small" id="modalSave" aria-pressed="false">Save to My Shelf</button>
        </div>
    </dialog>

     <footer class="footer">
    <div class="footer-wrap">
      <div class="footer-col">
        <h4>UniLEARN</h4>
        <p>UniLEARN is an academic learning platform to keep courses, textbooks, and notes organized in one place.</p>
      </div>

      <div class="footer-col">
        <h4>Platform</h4>
        <a href="home.php">Home</a>
        <a href="courses.php">Courses</a>
        <a href="shelf.php">My Shelf</a>
        <a href="books.php">Books</a>
      </div>

      <div class="footer-col">
        <h4>Support &amp; Legal</h4>
        <a href="terms.php">FAQs</a>
        <a href="terms.php">Support &amp; Legal</a>
        <a href="terms.php">Contact Policy</a>
      </div>

      <div class="footer-col">
        <h4>Contact &amp; Social</h4>
        <a href="mailto:support@unilearn.edu">support@unilearn.edu</a>
        <p>Prishtina, Kosovo</p>
        <div class="phone-list">
        <a href="tel:044896731" class="phone-item">044-896-731 &amp;</a>
        <a href="tel:045274711" class="phone-item">045-274-711</a>
 </div>
        <div class="social-row">
          <a href="#" class="social-btn">IN</a>
          <a href="#" class="social-btn">FB</a>
          <a href="#" class="social-btn">IG</a>
         
        </div>
      </div>
    </div>

    <div class="footer-copy">
      <p>&copy; 2026 UniLEARN Academic Platform. All rights reserved.</p>
    </div>
  </footer>












    
   
</body>
</html>