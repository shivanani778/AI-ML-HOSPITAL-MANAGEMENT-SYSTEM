// CODE RUNS IN THE WEB BROWSER
document.getElementById('prediction-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Stop the form from submitting normally

    // 1. Collect user input data
    const usageHours = document.getElementById('hours').value;
    const powerUsage = document.getElementById('power').value;
    const tempVariance = document.getElementById('temp_var').value;

    const inputData = {
        hours: parseFloat(usageHours),
        power: parseFloat(powerUsage),
        temp_var: parseFloat(tempVariance)
    };

    // 2. Send the data to the ML Server API
    // In a real application, '/predict_risk' is the endpoint URL 
    // where the Python code (Section 1) is listening.
    fetch('/predict_risk', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(inputData)
    })
    .then(response => response.json()) // Get the JSON response from the server
    .then(data => {
        // 3. Display the result in the HTML
        const riskScore = (data.risk * 100).toFixed(1); // Convert to percentage
        let resultMessage = `<p>Predicted failure risk in the next 30 days: <strong>${riskScore}%</strong></p>`;

        if (riskScore > 75) {
            resultMessage += '<p style="color: red;">⚠️ **HIGH RISK:** Schedule maintenance immediately.</p>';
        } else if (riskScore > 40) {
            resultMessage += '<p style="color: orange;">🔔 **MODERATE RISK:** Monitor closely and plan for service.</p>';
        } else {
            resultMessage += '<p style="color: green;">✅ **LOW RISK:** Routine maintenance advised.</p>';
        }

        document.getElementById('result').innerHTML = resultMessage;
    })
    .catch(error => {
        console.error('Error fetching prediction:', error);
        document.getElementById('result').innerHTML = '<p style="color: red;">Error processing prediction. Check server status.</p>';
    });
});