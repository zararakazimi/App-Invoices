export async function fetchClients() {

    const storedClients = JSON.parse(localStorage.getItem("clients"));

if (storedClients && storedClients.length > 0) {
    return storedClients;
}



    try {
        const response = await fetch("https://randomuser.me/api/?results=5&nat=us");
        const data = await response.json();

        const clients = data.results.map(user => ({
            id: Date.now() + Math.random(),
            name: `${user.name.first} ${user.name.last}`,
            email: user.email,
            company: "Freelance Inc.",
            notes: ""
        }));

        localStorage.setItem("clients", JSON.stringify(clients));

        return clients;

    } catch (error) {
        console.log("API Error:", error);
        return [];
    }
}

export async function fetchClientsFromAPI() {

    try {
        const response = await fetch("https://randomuser.me/api/?results=5&nat=us");
        const data = await response.json();

        return data.results.map(user => ({
            id: Date.now() + Math.random(),
            name: `${user.name.first} ${user.name.last}`,
            email: user.email,
            company: "Freelance Inc.",
            notes: ""
        }));

    } catch (error) {
        console.log("API Error:", error);
        return [];
    }
}