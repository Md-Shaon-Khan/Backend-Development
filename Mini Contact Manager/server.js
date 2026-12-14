
const express = require("express");
const { randomUUID } = require("crypto");

const app = express();
const PORT = 3000;

// Temporary storage
let contacts = [];

// Middleware
app.use(express.json());
app.use(express.static("public"));

// GET: Retrieve all contacts
app.get("/api/contacts", (req, res) => {
    res.json(contacts);
});

// POST: Add a new contact
app.post("/api/contacts", (req, res) => {
    const { name, email, phone } = req.body;

    // Validation
    if (!name || !email || !phone) {
        return res.status(400).json({
            message: "All fields are required!"
        });
    }

    // Check duplicate email
    const duplicate = contacts.find(
        contact => contact.email.toLowerCase() === email.toLowerCase()
    );

    if (duplicate) {
        return res.status(409).json({
            message: "Email already exists!"
        });
    }

    // Create contact
    const newContact = {
        id: randomUUID(),
        name,
        email,
        phone
    };

    contacts.push(newContact);

    res.status(201).json({
        message: "Contact added successfully!",
        contact: newContact
    });
});

// DELETE: Delete contact
app.delete("/api/contacts/:id", (req, res) => {
    const { id } = req.params;

    const existingContact = contacts.find(
        contact => contact.id === id
    );

    if (!existingContact) {
        return res.status(404).json({
            message: "Contact not found!"
        });
    }

    contacts = contacts.filter(
        contact => contact.id !== id
    );

    res.json({
        message: "Contact deleted successfully!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});