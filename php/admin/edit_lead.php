<?php
header('Content-Type: application/json');

// Path to the leads.json file
$jsonFilePath = 'leads.json';

// Get the incoming request data
$data = json_decode(file_get_contents('php://input'), true);

// Check if the index and updated registration data are provided
if (isset($data['index']) && isset($data['updatedRegistration'])) {
    $index = $data['index'];
    $updatedRegistration = $data['updatedRegistration'];

    // Load the existing leads
    if (file_exists($jsonFilePath)) {
        $leads = json_decode(file_get_contents($jsonFilePath), true);

        if (isset($leads[$index])) {
            // Update the lead at the specified index
            $leads[$index] = $updatedRegistration;

            // Save the updated leads back to the JSON file
            if (file_put_contents($jsonFilePath, json_encode($leads, JSON_PRETTY_PRINT))) {
                echo json_encode(['status' => 'success', 'message' => 'Lead updated successfully']);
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
