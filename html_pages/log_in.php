  <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UniLEARN</title>
    <link rel="icon" href="../images/img/logo (2).png" type="png">
    <link rel="stylesheet" href="../css/navigation.css">  
    <link rel="stylesheet" href="../css/mini_footer.css">
    <link rel="stylesheet" href="../css/log_in.css">
    <script src="../js/direction.js" defer></script>
    <script src="../js/pw_show.js" defer></script>
    <script src="../js/log_in_validation.js" defer></script>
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
    <div class="log_in">
    <div class="login-card">
    <h2 class="login-title">Welcome Back!</h2>
    <p class="login-subtitle">Login to access your personalized learning shelf</p>

    <form class="login-form" id="login-form">
      <div class="inputs">
        <label for="email">Email Address</label>
        <input type="email" id="email" placeholder="student@example.com" required>
      </div>

      <div class="inputs">
        <label for="password">Password</label>
        <div class="pw">
          <input type="password" id="password" placeholder="********" required>
          <button type="button" class="btn btn-ghost btn-sm" id="showPwLog" aria-pressed="false"><img src="../images/img/eye.png" alt=""></button>
        </div>
        <small id="password_Error_login" style="display: none;">Password must be at least 8 characters long.</small>
      </div>

      <div class="form-options">
        <label class="remember-me">
          <input type="checkbox"> Remember Me
        </label>
        <a href="#" class="forgot-password">Forgot Password?</a>
      </div>

      <button type="submit" class="submit">Login</button>
    </form>

    <p class="register">
      Don't have an account? <a href="../html_pages/sign_up.php">Register</a>
    </p>
  </div>
</div>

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
</html>