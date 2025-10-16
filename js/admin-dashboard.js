// Admin Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is admin
    if (!UserManager.isAdmin()) {
        // Redirect to login if not admin
        alert('Access denied. Admin privileges required.');
        window.location.href = '../login.html';
        return;
    }

    // Display admin name
    const currentUser = UserManager.getCurrentUser();
    if (currentUser) {
        document.getElementById('admin-name').textContent = currentUser.name;
    }

    // Set up navigation
    setupNavigation();

    // Load dashboard data
    loadDashboardData();

    // Set up event listeners
    setupEventListeners();
    
    // Load initial data
    loadUsersData();
    loadAnimeData();
    loadHeroSliderData();
    loadSiteDesignData();
});

function setupNavigation() {
    const menuItems = document.querySelectorAll('.sidebar-menu a');
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all sections
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Remove active class from all menu items
            document.querySelectorAll('.sidebar-menu li').forEach(li => {
                li.classList.remove('active');
            });
            
            // Add active class to clicked menu item
            this.parentElement.classList.add('active');
            
            // Show corresponding section
            const targetSection = this.getAttribute('href').substring(1);
            document.getElementById(targetSection).classList.add('active');
            
            // Load data for the section if needed
            if (targetSection === 'users') {
                loadUsersData();
            } else if (targetSection === 'content') {
                loadAnimeData();
                loadHeroSliderData();
            } else if (targetSection === 'site-design') {
                loadSiteDesignData();
            }
        });
    });
}

function setupEventListeners() {
    // Logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            UserManager.clearCurrentUser();
            window.location.href = '../index.html';
        });
    }

    // Admin settings form
    const settingsForm = document.getElementById('admin-settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateAdminSettings();
        });
    }
    
    // Add anime button
    const addAnimeBtn = document.getElementById('add-anime-btn');
    if (addAnimeBtn) {
        addAnimeBtn.addEventListener('click', function() {
            openAnimeModal();
        });
    }
    
    // Save anime button
    const saveAnimeBtn = document.getElementById('save-anime-btn');
    if (saveAnimeBtn) {
        saveAnimeBtn.addEventListener('click', function() {
            saveAnime();
        });
    }
    
    // Add hero button
    const addHeroBtn = document.getElementById('add-hero-btn');
    if (addHeroBtn) {
        addHeroBtn.addEventListener('click', function() {
            alert('Add hero item functionality would be implemented here');
        });
    }
    
    // Site design buttons
    const updateLogoBtn = document.getElementById('update-logo-btn');
    if (updateLogoBtn) {
        updateLogoBtn.addEventListener('click', function() {
            updateLogo();
        });
    }
    
    const updateColorsBtn = document.getElementById('update-colors-btn');
    if (updateColorsBtn) {
        updateColorsBtn.addEventListener('click', function() {
            updateColors();
        });
    }
    
    const updateFooterBtn = document.getElementById('update-footer-btn');
    if (updateFooterBtn) {
        updateFooterBtn.addEventListener('click', function() {
            updateFooter();
        });
    }
}

function loadDashboardData() {
    // Load total users count
    const users = localStorage.getItem('users');
    const usersArray = users ? JSON.parse(users) : [];
    document.getElementById('total-users').textContent = usersArray.length;
    
    // Load total anime count
    const anime = localStorage.getItem('anime');
    const animeArray = anime ? JSON.parse(anime) : [];
    document.getElementById('total-anime').textContent = animeArray.length;
}

