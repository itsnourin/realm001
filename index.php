<?php
session_start();
if (isset($_SESSION['user_id'])) {
    header('Location: dashboard.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Enter the Realm - Dark Academia</title>
    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,700&display=swap" rel="stylesheet">
</head>
<body class="auth-page">
    <div id="loader">
        <div class="loader-content">
            <h1>Entering the Realm</h1>
            <div class="spinner"></div>
        </div>
    </div>

    <div id="content" class="hidden">
        <div class="auth-container">
            <div class="auth-header">
                <h1>Welcome to the Academy</h1>
                <p>Please sign in or create an account</p>
            </div>

            <div class="auth-forms">
                <div class="form-container" id="login-form">
                    <h2>Sign In</h2>
                    <form id="loginForm" action="auth.php" method="POST">
                        <input type="hidden" name="action" value="login">
                        <div class="form-group">
                            <label for="login-username">Username</label>
                            <input type="text" id="login-username" name="username" required>
                        </div>
                        <div class="form-group">
                            <label for="login-password">Password</label>
                            <input type="password" id="login-password" name="password" required>
                        </div>
                        <button type="submit" class="btn">Sign In</button>
                    </form>
                    <p class="form-switch">Don't have an account? <a href="#" id="show-signup">Sign Up</a></p>
                </div>

                <div class="form-container hidden" id="signup-form">
                    <h2>Create Account</h2>
                    <form id="signupForm" action="auth.php" method="POST">
                        <input type="hidden" name="action" value="signup">
                        <div class="form-group">
                            <label for="signup-username">Username</label>
                            <input type="text" id="signup-username" name="username" required>
                        </div>
                        <div class="form-group">
                            <label for="signup-password">Password</label>
                            <input type="password" id="signup-password" name="password" required>
                        </div>
                        <div class="form-group">
                            <label for="signup-confirm">Confirm Password</label>
                            <input type="password" id="signup-confirm" name="confirm_password" required>
                        </div>
                        <button type="submit" class="btn">Create Account</button>
                    </form>
                    <p class="form-switch">Already have an account? <a href="#" id="show-login">Sign In</a></p>
                </div>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>