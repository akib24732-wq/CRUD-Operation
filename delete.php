<?php
// DELETE.PHP - Delete biodata
header('Content-Type: application/json');
require_once 'db_config.php';

// Get JSON data
$data = json_decode(file_get_contents("php://input"), true);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = intval($data['id'] ?? 0);
    
    if ($id <= 0) {
        echo json_encode(['success' => false, 'message' => 'Invalid ID']);
        exit;
    }

    // Check if record exists
    $check_sql = "SELECT id FROM biodata WHERE id = $id";
    $result = $conn->query($check_sql);
    
    if ($result->num_rows == 0) {
        echo json_encode(['success' => false, 'message' => 'Biodata not found']);
        exit;
    }

    // Delete the record
    $sql = "DELETE FROM biodata WHERE id = $id";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(['success' => true, 'message' => 'Biodata deleted successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error: ' . $conn->error]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
$conn->close();
?>
