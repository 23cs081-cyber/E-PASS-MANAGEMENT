// ---------- SAMPLE DATA ----------
const adminData = {
    requests: [] // You can push as many requests as you like
};

// Example: dynamically add 100+ requests
for (let i = 1; i <= 100; i++) {
    const statusArr = ["Approved", "Pending", "Rejected"];
    const randomStatus = statusArr[Math.floor(Math.random() * statusArr.length)];

    adminData.requests.push({
        name: `User ${i}`,
        reason: `Reason ${i}`,
        status: randomStatus
    });
}

const userData = {
    requests: [
        { name: "Alice", reason: "Medical", status: "Approved" },
        { name: "Bob", reason: "Travel", status: "Pending" },
        { name: "Charlie", reason: "Emergency", status: "Rejected" }
    ]
};


function loadAdminDashboard() {
    const tableBody = document.getElementById("requestTable");
    tableBody.innerHTML = "";

    const total = adminData.requests.length;
    const approved = adminData.requests.filter(r => r.status === "Approved").length;
    const pending = adminData.requests.filter(r => r.status === "Pending").length;

    // Update cards
    document.getElementById("total").innerText = total;
    document.getElementById("approved").innerText = approved;
    document.getElementById("pending").innerText = pending;

    // Populate table
    adminData.requests.forEach(req => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${req.name}</td>
            <td>${req.reason}</td>
            <td>${req.status}</td>
        `;
        tableBody.appendChild(row);
    });
}


function loadUserDashboard() {
    const tableBody = document.getElementById("requestTable");
    tableBody.innerHTML = ""; 

    const total = userData.requests.length;
    const approved = userData.requests.filter(r => r.status === "Approved").length;
    const pending = userData.requests.filter(r => r.status === "Pending").length;

    document.getElementById("total").innerText = total;
    document.getElementById("approved").innerText = approved;
    document.getElementById("pending").innerText = pending;

    userData.requests.forEach(req => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${req.name}</td>
            <td>${req.reason}</td>
            <td>${req.status}</td>
        `;
        tableBody.appendChild(row);
    });
}


function goHome() {
    window.location.href = "index.html";
}

function openUserDashboard() {
    window.location.href = "dashboard-user.html";
}

function openAdminDashboard() {
    window.location.href = "dashboard-admin.html";
}

function logout() {
    alert("You have been logged out!");
    window.location.href = "login.html";
}

function uploadFile() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "*/*";
    input.onchange = e => {
        const file = e.target.files[0];
        if(file){
            alert(`File selected: ${file.name}`);
        }
    }
    input.click();
}

loadAdminDashboard(); 
