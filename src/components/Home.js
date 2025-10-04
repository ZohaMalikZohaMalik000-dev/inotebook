import React from 'react';
    // import AddNote from './AddNote';
    import Notes from './Notes';
    
    
    const Home = (props) => {
    const { showAlert } = props;
    
    return (
        <div>
            {/* --(localStorage.getItem('token')) ? */}
            
            <>
            {/* <AddNote showAlert={showAlert}--- /> */}
            <Notes showAlert={showAlert} />
            </>
        
        </div>
    );
    };
    
    export default Home;
