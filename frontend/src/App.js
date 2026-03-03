import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {

    const [text, setText] = useState("");
    const [notes, setNotes] = useState([]);

    const addNote = async() => {
        if (!text) return;

        await axios.post("http://localhost:5000/notes", { text });
        setText("");
        loadNotes();
    };

    const loadNotes = async() => {
        const res = await axios.get("http://localhost:5000/notes");
        setNotes(res.data);
    };

    useEffect(() => {
        loadNotes();
    }, []);

    return ( <
        div style = {
            { textAlign: "center", marginTop: "50px" } } >
        <
        h2 > Simple Notes App < /h2>

        <
        input value = { text }
        onChange = {
            (e) => setText(e.target.value) }
        placeholder = "Enter note" /
        >

        <
        button onClick = { addNote } > Add Note < /button>

        <
        ul > {
            notes.map((n) => ( <
                li key = { n._id } > { n.text } < /li>
            ))
        } <
        /ul> <
        /div>
    );
}

export default App;