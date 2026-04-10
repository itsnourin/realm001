document.addEventListener('DOMContentLoaded', function() {
    // Show loader initially
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
        document.getElementById('content').classList.remove('hidden');
    }, 2000);
    
    // Form switching
    const showSignup = document.getElementById('show-signup');
    const showLogin = document.getElementById('show-login');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    if (showSignup && showLogin) {
        showSignup.addEventListener('click', (e) => {
            e.preventDefault();
            loginForm.classList.add('hidden');
            signupForm.classList.remove('hidden');
        });
        
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            signupForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        });
    }
    
    // Form validation
    const signupFormEl = document.getElementById('signupForm');
    if (signupFormEl) {
        signupFormEl.addEventListener('submit', function(e) {
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('signup-confirm').value;
            
            if (password !== confirmPassword) {
                e.preventDefault();
                showMessage('Passwords do not match', 'error');
            }
        });
    }
    
    // Dashboard functionality
    if (document.querySelector('.dashboard')) {
        initDashboard();
    }
});

function showMessage(message, type) {
    // Remove any existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    const messageEl = document.createElement('div');
    messageEl.className = `message ${type}`;
    messageEl.textContent = message;
    
    const forms = document.querySelector('.auth-forms') || document.querySelector('.dashboard');
    forms.prepend(messageEl);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageEl.remove();
    }, 5000);
}

function initDashboard() {
    // Load todos
    loadTodos();
    
    // Load schedule
    loadSchedule();
    
    // Set up event listeners
    document.getElementById('todoForm').addEventListener('submit', addTodo);
    document.getElementById('scheduleForm').addEventListener('submit', addScheduleItem);
    
    // Avatar upload
    document.getElementById('avatarUpload').addEventListener('change', handleAvatarUpload);
    document.getElementById('removeAvatar').addEventListener('click', removeAvatar);
}

function loadTodos() {
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    const todoList = document.getElementById('todoList');
    
    if (todos.length === 0) {
        todoList.innerHTML = '<div class="empty-state">No tasks yet. Begin with a page of reading…</div>';
        return;
    }
    
    todoList.innerHTML = '';
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.innerHTML = `
            <label>
                <input type="checkbox" ${todo.completed ? 'checked' : ''}>
                <span class="${todo.completed ? 'completed' : ''}">${todo.text}</span>
            </label>
            <button class="delete-btn" onclick="deleteTodo('${todo.id}')">✕</button>
        `;
        
        const checkbox = li.querySelector('input');
        checkbox.addEventListener('change', () => toggleTodo(todo.id));
        
        todoList.appendChild(li);
    });
}

function addTodo(e) {
    e.preventDefault();
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    const newTodo = {
        id: Date.now().toString(),
        text,
        completed: false
    };
    
    todos.unshift(newTodo);
    localStorage.setItem('todos', JSON.stringify(todos));
    
    input.value = '';
    loadTodos();
}

function toggleTodo(id) {
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        localStorage.setItem('todos', JSON.stringify(todos));
        loadTodos();
    }
}

function deleteTodo(id) {
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    const filtered = todos.filter(t => t.id !== id);
    localStorage.setItem('todos', JSON.stringify(filtered));
    loadTodos();
}

function loadSchedule() {
    const schedule = JSON.parse(localStorage.getItem('schedule') || '[]');
    const scheduleList = document.getElementById('scheduleList');
    
    if (schedule.length === 0) {
        scheduleList.innerHTML = '<div class="empty-state">Nothing scheduled. The hours are yours to conquer.</div>';
        return;
    }
    
    scheduleList.innerHTML = '';
    schedule.forEach(item => {
        const li = document.createElement('li');
        li.className = 'schedule-item';
        li.innerHTML = `
            <div class="schedule-details">
                <div class="schedule-time">${item.date} • ${item.time}</div>
                <div class="schedule-note-text">${item.note}</div>
            </div>
            <button class="delete-btn" onclick="deleteScheduleItem('${item.id}')">✕</button>
        `;
        scheduleList.appendChild(li);
    });
}

