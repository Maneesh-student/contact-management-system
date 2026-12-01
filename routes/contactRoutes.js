
const express = require("express");
const router = express.Router();

const {
    addContact,
    getContacts,
    updateContact,
    deleteContact
} = require("../controllers/contactController");

const protect = require("../middleware/authMiddleware");

router.post("/add", protect, addContact);
router.get("/", protect, getContacts);
router.put("/update/:id", protect, updateContact);
router.delete("/delete/:id", protect, deleteContact);

module.exports = router;
