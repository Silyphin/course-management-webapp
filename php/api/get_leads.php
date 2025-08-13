<?php
header('Content-Type: application/json');

// Path to the leads.json file
$jsonFilePath = 'leads.json';

// Check if the JSON file exists and read its content
if (file_exists($jsonFilePath)) {
    $data = file_get_contents($jsonFilePath);
    $leads = json_decode($data, true);

    // Ensure the response is an array, even if the file is empty or corrupted
    if (!is_array($leads)) {
        $leads = [];
    }

    echo json_encode($leads);
} else {
    // Return an empty array if the file does not exist
    echo json_encode([]);
}
?>