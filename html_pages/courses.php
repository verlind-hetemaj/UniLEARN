<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UniLEARN</title>
    <link rel="icon" href="../images/img/logo (2).png" type="png">
    <link rel="stylesheet" href="../css/courses.css">
    <link rel="stylesheet" href="../css/navigation.css">
    <link rel="stylesheet" href="../css/footer.css">
     <link rel="stylesheet" href="../css/text.css">
    <script src="../js/courses.js" defer></script>
    <script src="../js/direction.js" defer></script>
    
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
         <button class="main-button" id="subject-code">SSE</button>
         <br>
         <br>
        <h1 class="main-text">
    <span id="subject-title">Software System Engineering</span><br>
    <span class="lower-text">Recommended Courses</span>
</h1>
     <p class="paragraph" id="subject-desc">Explore software development, programming, and system architecture. </p>
</div>
    </div>

        <section class="details-section">
            <div class="tabs">
                <button class="tab-btn active" id="sse" onclick="loadSubject('sse', this)">Software Engineering</button>
                <button class="tab-btn" id="ce" onclick="loadSubject('ce', this)">Communication Eng.</button>
                <button class="tab-btn" id="de" onclick="loadSubject('de', this)">Data Engineering</button>
                <button class="tab-btn" id="wmp" onclick="loadSubject('wmp', this)">Web & Mobile</button>
                <button class="tab-btn" id="cs" onclick="loadSubject('cs', this)">Cyber Security</button>
                <button class="tab-btn" id="gm" onclick="loadSubject('gm', this)">Graphics & Multimedia</button>
            </div>

            <div class="video-grid" id="video-grid"></div>
        </section>

       
        <div class="modal" id="video-modal">
            <div class="modal-box">
                <div class="modal-top">
                    <h3 id="modal-title">Video Title</h3>
                    <button class="close-btn" onclick="closeVideo()">✕</button>
                </div>
                <iframe id="youtube-player" src="" allowfullscreen></iframe>
                <h4 id="modal-description">Video Description</h4>
            </div>
        </div>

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