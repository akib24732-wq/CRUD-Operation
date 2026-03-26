<?php
// UPDATE.PHP - Update biodata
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

    // Build dynamic UPDATE query
    $updates = [];
    $allowed_fields = ['first_name', 'last_name', 'gender', 'date_of_birth', 'height', 'religion', 
                       'occupation', 'education', 'income', 'father_name', 'mother_name', 'address', 
                       'country', 'phone', 'email', 'about_self', 'hobbies', 'looking_for'];

    foreach ($allowed_fields as $field) {
        if (isset($data[$field]) && $data[$field] !== '') {
            $value = $conn->real_escape_string($data[$field]);
            $updates[] = "$field = '$value'";
        }
    }

    if (empty($updates)) {
        echo json_encode(['success' => false, 'message' => 'No fields to update']);
        exit;
    }

    $sql = "UPDATE biodata SET " . implode(', ', $updates) . " WHERE id = $id";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(['success' => true, 'message' => 'Biodata updated successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error: ' . $conn->error]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
$conn->close();
?>
