const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/notesdb")
    .then(() => console.log("MongoDB Connected"));

const Note = require("./models/Note");

// get all notes
app.get("/notes", async(req, res) => {
    const notes = await Note.find();
    res.json(notes);
});

// add note
app.post("/notes", async(req, res) => {
    const newNote = new Note({
        text: req.body.text
    });

    await newNote.save();
    res.json(newNote);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});