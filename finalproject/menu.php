<?php
// menu.php
// Nancy Thummar - Adriana Cruz - Paola Assis

require_once "php/pdo.php";

// gets items from menu
try {
    $sql = "SELECT item_name, item_desc, size, price, image_path
            FROM Menu
            ORDER BY id ASC";
    $stmt = $pdo->query($sql);
    $menu_items = $stmt->fetchAll(PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    die("Error loading menu items: " . $e->getMessage());
}
?>

<!--menu html-->

<!DOCTYPE html>

<head>
    <title>Brew &amp; Bloom – Menu</title>
    <link rel="stylesheet" href="css/style.css">
</head>

<body>
    <header>
        <div class="brandname">
            <h1>Brew & Bloom</h1>
            <p class="tagline">Sip &bull; Flourish &bull; Repeat</p>
        </div>

        <!-- Navigation Menu -->
        <nav>
            <a href="home.html">Home</a>
            <a href="menu.php" class="active">Menu</a>
            <a href="hours.html">Hours</a>
            <a href="about.html">About</a>
            <a href="reservations.html">Reservations</a>
            <a href="contact.html">Contact</a>
        </nav>
    </header>

    <main>
        <section class="maincontent">

            <h2>Our Menu</h2>
            <p>Explore our selection of coffee, matcha, and bakery items.</p>

            <div class="imageslideshow">
                <img src="img/coffee.jpeg" alt="coffee" class="coffee">
                <img src="img/bakery.jpeg" alt="bakery items" class="bakery">
                <img src="img/matcha.jpeg" alt="matcha" class="matcha">
            </div>

            <!-- Menu Table -->
            <table class="menu-table">
                <thead>
                    <tr>
                        <th>Dish</th>
                        <th>Description</th>
                        <th>Size</th>
                        <th>Price</th>
                    </tr>
                </thead>

                <tbody>
                    <?php if (!empty($menu_items)): ?>
                        <?php foreach ($menu_items as $item): ?>
                            <tr>
                                <td>
                                    <?php if (!empty($item['image_path'])): ?>
                                        <img src="<?php echo htmlspecialchars($item['image_path']); ?>"
                                            alt="<?php echo htmlspecialchars($item['item_name']); ?>" class="menu-image"><br>
                                    <?php endif; ?>
                                    <?php echo htmlspecialchars($item['item_name']); ?>
                                </td>
                                <td>
                                    <?php echo htmlspecialchars($item['item_desc']); ?>
                                </td>
                                <td>
                                    <?php echo htmlspecialchars($item['size']); ?>
                                </td>
                                <td>
                                    <?php echo htmlspecialchars($item['price']); ?>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <tr>
                            <!-- message in case there are no items on table -->
                            <td colspan="4">No items yet. Add some below!</td>
                        </tr>
                    <?php endif; ?>
                </tbody>
            </table>
        </section>

        <!-- Section to add new item -->
        <section class="maincontent">
            <h3>Add a New Menu Item</h3>
            <form action="php/add_item.php" method="post" class="menu-form" enctype="multipart/form-data">
                <label for="item_name">Item Name:</label>
                <input type="text" id="item_name" name="item_name" required>

                <label for="item_desc">Description:</label>
                <input type="text" id="item_desc" name="item_desc" maxlength="100">

                <label for="size">Size:</label>
                <input type="text" id="size" name="size" maxlength="10" required placeholder="12oz/16oz">

                <label for="price">Price ($):</label>
                <input type="text" id="price" name="price" required placeholder="e.g., 4.50">

                <label for="item_image">Item Image:</label>
                <input type="file" id="item_image" name="item_image" accept="image/*">

                <button type="submit">Add Item</button>
            </form>
        </section>
    </main>

    <!-- footer of the website -->
    <footer>
        <p>&copy; 2025 Brew &amp; Bloom</p>
        <p>1234 College Ave, Tallahassee, FL</p>
        <p>(555) 123-4567</p>
    </footer>

    <script src="js/script.js"></script>
</body>

</html>