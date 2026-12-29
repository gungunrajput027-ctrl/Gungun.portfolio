document.addEventListener('DOMContentLoaded', () => {
    const authBtn = document.getElementById('authBtn');
    const loginModal = document.getElementById('loginModal');
    const closeModal = document.getElementById('closeModal');
    const loginForm = document.getElementById('loginForm');
    const displayUser = document.getElementById('displayUser');

    let loggedInUser = localStorage.getItem('portfolioUser');

    function updateAuthUI() {
        if (loggedInUser) {
            displayUser.textContent = loggedInUser;
            authBtn.textContent = 'Logout';
        } else {
            displayUser.textContent = 'Guest';
            authBtn.textContent = 'Login';
        }
    }

    updateAuthUI();

    authBtn.addEventListener('click', () => {
        if (loggedInUser) {
            localStorage.removeItem('portfolioUser');
            loggedInUser = null;
            updateAuthUI();
        } else {
            loginModal.classList.remove('hidden');
        }
    });

    closeModal.addEventListener('click', () => {
        loginModal.classList.add('hidden');
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('usernameInput').value.trim();
        if (username) {
            loggedInUser = username;
            localStorage.setItem('portfolioUser', username);
            updateAuthUI();
            loginModal.classList.add('hidden');
            loginForm.reset();
        }
    });

    // Add Project
    const projectForm = document.getElementById('projectForm');
    const projectList = document.getElementById('projectList');

    projectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('projTitle').value.trim();
        const desc = document.getElementById('projDesc').value.trim();
        if (title && desc) {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `<h3>${title}</h3><p>${desc}</p>`;
            projectList.appendChild(card);
            projectForm.reset();
        }
    });

    // Add Friend
    const friendForm = document.getElementById('friendForm');
    const friendList = document.getElementById('friendList');

    friendForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('friendName').value.trim();
        const role = document.getElementById('friendRole').value.trim();
        if (name && role) {
            const card = document.createElement('div');
            card.className = 'card friend-card';
            card.innerHTML = `<h3>${name}</h3><p>${role}</p>`;
            friendList.appendChild(card);
            friendForm.reset();
        }
    });
});
