<!DOCTYPE html>
<html lang="en"> 
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>UniLEARN</title>

    <link rel="icon" href="../images/img/logo (2).png" type="png">
    <link rel="stylesheet" href="../css/navigation.css">
    <link rel="stylesheet" href="../css/text.css">
    <link rel="stylesheet" href="../css/subjects.css">
    <link rel="stylesheet" href="../css/footer.css">

    <script src="../js/direction.js" defer></script>
    <script src="../js/subject_search.js" defer></script>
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

      
        <section>
            <div class="container" id="container_1">

                <button class="main-button">Academic Courses</button>

                <br><br>

                <div class="tekst">
                    <h1 class="main-text">
                        Our Courses<br>
                        <span class="lower-text">Explore our courses</span>
                    </h1>

                    <p class="paragraph">
                        Find the right course, discover curated textbooks,and keep your entire academic journey structured and organized in one single shelf.</p>
                </div>

            </div>
        </section>

    
        <section>

            <div class="input_subject">

                <input type="text" name="search" class="subject_search" placeholder="Search subject...">

                <div class="inputs-container">

                    <div class="inputs">

                        <select name="Category" id="category">
                            <option value="">Categories</option>
                        </select>

                    </div>

                </div>

            </div>

        </section>

        
        <section class="subjects-container">

            <div class="subjects-grid" id="subjectsGrid">
            </div>

            <div class="no-results" id="noResults" style="display: none;">

                <div class="no-results-icon">🔍</div>

                <h3>No subjects found!</h3>

                <p> We couldn't find any subjects matching your search.Try another keyword.</p>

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
        <div class="social-row">
          <a href="#" class="social-btn">IG</a>
          <a href="#" class="social-btn">GH</a>
          <a href="#" class="social-btn">IN</a>
          <a href="#" class="social-btn">YT</a>
        </div>
      </div>
    </div>

    <div class="footer-copy">
      <p>&copy; 2026 UniLEARN Academic Platform. All rights reserved.</p>
    </div>
  </footer>


</body>
</html>