<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="../images/img/logo (2).png" type="png">
    <link rel="stylesheet" href="../css/navigation.css">  
    <link rel="stylesheet" href="../css/home.css">
    <link rel="stylesheet" href="../css/text.css">
    <script src="../js/home.js" defer></script>
    <link rel="stylesheet" href="../css/footer.css">
    <script src="../js/direction.js" defer></script>
    
    <title>UniLEARN</title>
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
  
    
  <main>
    <div class="container">
         <button class="main-button">Academic Learning Platform</button>
         <br>
         <br>
        <div class="tekst">
        <h1 class="main-text">
         Learn without limits.<br>
    <span class="lower-text">Master any subject.</span>
         </h1>
     <p class="paragraph">Find the right course, discover curated textbooks, and keep your entire academic journey structured and organized in one single shelf. </p>
</div>
    </div>

    <div class="hero-slider" id="homeSlider">
    <div class="slider-track" id="sliderTrack">
        <div class="slide">
             <img src="../images/img/coding.png" alt="Coding and Programming">
            <div class="slide-overlay">
                <span class="slide-tag">01 • ACADEMIC PLATFORM</span>
                <h3 class="slide-title">Structured Learning Across Every Semester</h3>
                <p class="slide-desc">Access organized courses, lectures, and study materials in one clean workspace.</p>
            </div>
        </div>

        <div class="slide">
           <img src="../images/img/books.jpg" alt="Books">
            <div class="slide-overlay">
                <span class="slide-tag">02 • ACADEMIC LIBRARY</span>
                <h3 class="slide-title">University Textbooks & Reference Books</h3>
                <p class="slide-desc">Browse core academic books and keep essential reading within easy reach.</p>
            </div>
        </div>

        <div class="slide">
          <img src="../images/img/study.jpg" alt="studying">
            <div class="slide-overlay">
                <span class="slide-tag">03 • FREE STUDENT ACCESS</span>
                <h3 class="slide-title">Learn at Your Own Pace, Anytime</h3>
                <p class="slide-desc">Switch between lessons, books, and notes smoothly whenever you study.</p>
            </div>
        </div>

        <div class="slide">
            <img src="../images/img/myshelf.png" alt="Shelf">
            <div class="slide-overlay">
                <span class="slide-tag">04 • SMART LEARNING</span>
                <h3 class="slide-title">Build Your Personal Academic Shelf</h3>
                <p class="slide-desc">Save important courses and resources so your semester stays organized.</p>
            </div>
        </div>
    </div>

    <button type="button" class="slider-btn prev-btn" onclick="moveSlide(-1)" aria-label="Previous slide">‹</button>
    <button type="button" class="slider-btn next-btn" onclick="moveSlide(1)" aria-label="Next slide">›</button>

    <div class="slider-dots" id="sliderDots">
        <button type="button" class="dot active" onclick="goToSlide(0)" aria-label="Slide 1"></button>
        <button type="button" class="dot" onclick="goToSlide(1)" aria-label="Slide 2"></button>
        <button type="button" class="dot" onclick="goToSlide(2)" aria-label="Slide 3"></button>
        <button type="button" class="dot" onclick="goToSlide(3)" aria-label="Slide 4"></button>
    </div>
</div>
    
    <section class="stats-row">
  <div class="stat-box">
    <strong class="stat-number">24+</strong>
    <span class="stat-label">University Courses</span>
  </div>
  <div class="stat-box">
    <strong class="stat-number">6</strong>
    <span class="stat-label">Structured Semesters</span>
  </div>
  <div class="stat-box">
    <strong class="stat-number">50+</strong>
    <span class="stat-label">Curated Textbooks</span>
  </div>
  <div class="stat-box">
    <strong class="stat-number">100%</strong>
    <span class="stat-label">Free Student Access</span>
  </div>
</section>
<section class="home-section">
      <h2 class="home-section-title">Featured Academic Courses</h2>
      <div class="home-cards-row">
        <div class="course-card">
         <div class="course-icon-box">
            <img src="../images/icons/programming.png" alt="Algorithms Logo" class="course-logo-img">
          </div>
          <div class="badge-row">
            <span class="blue-badge">Year 2</span>
            <span class="blue-badge">Semester 3</span>
          </div>
          <h3 class="course-card-title">Algorithms &amp; Data Structures</h3>
        <button type="button" class="outline-shelf-btn" onclick="window.location.href='courses.php'">  Explore Courses  </button>
        </div>

        <div class="course-card">
          <div class="course-icon-box">
            <img src="../images/icons/database.png" alt="Database Logo" class="course-logo-img">
          </div>
          <div class="badge-row">
            <span class="blue-badge">Year 2</span>
            <span class="blue-badge">Semester 4</span>
          </div>
          <h3 class="course-card-title">Database Systems &amp; SQL</h3>
        <button type="button" class="outline-shelf-btn" onclick="window.location.href='courses.php'">  Explore Courses  </button>
        </div>

        <div class="course-card">
        <div class="course-icon-box">
         <img src="../images/icons/web_develop.png" alt="Web Design Logo" class="course-logo-img">
          </div>
          <div class="badge-row">
            <span class="blue-badge">Year 2</span>
            <span class="blue-badge">Semester 3</span>
          </div>
          <h3 class="course-card-title">Web Design &amp; Development</h3>
        <button type="button" class="outline-shelf-btn" onclick="window.location.href='courses.php'">  Explore Courses  </button>
        </div>
      </div>
    </section>

    <section class="home-section">
      <h2 class="home-section-title">Academic Books &amp; Library</h2>
      <div class="home-cards-row">
        <div class="book-mini-card">
          <div class="book-mini-top">
            <img src="../images/img/algo.jpg" alt="Introduction to Algorithms" class="book-mini-cover">
            <div class="book-mini-info">
              <h3 class="book-mini-title">Introduction to Algorithms</h3>
              <div class="badge-row">
                <span class="blue-badge">Year 2</span>
                <span class="blue-badge">Subject</span>
              </div>
            </div>
          </div>
          <button type="button" class="solid-shelf-btn" onclick="window.location.href='books.php'">Browse Books</button>
        </div>

        <div class="book-mini-card">
          <div class="book-mini-top">
            <img src="../images/img/data.jpg" alt="Database Structure" class="book-mini-cover">
            <div class="book-mini-info">
              <h3 class="book-mini-title">Database System Concepts</h3>
              <div class="badge-row">
                <span class="blue-badge">Year 2</span>
                <span class="blue-badge">Subject</span>
              </div>
            </div>
          </div>
         <button type="button" class="solid-shelf-btn" onclick="window.location.href='books.php'">Browse Books</button>
        </div>

        <div class="book-mini-card">
          <div class="book-mini-top">
            <img src="../images/img/dinosauri.jpg" alt="Operating Systems" class="book-mini-cover">
            <div class="book-mini-info">
              <h3 class="book-mini-title">Operating Systems</h3>
              <div class="badge-row">
                <span class="blue-badge">Year 1</span>
                <span class="blue-badge">Subject</span>
              </div>
            </div>
          </div>
          <button type="button" class="solid-shelf-btn" onclick="window.location.href='books.php'">Browse Books</button>
        </div>
      </div>
    </section>

    <section class="home-section">
    <div class="shelf-cta-banner">
        <div class="shelf-cta-text">
            <h3 class="shelf-cta-title">Build Your Personal Academic Shelf</h3>
            <p class="shelf-cta-desc">Keep your courses and curated textbooks organized in one single place.</p>
        </div>
        <a href="shelf.php" class="shelf-cta-btn">Open My Shelf</a>
    </div>
 </section>
    
</main>
  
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
  


