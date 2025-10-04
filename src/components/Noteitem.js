import React, { useContext } from "react";
import NoteContext from "../context/NoteContext";

const NoteItem = (props) => {
        const context = useContext(NoteContext);
        const { deleteNote} = context;
        // const { notes, deleteNote } = useContext(NoteContext);
    const { note, updateNote  } = props;
    
    return (
        <div className="col-md-3">
        <div>
            <div className="card my-3">
            <div className="card-body">
                {/* <div classNameName="d-flex align-items-center"> */}
                <h5 className="card-title">{note.title}</h5>
                <p className="card-text">{note.description}</p>
                <i className="fa-solid fa-trash mx-2 "onClick={()=>{deleteNote(note._id); 
                    props.showAlert("Deleted successfully", "success");
                    }}>
                </i>
                <i className="fa-solid fa-pen-to-square mx-2" onClick={()=>{updateNote(note);
                        props.showAlert("updated successfully", "success");
                    }}>
                </i>
                
            </div>    
            </div>
        </div>
        </div>
        // </div>
    );
};

export default NoteItem;