function loadUsersData() {
    const users = localStorage.getItem('users');
    const usersArray = users ? JSON.parse(users) : [];
    
    const tbody = document.getElementById('users-table-body');
    tbody.innerHTML = '';
    
    usersArray.forEach(user => {
        const row = document.createElement('tr');
        
        // Determine role
        const role = user.isAdmin ? 'Admin' : 'User';
        
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${role}</td>
            <td>
                ${user.isAdmin ? '' : `<button class="btn btn-danger btn-sm" onclick="deleteUser('${user.id}')">Delete</button>`}
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

function loadAnimeData() {
    // For demo purposes, we'll create some sample anime data
    let anime = localStorage.getItem('anime');
    let animeArray = anime ? JSON.parse(anime) : [
        {id: 1, title: "The Seven Deadly Sins: Wrath of the Gods", category: "Action", episodes: "18/18", views: "9141", image: "img/trending/trend-1.jpg"},
        {id: 2, title: "Gintama Movie 2: Kanketsu-hen - Yorozuya yo Eien", category: "Comedy", episodes: "18/18", views: "8520", image: "img/trending/trend-2.jpg"},
        {id: 3, title: "Shingeki no Kyojin Season 3 Part 2", category: "Action", episodes: "18/18", views: "12450", image: "img/trending/trend-3.jpg"},
        {id: 4, title: "Fullmetal Alchemist: Brotherhood", category: "Adventure", episodes: "18/18", views: "15600", image: "img/trending/trend-4.jpg"}
    ];
    
    // Save to localStorage if not exists
    if (!anime) {
        localStorage.setItem('anime', JSON.stringify(animeArray));
    }
    
    const tbody = document.getElementById('anime-table-body');
    tbody.innerHTML = '';
    
    animeArray.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.title}</td>
            <td>${item.category}</td>
            <td>${item.episodes}</td>
            <td>${item.views}</td>
            <td>
                <button class="btn btn-primary btn-sm" onclick="editAnime(${item.id})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteAnime(${item.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function loadHeroSliderData() {
    // For demo purposes, we'll create some sample hero data
    const heroItems = [
        {id: 1, title: "Fate / Stay Night: Unlimited Blade Works", category: "Adventure", description: "After 30 days of travel across the world..."},
        {id: 2, title: "Sword Art Online: Alicization", category: "Action", description: "Kirito faces his greatest challenge in the Underworld..."},
        {id: 3, title: "Demon Slayer: Mugen Train", category: "Action", description: "Tanjiro and his friends board a mysterious train..."}
    ];
    
    const tbody = document.getElementById('hero-slider-table-body');
    tbody.innerHTML = '';
    
    heroItems.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.title}</td>
            <td>${item.category}</td>
            <td>${item.description}</td>
            <td>
                <button class="btn btn-primary btn-sm">Edit</button>
                <button class="btn btn-danger btn-sm">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function loadSiteDesignData() {
    // Load saved design settings or use defaults
    const logoUrl = localStorage.getItem('siteLogo') || 'img/logo.png';
    const primaryColor = localStorage.getItem('primaryColor') || '#e53637';
    const secondaryColor = localStorage.getItem('secondaryColor') || '#000000';
    const footerText = localStorage.getItem('footerText') || 'Copyright &copy; 2025 All rights reserved | This template is made with <i class="fa fa-heart" aria-hidden="true"></i> by Colorlib';
    
    document.getElementById('logo-url').value = logoUrl;
    document.getElementById('primary-color').value = primaryColor;
    document.getElementById('secondary-color').value = secondaryColor;
    document.getElementById('footer-text').value = footerText;
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        const users = localStorage.getItem('users');
        const usersArray = users ? JSON.parse(users) : [];
        
        // Find user index
        const userIndex = usersArray.findIndex(user => user.id === userId);
        
        if (userIndex !== -1) {
            // Remove user from array
            usersArray.splice(userIndex, 1);
            
            // Save updated array
            localStorage.setItem('users', JSON.stringify(usersArray));
            
            // Reload users data
            loadUsersData();
            
            alert('User deleted successfully');
        }
    }
}

function openAnimeModal(animeId = null) {
    const modal = document.getElementById('animeModal');
    const modalTitle = document.getElementById('animeModalLabel');
    
    if (animeId) {
        // Edit existing anime
        modalTitle.textContent = 'Edit Anime';
        // Load anime data for editing
        const anime = localStorage.getItem('anime');
        const animeArray = anime ? JSON.parse(anime) : [];
        const animeItem = animeArray.find(item => item.id == animeId);
        
        if (animeItem) {
            document.getElementById('anime-id').value = animeItem.id;
            document.getElementById('anime-title').value = animeItem.title;
            document.getElementById('anime-category').value = animeItem.category;
            document.getElementById('anime-episodes').value = animeItem.episodes;
            document.getElementById('anime-views').value = animeItem.views;
            document.getElementById('anime-image').value = animeItem.image;
        }
    } else {
        // Add new anime
        modalTitle.textContent = 'Add New Anime';
        // Clear form
        document.getElementById('anime-form').reset();
        document.getElementById('anime-id').value = '';
    }
    
    // Show modal
    modal.style.display = 'block';
}

function saveAnime() {
    const id = document.getElementById('anime-id').value;
    const title = document.getElementById('anime-title').value;
    const category = document.getElementById('anime-category').value;
    const episodes = document.getElementById('anime-episodes').value;
    const views = document.getElementById('anime-views').value;
    const image = document.getElementById('anime-image').value;
    
    if (!title || !category || !episodes || !views || !image) {
        alert('Please fill in all fields');
        return;
    }
    
    // Get existing anime or initialize empty array
    const anime = localStorage.getItem('anime');
    const animeArray = anime ? JSON.parse(anime) : [];
    
    if (id) {
        // Update existing anime
        const index = animeArray.findIndex(item => item.id == id);
        if (index !== -1) {
            animeArray[index] = {id: parseInt(id), title, category, episodes, views, image};
        }
    } else {
        // Add new anime
        const newId = animeArray.length > 0 ? Math.max(...animeArray.map(item => item.id)) + 1 : 1;
        animeArray.push({id: newId, title, category, episodes, views, image});
    }
    
    // Save to localStorage
    localStorage.setItem('anime', JSON.stringify(animeArray));
    
    // Close modal
    document.getElementById('animeModal').style.display = 'none';
    
    // Reload anime data
    loadAnimeData();
    
    alert('Anime saved successfully');
}

function editAnime(animeId) {
    openAnimeModal(animeId);
}

function deleteAnime(animeId) {
    if (confirm('Are you sure you want to delete this anime?')) {
        const anime = localStorage.getItem('anime');
        const animeArray = anime ? JSON.parse(anime) : [];
        
        // Find anime index
        const animeIndex = animeArray.findIndex(item => item.id === animeId);
        
        if (animeIndex !== -1) {
            // Remove anime from array
            animeArray.splice(animeIndex, 1);
            
            // Save updated array
            localStorage.setItem('anime', JSON.stringify(animeArray));
            
            // Reload anime data
            loadAnimeData();
            
            alert('Anime deleted successfully');
        }
    }
}

function updateLogo() {
    const logoUrl = document.getElementById('logo-url').value;
    if (logoUrl) {
        localStorage.setItem('siteLogo', logoUrl);
        alert('Logo updated successfully');
    } else {
        alert('Please enter a valid logo URL');
    }
}

function updateColors() {
    const primaryColor = document.getElementById('primary-color').value;
    const secondaryColor = document.getElementById('secondary-color').value;
    
    localStorage.setItem('primaryColor', primaryColor);
    localStorage.setItem('secondaryColor', secondaryColor);
    
    alert('Colors updated successfully. Changes will be visible after refreshing the main site.');
}

function updateFooter() {
    const footerText = document.getElementById('footer-text').value;
    if (footerText) {
        localStorage.setItem('footerText', footerText);
        alert('Footer text updated successfully');
    } else {
        alert('Please enter footer text');
    }
}

function updateAdminSettings() {
    const email = document.getElementById('admin-email').value;
    const password = document.getElementById('admin-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    // Basic validation
    if (password && password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    // In a real application, you would update the admin account here
    // For this demo, we'll just show an alert
    alert('Admin settings updated successfully');
    
    // Reset form
    document.getElementById('admin-settings-form').reset();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('animeModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}