const chartData = {
    '24h': {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'],
        newUser: [10, 15, 20, 45, 60, 35, 25],
        newBooks: [8, 12, 18, 50, 65, 40, 28],
        newIssue: [5, 8, 10, 30, 40, 20, 15]
    },
    '7d': {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        newUser: [30, 35, 40, 50, 45, 60, 55],
        newBooks: [40, 45, 50, 55, 50, 65, 60],
        newIssue: [20, 25, 22, 30, 28, 40, 35]
    },
    '1m': {
        labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'],
        newUser: [30, 40, 35, 50, 45, 60, 55, 70, 65, 75, 70, 80, 75, 85, 80, 90, 85, 95, 90, 100],
        newBooks: [40, 50, 45, 55, 50, 65, 60, 75, 70, 80, 75, 85, 80, 90, 85, 95, 90, 100, 95, 110],
        newIssue: [20, 25, 22, 30, 28, 40, 35, 50, 45, 60, 55, 70, 65, 80, 75, 90, 85, 100, 95, 110]
    },
    '1y': {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        newUser: [45, 50, 48, 65, 70, 75, 80, 85, 80, 75, 70, 90],
        newBooks: [50, 60, 55, 70, 75, 80, 85, 90, 85, 80, 75, 100],
        newIssue: [30, 35, 32, 45, 50, 55, 60, 65, 60, 55, 50, 75]
    }
};

let chart = null;

function initChart() {
    const ctx = document.getElementById('chart');
    if (!ctx) return;
    const data = chartData['1m'];
    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [
                {
                    label: 'New User',
                    data: data.newUser,
                    borderColor: '#7c5cff',
                    backgroundColor: 'rgba(124, 92, 255, 0.05)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: '#7c5cff',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 6
                },
                {
                    label: 'New Books',
                    data: data.newBooks,
                    borderColor: '#00d4aa',
                    backgroundColor: 'rgba(0, 212, 170, 0.05)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: '#00d4aa',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 6
                },
                {
                    label: 'New Issue Book',
                    data: data.newIssue,
                    borderColor: '#ff6b6b',
                    backgroundColor: 'rgba(255, 107, 107, 0.05)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: '#ff6b6b',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 13, weight: 'bold' },
                    bodyFont: { size: 12 },
                    borderColor: '#ddd',
                    borderWidth: 1
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 120,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        font: { size: 12 },
                        color: '#999'
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    },
                    ticks: {
                        font: { size: 12 },
                        color: '#999'
                    }
                }
            }
        }
    });
    return chart;
}

function updateChart(period) {
    if (!chart) return;
    const data = chartData[period];
    chart.data.labels = data.labels;
    chart.data.datasets[0].data = data.newUser;
    chart.data.datasets[1].data = data.newBooks;
    chart.data.datasets[2].data = data.newIssue;
    chart.update('active');
    showToast(`Chart updated for ${period} period`, 'info');
}

function setupTimeFilters() {
    const timeButtons = document.querySelectorAll('.time-btn');
    timeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            timeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const period = btn.dataset.period;
            updateChart(period);
        });
    });
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const nav = item.dataset.nav;
            if (nav) {
                e.preventDefault();
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
                showToast(`Navigated to ${nav.replace('-', ' ')}`, 'info');
            }
        });
    });
}

function setupDarkMode() {
    const darkModeBtn = document.getElementById('darkModeToggle');
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDarkMode = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDarkMode);
            darkModeBtn.textContent = isDarkMode ? '☀️ Switch to Light mode' : '🌙 Switch to Dark mode';
            showToast(`${isDarkMode ? 'Dark' : 'Light'} mode enabled`, 'info');
        });
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
            darkModeBtn.textContent = '☀️ Switch to Light mode';
        }
    }
}

function setupStatCards() {
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('click', () => {
            const stat = card.dataset.stat;
            statCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            showToast(`${stat.charAt(0).toUpperCase() + stat.slice(1)} selected`, 'info');
        });
    });
}

