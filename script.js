// Global state
let currentSection = 'home';
let isDarkMode = false;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    loadThemePreference();
    createExperimentSections();
});

// Initialize event listeners
function initializeEventListeners() {
    // Navigation items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const id = item.getAttribute('data-id');
            showSection(id);
            closeMenuOnMobile();
        });
    });

    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    const closeSidebar = document.getElementById('closeSidebar');

    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        sidebar.classList.toggle('active');
    });

    closeSidebar?.addEventListener('click', () => {
        hamburger.classList.remove('active');
        sidebar.classList.remove('active');
    });

    // Close sidebar when clicking outside
    document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            sidebar.classList.remove('active');
        }
    });

    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    themeToggle?.addEventListener('click', toggleTheme);

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput?.addEventListener('input', (e) => {
        filterExperiments(e.target.value);
    });

    // Scroll to top button
    const scrollToTop = document.getElementById('scrollToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTop?.classList.add('show');
        } else {
            scrollToTop?.classList.remove('show');
        }
    });

    scrollToTop?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Create experiment sections dynamically
function createExperimentSections() {
    const mainContent = document.getElementById('mainContent');

    Object.keys(experiments).forEach(expId => {
        const exp = experiments[expId];
        const section = document.createElement('section');
        section.id = expId;
        section.className = 'content-section';

        const isSQL = !exp.mongo;
        const isMongo = !exp.sql;

        let sqlCode = exp.sql || '';
        let mongoCode = exp.mongo || '';

        section.innerHTML = `
            <div class="experiment-header">
                <h2>${exp.title}</h2>
                <button class="back-btn" onclick="showHome()">← Back to Home</button>
            </div>

            <div class="section-card">
                <h3>📋 Problem Statement</h3>
                <p>${exp.problemStatement}</p>
            </div>

            <div class="section-card">
                <h3>🎯 Objective</h3>
                <p>${exp.objective}</p>
            </div>

            ${isSQL || (!isSQL && !isMongo) ? `
            <div class="section-card">
                <div class="code-header">
                    <h3>💾 SQL Code</h3>
                    <button class="copy-btn" onclick="copyToClipboard(this, 'sql-${expId}')">Copy</button>
                </div>
                <pre><code id="sql-${expId}" class="language-sql">${escapeHtml(sqlCode)}</code></pre>
            </div>
            ` : ''}

            ${isMongo ? `
            <div class="section-card">
                <div class="code-header">
                    <h3>🍃 MongoDB Code</h3>
                    <button class="copy-btn" onclick="copyToClipboard(this, 'mongo-${expId}')">Copy</button>
                </div>
                <pre><code id="mongo-${expId}" class="language-javascript">${escapeHtml(mongoCode)}</code></pre>
            </div>
            ` : ''}

            <div class="section-card">
                <h3>❓ Viva Explanation</h3>
                <div>${exp.viva}</div>
            </div>
        `;

        mainContent.appendChild(section);
    });

    // Highlight code blocks
    setTimeout(() => {
        document.querySelectorAll('pre code').forEach(block => {
            hljs.highlightElement(block);
        });
    }, 100);
}

// Show specific section
function showSection(id) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const section = document.getElementById(id);
    if (section) {
        section.classList.add('active');
    }

    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-id="${id}"]`)?.classList.add('active');

    currentSection = id;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show home section
function showHome() {
    showSection('home');
}

// Copy to clipboard
function copyToClipboard(button, elementId) {
    const element = document.getElementById(elementId);
    const text = element.innerText;

    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.innerText;
        button.innerText = 'Copied!';
        button.classList.add('copied');

        setTimeout(() => {
            button.innerText = originalText;
            button.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Failed to copy code');
    });
}

// Filter experiments by search
function filterExperiments(searchTerm) {
    const lowerSearch = searchTerm.toLowerCase();
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        const text = item.innerText.toLowerCase();
        if (text.includes(lowerSearch)) {
            item.style.display = '';
        } else if (item.getAttribute('data-id') !== 'home') {
            item.style.display = 'none';
        }
    });
}

// Toggle dark mode
function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

// Load theme preference
function loadThemePreference() {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') {
        isDarkMode = true;
        document.body.classList.add('dark-mode');
    }
}

// Close menu on mobile after selection
function closeMenuOnMobile() {
    if (window.innerWidth <= 768) {
        const hamburger = document.getElementById('hamburger');
        const sidebar = document.getElementById('sidebar');
        hamburger?.classList.remove('active');
        sidebar?.classList.remove('active');
    }
}

// Escape HTML for safety
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Add smooth scroll behavior
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.href.startsWith('#')) {
        e.preventDefault();
        const target = e.target.href.substring(1);
        const element = document.getElementById(target);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }
});
