<?php
session_start();
include 'config.php';

$message = '';
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = $_POST['email'] ?? '';
    
    if (empty($email)) {
        $error = 'Please enter your email address';
    } else {
        // Check if email exists
        $stmt = $pdo->prepare("SELECT username FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();
        
        if ($user) {
            $message = 'Your username is: <strong>' . htmlspecialchars($user['username']) . '</strong>';
        } else {
            $error = 'No account found with that email address';
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Username - Dark Academia</title>
    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,700&display=swap" rel="stylesheet">
</head>
<body class="auth-page">
    <div class="auth-container">
        <div class="auth-header">
            <h1>Recover Username</h1>
            <p>Enter your email to retrieve your username</p>
        </div>

        <div class="auth-forms">
            <div class="form-container">
                <?php if ($message): ?>
                    <div class="message success"><?php echo $message; ?></div>
                    <div class="form-switch">
                        <a href="index.php">Return to login</a>
                    </div>
                <?php else: ?>
                    <?php if ($error): ?>
                        <div class="message error"><?php echo $error; ?></div>
                    <?php endif; ?>
                    
                    <form method="POST">
                        <div class="form-group">
                            <label for="email">Email Address</label>
                            <input type="email" id="email" name="email" required>
                        </div>
                        <button type="submit" class="btn">Recover Username</button>
                    </form>
                    
                    <div class="form-switch">
                        <a href="index.php">Back to login</a>
                    </div>
                <?php endif; ?>
            </div>
        </div>
    </div>
</body>
</html>