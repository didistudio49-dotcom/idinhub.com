// JavaScript functionality for the game portfolio website

// Function to display current date and time
function displayCurrentDateTime() {
    const currentDateTime = new Date();
    const formattedDateTime = currentDateTime.toISOString().replace('T', ' ').substring(0, 19);
    console.log('Current Date and Time (UTC):', formattedDateTime);
}

displayCurrentDateTime();

// Additional Game Portfolio functions can be added here.