<?php
session_start();
if (!isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dark Academia Dashboard</title>
    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,700&display=swap" rel="stylesheet">
</head>
<body>
    <div class="dashboard">
        <div class="top-bar">
            <h1>Welcome, <?php echo htmlspecialchars($_SESSION['user_name']); ?> ✦</h1>
            <div class="avatar-section">
                <img id="avatar" class="avatar" src="data:image/svg+xml;utf8,<?php echo urlencode('<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 128 128\'><defs><linearGradient id=\'g\' x1=\'0\' y1=\'0\' x2=\'1\' y2=\'1\'><stop offset=\'0%\' stop-color=\'#2b2722\'/><stop offset=\'100%\' stop-color=\'#1c1a17\'/></linearGradient></defs><rect width=\'128\' height=\'128\' rx=\'16\' fill=\'url(#g)\'/><g fill=\'none\' stroke=\'#e6dcc5\' stroke-width=\'4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'><path d=\'M26 88c22-30 56-58 76-66-8 20-38 54-68 76l-8-10z\'/><path d=\'M40 100c14-2 26-6 36-12M24 92c-2 4-2 8 2 12 4 4 8 4 12 2\'/><path d=\'M30 30h40a6 6 0 016 6v4H36a6 6 0 00-6 6v-16z\' fill=\'none\'/></g></svg>'); ?>" alt="Avatar">
                <input type="file" id="avatarUpload" accept="image/*" style="display: none;">
                <button class="avatar-btn" onclick="document.getElementById('avatarUpload').click()">Change Avatar</button>
                <button class="avatar-btn" id="removeAvatar">Reset Avatar</button>
                <a href="logout.php" class="avatar-btn">Sign Out</a>
            </div>
        </div>

        <div class="dashboard-grid">
            <div class="card">
                <div class="card-header">
                    <h2>To-Do List</h2>
                </div>
                <form id="todoForm" class="todo-form">
                    <input type="text" id="todoInput" class="todo-input" placeholder="Add a scholarly task..." required>
                    <button type="submit" class="btn">Add</button>
                </form>
                <ul id="todoList" class="todo-list">
                    <div class="empty-state">No tasks yet. Begin with a page of reading…</div>
                </ul>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2>Daily Quote</h2>
                </div>
                <p id="dailyQuote" class="quote-text">"Study the past if you would divine the future."</p>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h2>Schedule</h2>
            </div>
            <form id="scheduleForm" class="schedule-form">
                <input type="date" id="scheduleDate" class="schedule-input" required>
                <input type="time" id="scheduleTime" class="schedule-input" required>
                <input type="text" id="scheduleNote" class="schedule-input schedule-note" placeholder="Lecture: Rhetoric & Logic" required>
                <button type="submit" class="btn">Add</button>
            </form>
            <ul id="scheduleList" class="schedule-list">
                <div class="empty-state">Nothing scheduled. The hours are yours to conquer.</div>
            </ul>
        </div>

        <footer>
            Crafted in the dark by candlelight. ✦
        </footer>
    </div>

    <script src="script.js"></script>
</body>
</html>