<?php
// add_item.php
// Nancy Thummar - Adriana Cruz - Paola Assis

require_once "pdo.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // Values from form
    $item_name = trim($_POST["item_name"] ?? "");
    $item_desc = trim($_POST["item_desc"] ?? "");
    $price = trim($_POST["price"] ?? "");
    $size = trim($_POST["size"] ?? "");


    if ($item_name === "" || $price === "" || $size === "") {
        die("Please fill in at least Item Name, Price, and Size.");
    }

    if (!is_numeric($price)) {
        die("Price must be a valid number.");
    }

    // to upload images
    $image_path = null;

    if (isset($_FILES["item_image"]) && $_FILES["item_image"]["error"] === UPLOAD_ERR_OK) {

        $tmp_name = $_FILES["item_image"]["tmp_name"];
        $original_name = $_FILES["item_image"]["name"];

        // to get the extensions
        $ext = pathinfo($original_name, PATHINFO_EXTENSION);
        $ext = strtolower($ext);

        $allowed = array("jpg", "jpeg", "png", "gif");
        if (!in_array($ext, $allowed)) {
            die("Only JPG, JPEG, PNG, and GIF files are allowed.");
        }
        $new_name = uniqid("menu_", true) . "." . $ext;

        $destination = "../img/menu/" . $new_name;  // Destination path 
        if (!move_uploaded_file($tmp_name, $destination)) {
            die("Error uploading image file.");
        }
        $image_path = "img/menu/" . $new_name;
    }

    // Moves the element to database
    try {
        $sql = "INSERT INTO menu (item_name, item_desc, price, size, image_path)
                VALUES (:item_name, :item_desc, :price, :size, :image_path)";

        $stmt = $pdo->prepare($sql);
        $stmt->bindParam(":item_name", $item_name);
        $stmt->bindParam(":item_desc", $item_desc);
        $stmt->bindParam(":price", $price);
        $stmt->bindParam(":size", $size);
        $stmt->bindParam(":image_path", $image_path);

        $stmt->execute();

        header("Location: ../menu.php");
        exit;

    } catch (PDOException $e) {
        die("Error inserting item: " . $e->getMessage());
    }

} else {
    header("Location: ../menu.php");
    exit;
}
?>