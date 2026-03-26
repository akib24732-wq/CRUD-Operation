<?php
// READ.PHP - Retrieve biodata
header('Content-Type: application/json');
require_once 'db_config.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Get single record or all records
    $id = isset($_GET['id']) ? intval($_GET['id']) : 0;
    
    if ($id > 0) {
        // Fetch specific biodata
        $sql = "SELECT * FROM biodata WHERE id = $id";
        $result = $conn->query($sql);
        
        if ($result->num_rows > 0) {
            $biodata = $result->fetch_assoc();
            echo json_encode(['success' => true, 'data' => $biodata]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Biodata not found']);
        }
    } else {
        // Fetch all biodata records
        $sql = "SELECT id, first_name, last_name, gender, occupation, email FROM biodata ORDER BY created_at DESC";
        $result = $conn->query($sql);
        
        if ($result->num_rows > 0) {
            $biodatas = [];
            while ($row = $result->fetch_assoc()) {
                $biodatas[] = $row;
            }
            echo json_encode(['success' => true, 'data' => $biodatas, 'count' => count($biodatas)]);
        } else {
            echo json_encode(['success' => true, 'data' => [], 'count' => 0]);
        }
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
$conn->close();
?>
