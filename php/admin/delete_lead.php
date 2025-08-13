<?php
header('Content-Type: application/json');

// Path to the leads.json file
$jsonFilePath = 'leads.json';

// Get the incoming request data
$data = json_decode(file_get_contents('php://input'), true);

// Check if the index is set
if (isset($data['index'])) {
    $index = $data['index'];

    // Load the existing leads
    if (file_exists($jsonFilePath)) {
        $leads = json_decode(file_get_contents($jsonFilePath), true);

        if (isset($leads[$index])) {
            // Remove the lead from the array
            array_splice($leads, $index, 1);

            // Save the updated leads back to the JSON file
            if (file_put_contents($jsonFilePath, json_encode($leads, JSON_PRETTY_PRINT))) {
                echo json_encode(['status' => 'success', 'message' => 'Lead deleted successfully']);
            } else {
                echo json_encode(['status' => 'error', 'message' => 'Failed to save changes']);
            }
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Lead not found']);
        }
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Leads file not found']);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request']);
}
?>
