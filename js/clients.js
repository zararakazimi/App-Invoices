import { fetchClientsFromAPI } from "./utils.js";

// عناصر DOM
const clientTable = document.getElementById("clientTable");
const form = document.getElementById("clientForm");
const loadBtn = document.getElementById("loadClientsBtn");
const saveBtn = document.getElementById("saveBtn");

// حالت برنامه
let clients = [];
let editIndex = -1;

// -------------------- Render Clients --------------------
function renderClients() {
    clientTable.innerHTML = "";

    clients.forEach((client, index) => {
        clientTable.innerHTML += `
            <tr>
                <td>${client.name}</td>
                <td>${client.email}</td>
                <td>${client.company}</td>
                <td>${client.notes}</td>
                <td>
                    <button class="edit-btn" onclick="editClient(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteClient(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// -------------------- Load From LocalStorage --------------------
function loadFromStorage() {
    const stored = localStorage.getItem("clients");

    if (stored) {
        clients = JSON.parse(stored);
        renderClients();
        return true;
    }
    return false;
}

// -------------------- Init App --------------------
async function init() {
    const hasLocalData = loadFromStorage();

    if (!hasLocalData || clients.length === 0) {
        clients = await fetchClientsFromAPI();
        localStorage.setItem("clients", JSON.stringify(clients));
        renderClients();
    }
}

init();

// -------------------- Add / Update Client --------------------
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const company = document.getElementById("company").value;
    const notes = document.getElementById("notes").value;

    // اگر در حالت EDIT هستیم
    if (editIndex !== -1) {

        clients[editIndex] = {
            ...clients[editIndex],
            name,
            email,
            company: company || "Freelance Inc.",
            notes
        };

        editIndex = -1;
        saveBtn.textContent = "Save Client";

    } else {
        // حالت ADD
        const newClient = {
            id: Date.now(),
            name,
            email,
            company: company || "Freelance Inc.",
            notes
        };

        clients.push(newClient);
    }

    localStorage.setItem("clients", JSON.stringify(clients));
    renderClients();
    form.reset();
});

// -------------------- Load Sample Clients --------------------
loadBtn.addEventListener("click", async () => {
    clients = await fetchClientsFromAPI();

    localStorage.setItem("clients", JSON.stringify(clients));
    renderClients();
});

// -------------------- Delete Client --------------------
window.deleteClient = function (index) {
    clients.splice(index, 1);

    localStorage.setItem("clients", JSON.stringify(clients));
    renderClients();
};

// -------------------- Edit Client --------------------
window.editClient = function (index) {
    const client = clients[index];

    document.getElementById("name").value = client.name;
    document.getElementById("email").value = client.email;
    document.getElementById("company").value = client.company;
    document.getElementById("notes").value = client.notes;

    editIndex = index;

    saveBtn.textContent = "Update Client";
};