import { useState } from "react";
import NoteContext from "./NoteContext";

const NoteState = (props) => {
    const host = "http://localhost:5000"; // ✅ fixed space issue
    // const notesInitial = [];---
    // const [notes, setNotes] = useState(notesInitial);---
    const [notes, setNotes] = useState([]);
    
    // Get All Notes
    const getNotes = async () => {
        const response = await fetch(`${host}/api/notes/fetchallnotes`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "auth-token":
                    localStorage.getItem('token'),
            },
        });
        
        const json = await response.json(); // ✅ added await
        console.log(json);
        setNotes(json);
    };
    
    // Add a Note
    const addNote = async (title, description, tag) => {
        const response = await fetch(`${host}/api/notes/addnote`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "auth-token":
                    localStorage.getItem('token'),
            },
            body: JSON.stringify({ title, description, tag }),
        });
        
        // const json = await response.json(); ---// ✅ added await
        // setNotes(notes.concat(json)); //--- ✅ use actual response note
        const note = await response.json(); // ✅ added await
        setNotes(notes.concat(note));
    };
    
    // Delete a Note
    const deleteNote = async (id) => {
        await fetch(`${host}/api/notes/deletenote/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "auth-token":
                    localStorage.getItem('token'),
            },
        });
        
        const newNotes = notes.filter((note) => note._id !== id);
        setNotes(newNotes);
    };
    
    // Edit a Note
    const editNotes = async (id, title, description, tag) => {
        const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "auth-token":
                    localStorage.getItem('token'),
            },
            body: JSON.stringify({ title, description, tag }), // ✅ fixed stringify
        });
        
        await response.json(); //--- ✅ added await
        
        // Update state manually
        let newNotes = JSON.parse(JSON.stringify(notes)); // deep copy
        for (let index = 0; index < newNotes.length; index++) {
            if (newNotes[index]._id === id) {
                newNotes[index].title = title;
                newNotes[index].description = description;
                newNotes[index].tag = tag;
                break;
            }
        }
        setNotes(newNotes);
    };
    
    return (
        <NoteContext.Provider
            value={{ notes, getNotes, addNote, deleteNote, editNotes }}>
            {props.children}
        </NoteContext.Provider>
    );
};

export default NoteState;
