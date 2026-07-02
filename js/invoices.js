import { fetchClientsFromAPI } from "./utils.js";

// DOM
const form = document.getElementById("invoiceForm");
const clientSelect = document.getElementById("clientSelect");
const invoiceTable = document.getElementById("invoiceTable");

// Data
let clients = [];
let invoices = [];

// ---------------- Load Clients into Dropdown ----------------
function loadClientsDropdown() {
    clientSelect.innerHTML = "";

    clients.forEach(client => {
        clientSelect.innerHTML += `
            <option value="${client.id}">
                ${client.name}
            </option>
        `;
    });
}

// ---------------- Render Invoices ----------------
function renderInvoices() {
    invoiceTable.innerHTML = "";

    invoices.forEach((inv, index) => {

        const client = clients.find(c => c.id == inv.clientId);

        invoiceTable.innerHTML += `
            <tr>
                <td>${client ? client.name : "Unknown"}</td>
                <td>${inv.service}</td>
                <td>${inv.amount}</td>
                <td>${inv.date}</td>
                <td>${inv.paid ? "Paid" : "Unpaid"}</td>
                <td>
                    <button onclick="togglePaid(${index})">Toggle</button>
                    <button onclick="deleteInvoice(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// ---------------- Init ----------------
async function init() {

    const storedClients = localStorage.getItem("clients");
    clients = storedClients ? JSON.parse(storedClients) : await fetchClientsFromAPI();

    loadClientsDropdown();

    const storedInvoices = localStorage.getItem("invoices");
    invoices = storedInvoices ? JSON.parse(storedInvoices) : [];

    renderInvoices();
}

init();

// ---------------- Add Invoice ----------------
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const newInvoice = {
        id: Date.now(),
        clientId: clientSelect.value,
        service: document.getElementById("service").value,
        amount: Number(document.getElementById("amount").value),
        date: document.getElementById("date").value,
        paid: false
    };

    invoices.push(newInvoice);

    localStorage.setItem("invoices", JSON.stringify(invoices));

    renderInvoices();

    form.reset();
});

// ---------------- Toggle Paid ----------------
window.togglePaid = function(index) {
    invoices[index].paid = !invoices[index].paid;

    localStorage.setItem("invoices", JSON.stringify(invoices));

    renderInvoices();
};

// ---------------- Delete Invoice ----------------
window.deleteInvoice = function(index) {
    invoices.splice(index, 1);

    localStorage.setItem("invoices", JSON.stringify(invoices));

    renderInvoices();
};