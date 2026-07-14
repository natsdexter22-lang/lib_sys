<?php
// Database Connection & Config
require_once(__DIR__ . '/../config/db.php');
require_once(__DIR__ . '/../config/config.php');

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    header("Location: " . base_url() . "index.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>
    <link rel="stylesheet" href="<?php echo base_url(); ?>assets/dashboard.css">
    <link rel="stylesheet" href="<?php echo base_url(); ?>assets/sidebar.css">
    <link rel="stylesheet" href="<?php echo base_url(); ?>assets/style.css">
</head>
<body>
    <div class="container">
        <!-- Sidebar -->
        <?php require_once(__DIR__ . '/../includes/sidenav.php'); ?>

        <!-- Main Content -->
        <main class="main-content">
            <!-- Header -->
            <?php require_once(__DIR__ . '/../includes/header.php'); ?>

            <!-- Content Area -->
            <div class="content">
                <!-- Analytical Overview Section -->
                <section class="overview-section">
                    <h2>Analytical Overview</h2>
                    
                    <div class="stats-grid">
                        <div class="stat-card" data-stat="books">
                            <div class="stat-icon books">📚</div>
                            <div class="stat-content">
                                <h3>Books</h3>
                                <p class="stat-number">49,040</p>
                            </div>
                        </div>

                        <div class="stat-card" data-stat="users">
                            <div class="stat-icon users">👥</div>
                            <div class="stat-content">
                                <h3>Users</h3>
                                <p class="stat-number">39,455</p>
                            </div>
                        </div>

                        <div class="stat-card" data-stat="borrowed">
                            <div class="stat-icon borrowed">📤</div>
                            <div class="stat-content">
                                <h3>Borrowed Books</h3>
                                <p class="stat-number">14,476</p>
                            </div>
                        </div>

                        <div class="stat-card" data-stat="overdue">
                            <div class="stat-icon overdue">⚠️</div>
                            <div class="stat-content">
                                <h3>Overdue Books</h3>
                                <p class="stat-number">24,454</p>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- Main Grid -->
                <div class="main-grid">
                    <!-- Left Column -->
                    <div class="left-column">
                        <!-- Chart Section -->
                        <section class="chart-section">
                            <div class="section-header">
                                <h3>Summary</h3>
                                <div class="time-filters">
                                    <button class="time-btn" data-period="24h">24h</button>
                                    <button class="time-btn" data-period="7d">7d</button>
                                    <button class="time-btn active" data-period="1m">1m</button>
                                    <button class="time-btn" data-period="1y">1y</button>
                                </div>
                            </div>
                            <div class="chart-container">
                                <canvas id="chart"></canvas>
                            </div>
                            <div class="chart-legend">
                                <span class="legend-item"><span class="legend-dot" style="background: #7c5cff;"></span> New User</span>
                                <span class="legend-item"><span class="legend-dot" style="background: #00d4aa;"></span> New Books</span>
                                <span class="legend-item"><span class="legend-dot" style="background: #ff6b6b;"></span> New Issue Book</span>
                            </div>
                        </section>

                        <!-- Tables Section -->
                        <div class="tables-grid">
                            <!-- Borrowed Books Table -->
                            <section class="table-section">
                                <div class="section-header">
                                    <h3>Borrowed Book List</h3>
                                    <span class="tag-red" data-action="expand-borrowed">See all</span>
                                </div>
                                <table class="data-table borrowed-table">
                                    <thead>
                                        <tr>
                                            <th class="sortable" data-sort="id">ID <span class="sort-icon">↕️</span></th>
                                            <th class="sortable" data-sort="member">Member <span class="sort-icon">↕️</span></th>
                                            <th class="sortable" data-sort="duration">Duration <span class="sort-icon">↕️</span></th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="table-row" data-id="87394">
                                            <td class="row-id">87394</td>
                                            <td class="row-member">Brandon Kartier</td>
                                            <td class="row-duration">5 days</td>
                                            <td><button class="more-btn" data-action="row-menu">⋮</button></td>
                                        </tr>
                                        <tr class="table-row" data-id="83949">
                                            <td class="row-id">83949</td>
                                            <td class="row-member">Lincoln Stewart</td>
                                            <td class="row-duration">6 days</td>
                                            <td><button class="more-btn" data-action="row-menu">⋮</button></td>
                                        </tr>
                                        <tr class="table-row" data-id="82749">
                                            <td class="row-id">82749</td>
                                            <td class="row-member">Martin Gusher</td>
                                            <td class="row-duration">3 days</td>
                                            <td><button class="more-btn" data-action="row-menu">⋮</button></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </section>

                            <!-- Overdue Books Table -->
                            <section class="table-section">
                                <div class="section-header">
                                    <h3>Overdue Book List</h3>
                                    <span class="tag-red" data-action="expand-overdue">See all</span>
                                </div>
                                <table class="data-table overdue-table">
                                    <thead>
                                        <tr>
                                            <th class="sortable" data-sort="id">ID <span class="sort-icon">↕️</span></th>
                                            <th class="sortable" data-sort="member">Member <span class="sort-icon">↕️</span></th>
                                            <th class="sortable" data-sort="overdue">Overdue <span class="sort-icon">↕️</span></th>
                                            <th class="sortable" data-sort="fines">Fines <span class="sort-icon">↕️</span></th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="table-row" data-id="88349">
                                            <td class="row-id">88349</td>
                                            <td class="row-member">Robert Cathers</td>
                                            <td class="row-overdue">7 days</td>
                                            <td class="row-fines">1,200</td>
                                            <td><button class="more-btn" data-action="row-menu">⋮</button></td>
                                        </tr>
                                        <tr class="table-row" data-id="83915">
                                            <td class="row-id">83915</td>
                                            <td class="row-member">Kevin Schmicter</td>
                                            <td class="row-overdue">4 days</td>
                                            <td class="row-fines">2,500</td>
                                            <td><button class="more-btn" data-action="row-menu">⋮</button></td>
                                        </tr>
                                        <tr class="table-row" data-id="85720">
                                            <td class="row-id">85720</td>
                                            <td class="row-member">James Bergson</td>
                                            <td class="row-overdue">3 days</td>
                                            <td class="row-fines">800</td>
                                            <td><button class="more-btn" data-action="row-menu">⋮</button></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </section>
                        </div>
                    </div>

                    <!-- Right Column -->
                    <aside class="right-column">
                        <!-- Stats Card -->
                        <div class="stats-card-large" data-toggle="stats-detail">
                            <h3 class="total-books">9,800</h3>
                            <p>Total Books</p>
                            <div class="book-stats">
                                <div class="book-stat-item" data-book-type="issue">
                                    <span>Issue Book</span>
                                    <strong>7,048</strong>
                                </div>
                                <div class="book-stat-item" data-book-type="return">
                                    <span>Return Book</span>
                                    <strong>3,225</strong>
                                </div>
                                <div class="book-stat-item" data-book-type="borrowed">
                                    <span>Borrowed Book</span>
                                    <strong>3,633</strong>
                                </div>
                                <div class="book-stat-item" data-book-type="replaced">
                                    <span>Replaced Book</span>
                                    <strong>1,383</strong>
                                </div>
                                <div class="book-stat-item" data-book-type="loans">
                                    <span>Loans</span>
                                    <strong>5,974</strong>
                                </div>
                            </div>
                            <button class="btn-add" data-action="add-card">+ Add a library card</button>
                        </div>

                        <!-- Requested Books -->
                        <section class="requested-books">
                            <h3>Requested Books</h3>
                            <div class="books-carousel">
                                <div class="book-item" data-book-id="book1">
                                    <img src="<?php echo base_url(); ?>assets/image/book1.jpg" alt="Book" class="book-cover">
                                    <p class="book-title">Artificial Intelligence</p>
                                    <small class="book-author">by J.A. Furresty</small>
                                </div>
                                <div class="book-item" data-book-id="book2">
                                    <img src="<?php echo base_url(); ?>assets/image/book2.jpg" alt="Book" class="book-cover">
                                    <p class="book-title">AI in Pattern</p>
                                    <small class="book-author">by Emma Demos</small>
                                </div>
                            </div>
                            <div class="carousel-controls">
                                <button class="carousel-btn prev">❮</button>
                                <button class="carousel-btn next">❯</button>
                            </div>
                        </section>

                        <!-- Messages -->
                        <section class="messages-section">
                            <div class="section-header">
                                <h3>Messages</h3>
                                <span class="badge" id="message-count">3</span>
                            </div>
                            <div class="messages-list">
                                <div class="message-item" data-message-id="msg1" data-read="false">
                                    <img src="<?php echo base_url(); ?>assets/image/avatar.jpg" alt="User" class="msg-avatar">
                                    <div class="msg-content">
                                        <div class="msg-header">
                                            <strong class="msg-sender">Jerry Kettler</strong>
                                            <span class="msg-time">2 minutes ago</span>
                                        </div>
                                        <p class="msg-text">Hey! UI urgent</p>
                                    </div>
                                </div>
                                <div class="message-item" data-message-id="msg2" data-read="false">
                                    <img src="<?php echo base_url(); ?>assets/image/avatar.jpg" alt="User" class="msg-avatar">
                                    <div class="msg-content">
                                        <div class="msg-header">
                                            <strong class="msg-sender">Zaylen Smith</strong>
                                            <span class="msg-time">5 minutes ago</span>
                                        </div>
                                        <p class="msg-text">On Page</p>
                                    </div>
                                </div>
                                <div class="message-item" data-message-id="msg3" data-read="false">
                                    <img src="<?php echo base_url(); ?>assets/image/avatar.jpg" alt="User" class="msg-avatar">
                                    <div class="msg-content">
                                        <div class="msg-header">
                                            <strong class="msg-sender">James Poleti</strong>
                                            <span class="msg-time">1 hour ago</span>
                                        </div>
                                        <p class="msg-text">Need help...</p>
                                    </div>
                                </div>
                            </div>
                            <button class="btn-see-all" data-action="view-messages">See all messages >></button>
                        </section>
                    </aside>
                </div>
            </div>
        </main>
    </div>

    <!-- Modal for row details -->
    <div id="rowModal" class="modal">
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <h2>Row Details</h2>
            <div id="modalBody"></div>
            <div class="modal-actions">
                <button class="btn-modal" data-action="edit">Edit</button>
                <button class="btn-modal" data-action="delete">Delete</button>
                <button class="btn-modal cancel" data-action="close">Close</button>
            </div>
        </div>
    </div>

    <!-- Modal for expanded tables -->
    <div id="expandModal" class="modal">
        <div class="modal-content modal-large">
            <span class="modal-close">&times;</span>
            <h2 id="expandTitle">Expanded Table</h2>
            <div id="expandContent" style="overflow-x: auto;"></div>
        </div>
    </div>

    <!-- Modal for all messages -->
    <div id="messagesModal" class="modal">
        <div class="modal-content modal-large">
            <span class="modal-close">&times;</span>
            <h2>All Messages</h2>
            <div id="allMessages" class="all-messages-list"></div>
        </div>
    </div>

    <?php require_once(__DIR__ . '/../includes/footer.php'); ?>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="<?php echo base_url(); ?>assets/script.js"></script>
</body>
</html>
