
const contactForm = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");
const message = document.getElementById("message");
const submitButton = document.getElementById("submitButton");

// Display message
function showMessage(text, success = true) {
    message.textContent = text;
    message.style.color = success ? "green" : "red";
}

// GET: Load all contacts
async function loadContacts() {

    try {
        const response = await fetch("/api/contacts");

        if (!response.ok) {
            throw new Error("Failed to load contacts");
        }

        const contacts = await response.json();

        contactList.innerHTML = "";

        if (contacts.length === 0) {
            contactList.textContent = "No contacts available.";
            contactList.className = "empty-message";
            return;
        }

        contactList.className = "";

        contacts.forEach(contact => {

            const div = document.createElement("div");
            div.className = "contact";

            const info = document.createElement("div");

            const name = document.createElement("strong");
            name.textContent = contact.name;

            const details = document.createElement("p");
            details.textContent =
                `${contact.email} | ${contact.phone}`;

            info.append(name, details);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";

            deleteButton.addEventListener("click", () => {
                deleteContact(contact.id);
            });

            div.append(info, deleteButton);

            contactList.appendChild(div);
        });

    } catch (error) {
        console.error(error);
        showMessage("Unable to load contacts!", false);
    }
}

// POST: Add contact
contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    submitButton.disabled = true;
    submitButton.textContent = "Adding...";

    const contact = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim()
    };

    try {

        const response = await fetch("/api/contacts", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(contact)

        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.message, false);
            return;
        }

        // Clear form after successful submission
        contactForm.reset();

        showMessage(result.message, true);

        // Refresh contact list
        await loadContacts();

    } catch (error) {

        console.error("Error:", error);

        showMessage("Server connection failed!", false);

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Add Contact";

    }

});

// DELETE: Remove contact
async function deleteContact(id) {

    try {

        const response = await fetch(`/api/contacts/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.message, false);
            return;
        }

        showMessage(result.message, true);

        await loadContacts();

    } catch (error) {

        console.error(error);

        showMessage("Unable to delete contact!", false);

    }

}

// Initial loading
loadContacts();
