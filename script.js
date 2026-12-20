let plants = JSON.parse(localStorage.getItem("plants")) || [];

function addPlant() {
    const plantName = document.getElementById("plantName").value;
    const water = document.getElementById("water").value;
    const sunlight = document.getElementById("sunlight").value;
    const lastWatered = document.getElementById("lastWatered").value;
    const message = document.getElementById("message");

    if (plantName === "" || water === "" || sunlight === "" || lastWatered === "") {
        message.innerText = "⚠️ Please fill all plant details.";
        return;
    }

    const plant = {
        name: plantName,
        water: water,
        sunlight: sunlight,
        lastWatered: lastWatered
    };

    plants.push(plant);

    localStorage.setItem("plants", JSON.stringify(plants));

    displayPlants();

    message.innerText = "✅ Plant added successfully!";

    document.getElementById("plantName").value = "";
    document.getElementById("water").value = "";
    document.getElementById("sunlight").value = "";
    document.getElementById("lastWatered").value = "";
}

function getPlantStatus(water, lastWatered) {
    let days;

    if (water === "Daily") {
        days = 1;
    } else if (water === "Every 2 Days") {
        days = 2;
    } else {
        days = 7;
    }

    const nextDate = new Date(lastWatered);
    nextDate.setDate(nextDate.getDate() + days);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    nextDate.setHours(0, 0, 0, 0);

    if (nextDate > today) {
        return "🟢 Healthy";
    } else if (nextDate.getTime() === today.getTime()) {
        return "🟠 Water Soon";
    } else {
        return "🔴 Water Needed";
    }
}

function getNextWateringDate(water, lastWatered) {
    let days;

    if (water === "Daily") {
        days = 1;
    } else if (water === "Every 2 Days") {
        days = 2;
    } else {
        days = 7;
    }

    const nextDate = new Date(lastWatered);
    nextDate.setDate(nextDate.getDate() + days);

    return nextDate.toLocaleDateString("en-IN");
}

function displayPlants() {
    const plantList = document.getElementById("plantList");

    plantList.innerHTML = "";

    plants.forEach(function (plant, index) {

        const status = getPlantStatus(plant.water, plant.lastWatered);
        const nextDate = getNextWateringDate(plant.water, plant.lastWatered);

        const plantCard = document.createElement("div");
        plantCard.className = "plant-card";

        plantCard.innerHTML = `
            <h3>🌿 ${plant.name}</h3>
            <p>💧 Watering: ${plant.water}</p>
            <p>☀️ Sunlight: ${plant.sunlight}</p>
            <p>📅 Next Watering: ${nextDate}</p>
            <p class="plant-status">🌱 Status: ${status}</p>
            <button onclick="removePlant(${index})">🗑️ Remove Plant</button>
        `;

        plantList.appendChild(plantCard);
    });

    updateDashboard();
}

function updateDashboard() {
    const cards = document.querySelectorAll(".plant-card");

    let healthy = 0;
    let waterSoon = 0;
    let waterNeeded = 0;

    cards.forEach(function (card) {
        const status = card.querySelector(".plant-status").innerText;

        if (status.includes("Healthy")) {
            healthy++;
        } else if (status.includes("Water Soon")) {
            waterSoon++;
        } else if (status.includes("Water Needed")) {
            waterNeeded++;
        }
    });

    document.getElementById("plantCount").innerText = cards.length;
    document.getElementById("healthyCount").innerText = healthy;
    document.getElementById("waterSoonCount").innerText = waterSoon;
    document.getElementById("waterNeededCount").innerText = waterNeeded;
}

function removePlant(index) {
    plants.splice(index, 1);

    localStorage.setItem("plants", JSON.stringify(plants));

    displayPlants();
}

document.getElementById("searchPlant").addEventListener("input", function () {
    const searchText = this.value.toLowerCase();
    const plantCards = document.querySelectorAll(".plant-card");

    plantCards.forEach(function (card) {
        const plantName = card.querySelector("h3").innerText.toLowerCase();

        if (plantName.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

displayPlants();
async function signup() {
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    const message = document.getElementById("signupMessage");

    if (!name || !email || !password) {
        message.textContent = "Please fill all fields.";
        return;
    }

    try {
        const response = await fetch("http://localhost:3000/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (data.success) {
            message.textContent = "Account created successfully!";
            
            document.getElementById("signupName").value = "";
            document.getElementById("signupEmail").value = "";
            document.getElementById("signupPassword").value = "";
        } else {
            message.textContent = data.message;
        }

    } catch (error) {
        message.textContent = "Unable to connect to server.";
        console.error(error);
    }
}
async function login(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    try {
        const response = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (data.success) {
            localStorage.setItem("plantCareUser", JSON.stringify(data.user));

            alert("Login successful!");

            window.location.href = "plantcare.html";
        } else {
            alert(data.message);
        }

    } catch (error) {
        alert("Unable to connect to server.");
        console.error(error);
    }
}