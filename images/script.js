function loginUser() {
    window.location.href = "dashboard.html";
}
function saveData() {
    javascript
// Save data button function
async function saveData() {
    // Ye example me dummy data save kar rahi hai
    const dataToSave = {
        date: new Date(),
        message: 'User manually saved data'
    };

    // Backend me save karne ke liye
    const res = await fetch('/api/reminder', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSave)
    });

    const result = await res.json();

    if (result.success) {
        // Message show karo
        function saveData() {
            // Backend save code already ho sakta hai 
            // Sirf alert add kar do
        alert('Your data is permanently saved');
        }
        loadChart(); // Chart refresh
    }
}
    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value
    };

    fetch("http://localhost:5000/save", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        alert(result.message);
        console.log(result);
    })
    .catch(error => {
        console.error("Error:", error);
    });
}
