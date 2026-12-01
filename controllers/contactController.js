
const Contact = require("../models/ContactModel");

// Add Contact
const addContact = async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        if (!name || !phone) {
            return res.status(400).json({
                message: "Name and phone are required"
            });
        }

        const contact = await Contact.create({
            user: req.user.id,
            name,
            email,
            phone,
            address
        });

        res.status(201).json({
            message: "Contact added successfully",
            contact
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Contacts
const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find({ user: req.user.id });

        res.status(200).json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Contact
const updateContact = async (req, res) => {
    try {
        const contact = await Contact.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            { new: true, runValidators: true }
        );

        if (!contact) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.status(200).json({
            message: "Contact updated successfully",
            contact
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

 // Delete Contact
const deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!contact) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.status(200).json({
            message: "Contact deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addContact,
    getContacts,
    updateContact,
    deleteContact
};