function setupTableInteractions() {
    const tableRows = document.querySelectorAll('.table-row');
    tableRows.forEach(row => {
        row.addEventListener('click', (e) => {
            if (e.target.closest('.more-btn')) return;
            tableRows.forEach(r => r.classList.remove('selected'));
            row.classList.add('selected');
        });
    });
    const sortableHeaders = document.querySelectorAll('.sortable');
    sortableHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const sortField = header.dataset.sort;
            sortTable(header.closest('table'), sortField);
        });
    });
    const rowMenuButtons = document.querySelectorAll('[data-action="row-menu"]');
    rowMenuButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const row = btn.closest('tr');
            const rowData = {
                id: row.querySelector('.row-id').textContent,
                member: row.querySelector('.row-member').textContent,
                duration: row.querySelector('.row-duration') ? row.querySelector('.row-duration').textContent : '',
                overdue: row.querySelector('.row-overdue') ? row.querySelector('.row-overdue').textContent : '',
                fines: row.querySelector('.row-fines') ? row.querySelector('.row-fines').textContent : ''
            };
            showRowModal(rowData);
        });
    });
}

function sortTable(table, field) {
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    rows.sort((a, b) => {
        let aVal, bVal;
        if (field === 'id') {
            aVal = parseInt(a.querySelector('.row-id').textContent);
            bVal = parseInt(b.querySelector('.row-id').textContent);
        } else if (field === 'member') {
            aVal = a.querySelector('.row-member').textContent;
            bVal = b.querySelector('.row-member').textContent;
        } else if (field === 'duration') {
            aVal = parseInt(a.querySelector('.row-duration').textContent);
            bVal = parseInt(b.querySelector('.row-duration').textContent);
        } else {
            return 0;
        }
        return typeof aVal === 'string' ? aVal.localeCompare(bVal) : aVal - bVal;
    });
    rows.forEach(row => tbody.appendChild(row));
    showToast('Table sorted by ' + field, 'info');
}

function showRowModal(rowData) {
    const modal = document.getElementById('rowModal');
    const modalBody = document.getElementById('modalBody');
    let content = '<table style="width: 100%; text-align: left;"><tr>';
    for (let key in rowData) {
        content += `<tr><td style="font-weight: bold; padding: 8px;">${key}:</td><td style="padding: 8px;">${rowData[key]}</td></tr>`;
    }
    content += '</table>';
    modalBody.innerHTML = content;
    modal.classList.add('show');
}

function setupSearch() {
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const results = document.getElementById('searchResults');
            if (query.length === 0) {
                results.style.display = 'none';
                return;
            }
            const tableRows = document.querySelectorAll('.table-row');
            const searchMatches = [];
            tableRows.forEach(row => {
                const member = row.querySelector('.row-member').textContent.toLowerCase();
                const id = row.querySelector('.row-id').textContent.toLowerCase();
                if (member.includes(query) || id.includes(query)) {
                    searchMatches.push({
                        id: row.querySelector('.row-id').textContent,
                        member: row.querySelector('.row-member').textContent
                    });
                }
            });
            if (searchMatches.length > 0) {
                results.innerHTML = searchMatches.map(match => 
                    `<div class="search-result-item">${match.member} (${match.id})</div>`
                ).join('');
                results.style.display = 'block';
            } else {
                results.innerHTML = '<div class="search-result-item">No results found</div>';
                results.style.display = 'block';
            }
        });
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-bar')) {
                document.getElementById('searchResults').style.display = 'none';
            }
        });
    }
}

function setupMessageInteractions() {
    const messageItems = document.querySelectorAll('.message-item');
    messageItems.forEach(item => {
        item.addEventListener('click', () => {
            item.dataset.read = 'true';
            const sender = item.querySelector('.msg-sender').textContent;
            showToast(`Opened message from ${sender}`, 'info');
        });
    });
    const viewMessagesBtn = document.querySelector('[data-action="view-messages"]');
    if (viewMessagesBtn) {
        viewMessagesBtn.addEventListener('click', () => {
            const modal = document.getElementById('messagesModal');
            const allMessages = document.getElementById('allMessages');
            const messages = document.querySelectorAll('.message-item');
            allMessages.innerHTML = Array.from(messages).map(msg => msg.cloneNode(true)).map(clone => {
                clone.style.borderBottom = '1px solid #ddd';
                return clone.outerHTML;
            }).join('');
            modal.classList.add('show');
        });
    }
}

