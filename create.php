<?php
// CREATE.PHP - Handle biodata creation
header('Content-Type: application/json');
require_once 'db_config.php';

// Get POST data
$data = json_decode(file_get_contents("php://input"), true);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $first_name = $conn->real_escape_string($data['first_name'] ?? '');
    $last_name = $conn->real_escape_string($data['last_name'] ?? '');
    $gender = $conn->real_escape_string($data['gender'] ?? '');
    $date_of_birth = $conn->real_escape_string($data['date_of_birth'] ?? '');
    $height = $conn->real_escape_string($data['height'] ?? '');
    $religion = $conn->real_escape_string($data['religion'] ?? '');
    $occupation = $conn->real_escape_string($data['occupation'] ?? '');
    $education = $conn->real_escape_string($data['education'] ?? '');
    $income = $conn->real_escape_string($data['income'] ?? '');
    $father_name = $conn->real_escape_string($data['father_name'] ?? '');
    $mother_name = $conn->real_escape_string($data['mother_name'] ?? '');
    $address = $conn->real_escape_string($data['address'] ?? '');
    $country = $conn->real_escape_string($data['country'] ?? '');
    $phone = $conn->real_escape_string($data['phone'] ?? '');
    $email = $conn->real_escape_string($data['email'] ?? '');
    $about_self = $conn->real_escape_string($data['about_self'] ?? '');
    $hobbies = $conn->real_escape_string($data['hobbies'] ?? '');
    $looking_for = $conn->real_escape_string($data['looking_for'] ?? '');

    // Validate required fields
    if (empty($first_name) || empty($last_name) || empty($gender) || empty($date_of_birth) || empty($email)) {
        echo json_encode(['success' => false, 'message' => 'Please fill all required fields']);
        exit;
    }

    $sql = "INSERT INTO biodata (first_name, last_name, gender, date_of_birth, height, religion, 
            occupation, education, income, father_name, mother_name, address, country, 
            phone, email, about_self, hobbies, looking_for) 
            VALUES ('$first_name', '$last_name', '$gender', '$date_of_birth', '$height', '$religion', 
            '$occupation', '$education', '$income', '$father_name', '$mother_name', '$address', 
            '$country', '$phone', '$email', '$about_self', '$hobbies', '$looking_for')";

    if ($conn->query($sql) === TRUE) {
        $last_id = $conn->insert_id;
        echo json_encode(['success' => true, 'message' => 'Biodata created successfully', 'id' => $last_id]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Error: ' . $conn->error]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
$conn->close();
?>
