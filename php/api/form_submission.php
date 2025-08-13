<?php
header('Content-Type: application/json');

// Path to the leads.json file - Update this path if `leads.json` is not in the same folder as form_submission.php
$jsonFilePath = 'C:/xampp/htdocs/DSC102 Project/leads.json';

// Check if the request method is POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the raw POST data
    $inputData = file_get_contents('php://input');
    error_log("Received Data: " . $inputData);  // Log received data for debugging

    // Decode the incoming JSON data
    $lead = json_decode($inputData, true);

    // Check if required fields are available
    if (isset($lead['name'], $lead['email'], $lead['course'], $lead['duration'])) {
        
        // Read existing data from the JSON file, if it exists
        $leads = [];
        if (file_exists($jsonFilePath)) {
            $jsonData = file_get_contents($jsonFilePath);
            $leads = json_decode($jsonData, true) ?? [];
        }

        // Add the new lead to the array
        $leads[] = $lead;

        // Write the updated data back to the JSON file
        if (file_put_contents($jsonFilePath, json_encode($leads, JSON_PRETTY_PRINT))) {
            echo json_encode(['status' => 'success', 'message' => 'Registration successful!']);
            error_log("Data saved successfully."); 
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Failed to save data!']);
            error_log("Failed to save data to leads.json."); 
        }
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Missing required fields!']);
        error_log("Missing required fields in submitted data."); 
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method!']);
    error_log("Invalid request method. Only POST is allowed."); 
}
?>
