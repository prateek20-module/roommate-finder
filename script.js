let users = [];

function addUser() {
    let name = document.getElementById("name").value;
    let location = document.getElementById("location").value;
    let budget = parseInt(document.getElementById("budget").value);
    let sharing = document.getElementById("sharing").value;
    let food = document.getElementById("food").value;

    if (!name || !location || !budget || !sharing || !food) {
        alert("Fill all fields");
        return;
    }

    let user = { name, location, budget, sharing, food };
    users.push(user);

    displayUsers();

    // 🔥 CLEAR FORM (like Google form)
    document.getElementById("name").value = "";
    document.getElementById("location").value = "";
    document.getElementById("budget").value = "";
    document.getElementById("sharing").value = "";
    document.getElementById("food").value = "";
}

function displayUsers() {
    let container = document.getElementById("users");
    container.innerHTML = "";

    users.forEach(u => {
        let div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
      <h3>${u.name}</h3>
      <p>${u.location}</p>
      <p>₹${u.budget}</p>
      <p>${u.sharing} Sharing</p>
    `;

        container.appendChild(div);
    });
}

function findMatch() {
    if (users.length < 2) {
        alert("Add at least 2 users");
        return;
    }

    let bestScore = -1;
    let bestPair = "";

    for (let i = 0; i < users.length; i++) {
        for (let j = i + 1; j < users.length; j++) {

            let score = 0;

            if (users[i].location === users[j].location) score += 3;
            if (Math.abs(users[i].budget - users[j].budget) <= 2000) score += 2;
            if (users[i].sharing === users[j].sharing) score += 2;
            if (users[i].food === users[j].food) score += 1;

            if (score > bestScore) {
                bestScore = score;
                bestPair = users[i].name + " 🏠 " + users[j].name;
            }
        }
    }

    // 🔥 CONDITION ADDED HERE
    if (bestScore > 1) {
        document.getElementById("result").innerText =
            "Best Match: " + bestPair + " (Score: " + bestScore + ")";
    } else {
        document.getElementById("result").innerText =
            "No suitable match found ❌";
    }
}