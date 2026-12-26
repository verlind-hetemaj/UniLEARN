<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UniLEARN</title>
    <link rel="icon" href="../images/img/logo (2).png" type="png">
    <link rel="stylesheet" href="../css/navigation.css">  
    <link rel="stylesheet" href="../css/sign_up.css">
    <link rel="stylesheet" href="../css/mini_footer.css">
    <script src="../js/sign_up_validation.js" defer></script>
    <script src="../js/terms_window.js" defer></script>
    <script src="../js/direction.js" defer></script>
    <link rel="stylesheet" href="../css/terms_window.css">
    <script src="../js/pw_show.js" defer></script>
</head>
<body>
     <header>
            <div class="logo_spot"  onclick="backToHome()">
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
      <section class="signup-section">
    <div class="signup-card">
      <div class="card-header">
        <h1>Create Account</h1>
        <p>Join UniLEARN today to track your academic growth</p>
      </div>

      <form class="signup-form" id="signup-form">
        <div class="inputs-container">
          <div class="inputs">
            <label for="firstName">First Name</label>
            <input type="text" id="firstName" placeholder="First Name" required>
            <small id="firstNameError" class="error-message" style="display: none;"></small>
          </div>
          <div class="inputs">
            <label for="lastName">Last Name</label>
            <input type="text" id="lastName" placeholder="Last Name" required>
            <small id="lastNameError" class="error-message" style="display: none;"></small>
          </div>
        </div>

      
        <div class="inputs-container">
          <div class="inputs">
            <label for="username">Username</label>
            <input type="text" id="username" placeholder="Username" required>
            <small id="usernameError" class="error-message" style="display: none;"></small>
          </div>
          <div class="inputs">
            <label for="email">Email Address</label>
            <input type="email" id="email" placeholder="student@example.com" required>
            <small id="emailError" class="error-message" style="display: none;"></small>
          </div>
        </div> 

        <div class="inputs-container">
          <div class="inputs">
            <label for="study-field">Study Field</label>
            <select id="study-field" required>
              <option value="">Select Field</option>
              <option value="software-engineering">SOFTWARE SYSTEM ENGINEERING (SSE)</option>
              <option value="communication-engineering">COMMUNICATION ENGINEERING(CE)</option>
              <option value="data-engineering">DATA ENGINEERING(DE)</option>
              <option value="web-programming">WEB & MOBILE PROGRAMMING (WMP)</option>
              <option value="cyber">CYBER SECURITY (CS)</option>
              <option value="graphics">GRAPHICS AND MULTIMEDIA (GM)</option>
            </select>
          </div>
          <div class="inputs">
            <label for="academicYear">Academic Year</label>
            <select id="academicYear" required>
              <option value="">Select Year</option>
              <option value="first">1st Year</option>
              <option value="second">2nd Year</option>
              <option value="third">3rd Year </option>
            </select>
          </div>
        </div>

       
        <div class="inputs-container">
          <div class="inputs">
            <label for="passwordS">Password</label>
             <div class="pw">
               <input type="password" id="passwordS" placeholder="********" required>
                <button type="button" class="btn btn-ghost btn-sm" id="showPwSign" aria-pressed="false"><img src="../images/img/eye.png" alt=""></button>
              </div>
              <small id="passwordError" class="error-message" style="display: none;"></small>
          </div>
          <div class="inputs">
            <label for="confirmPassword">Confirm Password</label>
            <div class="pw">
            <input type="password" id="confirmPassword" placeholder="********" required>
            <button type="button" class="btn btn-ghost btn-sm" id="showPwSignConfirm" aria-pressed="false"><img src="../images/img/eye.png" alt=""></button>
            </div>
            <small id="confirmPasswordError" class="error-message" style="display: none;"></small>    
          </div>
        </div>

        <div class="terms">
        <input type="checkbox" id="terms" required>
        <label for="terms">I agree to the</label>
        <a href="terms.php" id="openTerms">Terms and Conditions</a>
        </div>

        <button type="submit" class="submit">Sign Up</button>
      </form>

      <div class="card-footer">
        <p>Already have an account? <a href="../html_pages/log_in.php"><span>Login</span></a></p required>
      </div>
    </div>
  </section>
    </main>
    

<footer class="mini-footer">
    <div class="mini-footer-wrap">
        <p class="mini-copy">&copy; 2026 UniLEARN Academic Platform. All rights reserved.</p>
        <br>
        <div class="mini-social">
            <a href="#" class="mini-social-btn">IN</a>
            <a href="#" class="mini-social-btn">FB</a>
            <a href="#" class="mini-social-btn">IG</a>
        </div>
    </div>
</footer>



</body>

<div class="terms-modal" id="termsModal">

    <div class="terms-window">

        <button type="button" class="close-terms" id="closeTerms">
            &times;
        </button>

        <iframe src="terms.php" title="Terms and Conditions"></iframe>

    </div>

</div>



</html>