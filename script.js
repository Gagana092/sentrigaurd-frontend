async function analyzeText() {
    const text = document.getElementById("jobText").value;

    if (!text) {
        alert("Please enter a job message!");
        return;
    }

    try {
        const response = await fetch("http://127.0.0.1:5000/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: text })
        });

        const data = await response.json();

        // Store result in local storage
        localStorage.setItem("prediction", JSON.stringify(data));

        // Redirect to result page
        window.location.href = "result.html";

    } catch (error) {
        alert("Error connecting to backend!");
        console.error(error);
    }
}