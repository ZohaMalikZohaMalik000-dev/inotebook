import React, { useContext, useEffect, useState, useRef } from "react";
import NoteContext from "../context/NoteContext";
import NoteItem from "./Noteitem";

import AddNote from "./AddNote";
import { useNavigate } from "react-router-dom";

const Notes = (props) => {
    const { notes, getNotes, editNotes } = useContext(NoteContext);
    // let navigate = useNavigate();---
    // const context = useContext(NoteContext);
    // const { notes, getNotes, editNotes } = context;// useEffect(() => {
    const navigate = useNavigate();
    useEffect(() => {
        if (localStorage.getItem("token")) {
        // redirect to login if no token
        getNotes();
        } else {
        // window.location.href = "/login";
        navigate("/login");
        }
        // eslint-disable-next-line
    }, []);

    const ref = useRef(null);
    const refClose = useRef(null);
    const [note, setNote] = useState({
        id: "",
        title: "",
        description: "",
        tag: "",
    });

    const updateNote = (currentNote) => {
        // open modal
        ref.current.click();
        // set state with correct keys
        setNote({
        id: currentNote._id,
        title: currentNote.title,
        description: currentNote.description,
        tag: currentNote.tag,
        });
    };

    const handleClick = async (e) => {
        e.preventDefault();
        // call edit API (context)
        await editNotes(note.id, note.title, note.description, note.tag);
        // close modal
        refClose.current.click();
        props.showAlert("updated successfully", "success");
    };

    const onChange = (e) => {
        setNote({ ...note, [e.target.name]: e.target.value });
    };

    return (
        <>
        <AddNote showAlert={props.showAlert} />

        {/* hidden button to trigger modal */}
        <button
            ref={ref}
            type="button"
            className="btn btn-primary d-none"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
        >
            Launch
        </button>

        {/* Modal (removed manual aria-hidden) */}
        <div
            className="modal fade"
            id="exampleModal"
            tabIndex="-1"
            aria-labelledby="exampleModalLabel"
        >
            <div className="modal-dialog">
            <div className="modal-content">
                <div className="modal-header">
                <h5 className="modal-title" id="exampleModalLabel">
                    Edit Note
                </h5>
                <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                ></button>
                </div>

                <div className="modal-body">
                <form className="my-3">
                    <div className="mb-3">
                    <label htmlFor="etitle" className="form-label">
                        Title
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="etitle"
                        name="title"
                        value={note.title}
                        onChange={onChange}
                        minLength={5}
                        required
                    />
                    </div>

                    <div className="mb-3">
                    <label htmlFor="edescription" className="form-label">
                        Description
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="edescription"
                        name="description"
                        value={note.description}
                        onChange={onChange}
                        minLength={5}
                        required
                    />
                    </div>

                    <div className="mb-3">
                    <label htmlFor="etag" className="form-label">
                        Tag
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="etag"
                        name="tag"
                        value={note.tag}
                        onChange={onChange}
                        minLength={5}
                        required
                    />
                    </div>
                </form>
                </div>
                <div className="modal-footer">
                <button
                    disabled={note.title.length < 5 || note.description.length < 5}
                    ref={refClose}
                    type="button"
                    className="btn btn-secondary"
                    data-bs-dismiss="modal"
                >
                    Close
                </button>
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleClick}
                >
                    Update Note
                </button>
                </div>
            </div>
            </div>
        </div>

        <div className="row my-3">
            <h2>Your Notes</h2>
            {notes.length === 0 && (
            <div className="container">No notes to display</div>
            )}
            {notes.map((note) => (
            <NoteItem
                key={note._id}
                updateNote={updateNote}
                showAlert={props.showAlert}
                note={note}
            />
            ))}
        </div>
        </>
    );
};

export default Notes;
