<?php
header('Content-Type: application/json');

// Path to the leads.json file
$jsonFilePath = 'leads.json';

// Get the raw input data from the request body (this assumes you're sending data via AJAX)
$inputData = file_get_contents('php://input');
$updatedLead = json_decode($inputData, true);

// Validate that the data is in the correct format
if ($updatedLead === null || !isset($updatedLead['index'], $updatedLead['name'], $updatedLead['email'])) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid JSON data!']);
    exit;
}

// Check if the file exists
if (file_exists($jsonFilePath)) {
    // Read the existing leads
    $leads = json_decode(file_get_contents($jsonFilePath), true);

    // Ensure leads is an array
    if (!is_array($leads)) {
        echo json_encode(['status' => 'error', 'message' => 'Data is corrupted!']);
        exit;
    }

    // Update the lead at the given index
    $leads[$updatedLead['index']] = $updatedLead;

    // Save the updated data
    if (file_put_contents($jsonFilePath, json_encode($leads, JSON_PRETTY_PRINT))) {
        echo json_encode(['status' => 'success', 'message' => 'Lead updated successfully!']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Failed to update lead!']);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'No leads to update!']);
}
?>
