const tbody = document.getElementById("tbody");
let auditoriums = [];
let chart = null;

fillAuditoriumsFromStorage();
fillTable();
updateChart();

function fillTable() {
    tbody.innerHTML = "";
    auditoriums.forEach(auditorium => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${auditorium.number}</td>
            <td>${auditorium.faculty}</td>
            <td>${auditorium.name}</td>
            <td>${auditorium.places}</td>
        `;
        tbody.appendChild(tr);
    });
}

function fillAuditoriumsFromStorage() {
    auditoriums = JSON.parse(localStorage.getItem("auditoriums")) || [];
}

function saveAuditoriumsToStorage() {
    auditoriums.sort((a, b) => a.number - b.number);
    localStorage.setItem("auditoriums", JSON.stringify(auditoriums));
}

function add() {
    fillAuditoriumsFromStorage();
    const number = prompt("Enter auditorium number");
    if (number === null) {
        return;
    }
    const auditoriumNumbers = auditoriums.map(auditorium => auditorium.number);
    if (auditoriumNumbers.includes(number)) {
        alert("Auditorium with this number already exists");
        return;
    }
    const faculty = prompt("Enter auditorium faculty");
    const name = prompt("Enter auditorium name");
    const places = prompt("Enter auditorium places");
    if (faculty === null || name === null || places === null) {
        return;
    }
    auditoriums.push({ number, faculty, name, places });
    saveAuditoriumsToStorage();
    fillTable();
    updateChart();
}

function remove() {
    fillAuditoriumsFromStorage();
    const number = prompt("Enter auditorium number");
    if (number === null) {
        return;
    }
    const auditoriumNumbers = auditoriums.map(auditorium => auditorium.number);
    if (!auditoriumNumbers.includes(number)) {
        alert("Auditorium with this number doesn't exist");
        return;
    }
    auditoriums = auditoriums.filter(auditorium => auditorium.number !== number);
    saveAuditoriumsToStorage();
    fillTable();
    updateChart();
}

function edit() {
    fillAuditoriumsFromStorage();
    const number = prompt("Enter auditorium number");
    if (number === null) {
        return;
    }
    const auditoriumNumbers = auditoriums.map(auditorium => auditorium.number);
    if (!auditoriumNumbers.includes(number)) {
        alert("Auditorium with this number doesn't exist");
        return;
    }
    const faculty = prompt("Enter auditorium faculty");
    const name = prompt("Enter auditorium name");
    const places = prompt("Enter auditorium places");
    auditoriums = auditoriums.map(auditorium => auditorium.number === number ? { number, faculty, name, places } : auditorium);
    saveAuditoriumsToStorage();
    fillTable();
    updateChart();
}

function sort() {
    const sort = document.getElementById("sort").value;
    if (sort === "places") {
        auditoriums.sort((a, b) => a.places - b.places);
    }
    else if (sort === "name") {
        auditoriums.sort((a, b) => a.name.localeCompare(b.name));
    }
    else if (sort === "number") {
        auditoriums.sort((a, b) => a.number - b.number);
    }
    fillTable();
}

function filter() {
    fillAuditoriumsFromStorage();
    const filter = document.getElementById("filter").value;
    if (filter === "faculty") {
        const faculty = prompt("Enter auditorium faculty");
        auditoriums = auditoriums.filter(auditorium => auditorium.faculty === faculty);
    }
    else if (filter === "group") {
        const faculty = prompt("Enter group faculty");
        const studentNumber = prompt("Enter student number");
        auditoriums = auditoriums.filter(auditorium => auditorium.faculty === faculty && auditorium.places >= studentNumber);
    }
    fillTable();
}

function updateChart() {
    const facultyCounts = {};
    auditoriums.forEach(auditorium => {
        facultyCounts[auditorium.faculty] = (facultyCounts[auditorium.faculty] || 0) + 1;
    });

    const labels = Object.keys(facultyCounts);
    const data = Object.values(facultyCounts);

    const ctx = document.getElementById("chart").getContext("2d");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Number of Auditoriums per Faculty",
                data: data,
                backgroundColor: "#b91c1c",
                borderColor: "#e5e5e5",
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#e5e5e5",
                        font: {
                            family: "Kurale",
                            size: 14
                        }
                    },
                    grid: {
                        color: "#363636"
                    }
                },
                x: {
                    ticks: {
                        color: "#e5e5e5",
                        font: {
                            family: "Kurale",
                            size: 14
                        }
                    },
                    grid: {
                        color: "#363636"
                    }
                }
            },
            plugins: {
                legend: {
                    labels: {
                        color: "#e5e5e5",
                        font: {
                            family: "Kurale",
                            size: 25
                        }
                    }
                }
            }
        }
    });
}