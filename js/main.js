import { fetchClientsFromAPI } from "./utils.js";

// Data
let clients = JSON.parse(localStorage.getItem("clients")) || [];
let invoices = JSON.parse(localStorage.getItem("invoices")) || [];

// ---------------- Stats ----------------
function loadStats() {

    document.getElementById("totalClients").innerText =
        `Total Clients: ${clients.length}`;

    document.getElementById("totalInvoices").innerText =
        `Total Invoices: ${invoices.length}`;

    const revenue = invoices.reduce((sum, inv) => sum + inv.amount, 0);

    document.getElementById("totalRevenue").innerText =
        `Total Revenue: $${revenue}`;

    const paid = invoices.filter(i => i.paid).length;
    const unpaid = invoices.length - paid;

    document.getElementById("paidStats").innerText =
        `Paid: ${paid} | Unpaid: ${unpaid}`;
}

// ---------------- Quote API ----------------
async function loadQuote() {
    try {
        const res = await fetch("https://zenquotes.io/api/quotes");
        const data = await res.json();

        const random = data[Math.floor(Math.random() * data.length)];

        document.getElementById("quoteText").innerText = random.q;
        document.getElementById("quoteAuthor").innerText = random.a || "Unknown";

    } catch (error) {
        document.getElementById("quoteText").innerText =
            "Stay consistent, keep building.";
        document.getElementById("quoteAuthor").innerText = "System";
    }
}

// ---------------- Init ----------------
function init() {
    loadStats();
    loadQuote();
}

init();