function setupProfileDropdown() {
    const profileTrigger = document.querySelector('.profile-trigger');
    const profileMenu = document.getElementById('profileMenu');
    if (profileTrigger) {
        profileTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            profileMenu.classList.toggle('show');
        });
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.user-profile')) {
                profileMenu.classList.remove('show');
            }
        });
        const dropdownItems = profileMenu.querySelectorAll('.dropdown-item');
        dropdownItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const action = item.dataset.action;
                showToast(`${action.charAt(0).toUpperCase() + action.slice(1)} clicked`, 'info');
                profileMenu.classList.remove('show');
            });
        });
    }
}

function setupNotifications() {
    const notificationBtn = document.getElementById('notificationBtn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            showToast('You have 3 new notifications', 'info');
        });
    }
}

function setupSettings() {
    const settingsBtn = document.getElementById('settingsBtn');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            showToast('Settings panel opening...', 'info');
        });
    }
}

function setupBooksCarousel() {
    const carousel = document.querySelector('.books-carousel');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    if (carousel && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            carousel.scrollLeft -= 100;
        });
        nextBtn.addEventListener('click', () => {
            carousel.scrollLeft += 100;
        });
        carousel.addEventListener('wheel', (e) => {
            e.preventDefault();
            carousel.scrollLeft += e.deltaY;
        });
        const bookItems = document.querySelectorAll('.book-item');
        bookItems.forEach(item => {
            item.addEventListener('click', () => {
                const bookTitle = item.querySelector('.book-title').textContent;
                showToast(`${bookTitle} selected`, 'info');
            });
        });
    }
}

function setupStatsCardLarge() {
    const statsCard = document.querySelector('.stats-card-large');
    const bookStatItems = document.querySelectorAll('.book-stat-item');
    if (statsCard) {
        statsCard.addEventListener('click', () => {
            showToast('Total books card expanded', 'info');
        });
        bookStatItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const type = item.dataset.bookType;
                const value = item.querySelector('strong').textContent;
                showToast(`${type.replace('-', ' ')}: ${value}`, 'info');
            });
        });
    }
}

function setupExpandButtons() {
    const expandBorrowedBtn = document.querySelector('[data-action="expand-borrowed"]');
    const expandOverdueBtn = document.querySelector('[data-action="expand-overdue"]');
    if (expandBorrowedBtn) {
        expandBorrowedBtn.addEventListener('click', () => {
            const modal = document.getElementById('expandModal');
            const expandTitle = document.getElementById('expandTitle');
            const expandContent = document.getElementById('expandContent');
            expandTitle.textContent = 'All Borrowed Books';
            const table = document.querySelector('.borrowed-table').cloneNode(true);
            expandContent.innerHTML = table.outerHTML;
            modal.classList.add('show');
        });
    }
    if (expandOverdueBtn) {
        expandOverdueBtn.addEventListener('click', () => {
            const modal = document.getElementById('expandModal');
            const expandTitle = document.getElementById('expandTitle');
            const expandContent = document.getElementById('expandContent');
            expandTitle.textContent = 'All Overdue Books';
            const table = document.querySelector('.overdue-table').cloneNode(true);
            expandContent.innerHTML = table.outerHTML;
            modal.classList.add('show');
        });
    }
}

function setupModalClosers() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('show');
            });
        }
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
        const cancelBtn = modal.querySelector('[data-action="close"]');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                modal.classList.remove('show');
            });
        }
    });
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            if (e.key === 'k') {
                e.preventDefault();
                document.getElementById('globalSearch').focus();
            }
        }
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.show').forEach(modal => {
                modal.classList.remove('show');
            });
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initChart();
    setupTimeFilters();
    setupNavigation();
    setupDarkMode();
    setupStatCards();
    setupTableInteractions();
    setupSearch();
    setupMessageInteractions();
    setupProfileDropdown();
    setupNotifications();
    setupSettings();
    setupBooksCarousel();
    setupStatsCardLarge();
    setupExpandButtons();
    setupModalClosers();
    setupKeyboardShortcuts();
    console.log('🎉 Dashboard initialized successfully!');
    showToast('Dashboard loaded successfully', 'success');
});

window.addEventListener('resize', () => {
    if (chart) {
        chart.resize();
    }
});