function addScheduleItem(e) {
    e.preventDefault();
    const date = document.getElementById('scheduleDate').value;
    const time = document.getElementById('scheduleTime').value;
    const note = document.getElementById('scheduleNote').value;
    
    if (!date || !time || !note) return;
    
    const schedule = JSON.parse(localStorage.getItem('schedule') || '[]');
    const newItem = {
        id: Date.now().toString(),
        date,
        time,
        note
    };
    
    schedule.unshift(newItem);
    localStorage.setItem('schedule', JSON.stringify(schedule));
    
    document.getElementById('scheduleForm').reset();
    loadSchedule();
}

function deleteScheduleItem(id) {
    const schedule = JSON.parse(localStorage.getItem('schedule') || '[]');
    const filtered = schedule.filter(item => item.id !== id);
    localStorage.setItem('schedule', JSON.stringify(filtered));
    loadSchedule();
}

function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    if (file.size > 2 * 1024 * 1024) {
        showMessage('Image size should be less than 2MB', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(event) {
        localStorage.setItem('avatar', event.target.result);
        document.getElementById('avatar').src = event.target.result;
        showMessage('Avatar updated successfully', 'success');
    };
    reader.readAsDataURL(file);
}

function removeAvatar() {
    localStorage.removeItem('avatar');
    document.getElementById('avatar').src = 'data:image/svg+xml;utf8,' + 
        encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#2b2722'/><stop offset='100%' stop-color='#1c1a17'/></linearGradient></defs><rect width='128' height='128' rx='16' fill='url(#g)'/><g fill='none' stroke='#e6dcc5' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'><path d='M26 88c22-30 56-58 76-66-8 20-38 54-68 76l-8-10z'/><path d='M40 100c14-2 26-6 36-12M24 92c-2 4-2 8 2 12 4 4 8 4 12 2'/><path d='M30 30h40a6 6 0 016 6v4H36a6 6 0 00-6 6v-16z' fill='none'/></g></svg>`);
    showMessage('Avatar reset to default', 'success');
}

// Load saved avatar if exists
window.addEventListener('load', function() {
    if (document.getElementById('avatar')) {
        const savedAvatar = localStorage.getItem('avatar');
        if (savedAvatar) {
            document.getElementById('avatar').src = savedAvatar;
        }
    }
    
    // Set daily quote
    setDailyQuote();
});

function setDailyQuote() {
    const quotes = [
        "Study the past if you would divine the future.",
        "We are all apprentices in a craft where no one ever becomes a master.",
        "The ink of the scholar is holier than the blood of the martyr.",
        "Libraries are full of ideas—perhaps the most dangerous and powerful of all weapons.",
        "There is no friend as loyal as a book.",
        "Nothing, to my way of thinking, is a better proof of a well-ordered mind than a man's ability to stop just where he is and pass some time in his own company.",
        "What we know is a drop, what we don't know is an ocean.",
    ];
    
    const today = new Date().toDateString();
    const cachedQuote = localStorage.getItem('dailyQuote');
    
    if (cachedQuote) {
        const { date, quote } = JSON.parse(cachedQuote);
        if (date === today && document.getElementById('dailyQuote')) {
            document.getElementById('dailyQuote').textContent = `"${quote}"`;
            return;
        }
    }
    
    // Deterministic rotation by day of year
    const start = new Date(new Date().getFullYear(), 0, 0);
    const diff = new Date().getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const day = Math.floor(diff / oneDay);
    const quote = quotes[day % quotes.length];
    
    localStorage.setItem('dailyQuote', JSON.stringify({ date: today, quote }));
    
    if (document.getElementById('dailyQuote')) {
        document.getElementById('dailyQuote').textContent = `"${quote}"`;
    }
}