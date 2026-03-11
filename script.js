// Get the button and result area
const button = document.getElementById('calculateBtn');
const resultsDiv = document.getElementById('results');

// When button is clicked, run this function
button.addEventListener('click', function() {
    // Get the bill amount from the input
    const billAmount = document.getElementById('billAmount').value;
    
    // Get the tip percentage from the dropdown
    const tipPercent = document.getElementById('tipPercent').value;
    
    // Calculate the tip (bill × percentage ÷ 100)
    const tipAmount = billAmount * tipPercent / 100 + 5;
    
    // Calculate the total (bill + tip)
    const total = parseFloat(billAmount) + parseFloat(tipAmount);
    
    // Show the results
    resultsDiv.innerHTML = `
        <p>Tip: $${tipAmount.toFixed(2)}</p>
        <p>Total: $${total.toFixed(2)}</p>
    `;
});