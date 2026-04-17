// Wait for the DOM to fully load before running scripts
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('feedbackForm');
    const feedbackList = document.getElementById('feedbackList');
    const successMsg = document.getElementById('successMsg');

    // Function to fetch and display feedback from LocalStorage
    const renderFeedback = () => {
        // Retrieve data from local storage or set empty array if null
        const storedData = JSON.parse(localStorage.getItem('userFeedback')) || [];
        
        // Clear current list to avoid duplicates
        feedbackList.innerHTML = '';

        // Loop through stored data and create list items
        storedData.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${item.name}:</strong> ${item.comment}`;
            feedbackList.appendChild(li);
        });
    };

    // Initial call to display existing feedback on page load
    renderFeedback();

    // Event listener for form submission
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent page refresh

        // Getting input values
        const name = document.getElementById('userName').value.trim();
        const email = document.getElementById('userEmail').value.trim();
        const comment = document.getElementById('userMessage').value.trim();

        // Basic Validation Logic
        if (name === "" || email === "" || !email.includes('@')) {
            alert("Please provide a valid name and email.");
            return;
        }

        // Create feedback object
        const feedbackObj = { name, email, comment };

        // Save to LocalStorage
        const existingData = JSON.parse(localStorage.getItem('userFeedback')) || [];
        existingData.push(feedbackObj);
        localStorage.setItem('userFeedback', JSON.stringify(existingData));

        // DOM Manipulation: Show success message
        successMsg.classList.remove('hidden');
        
        // Reset form fields
        form.reset();

        // Refresh the feedback list on UI
        renderFeedback();

        // Hide success message after 4 seconds
        setTimeout(() => successMsg.classList.add('hidden'), 4000);
    });
});