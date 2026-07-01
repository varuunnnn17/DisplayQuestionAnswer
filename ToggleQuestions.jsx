import React, { useState } from 'react'
// import AddIcon from '@mui/icons-material/Add';
// import CloseIcon from '@mui/icons-material/Close';


const ToggleQuestions = (props) => {
    // console.log(props);
    let {question,answer,index}=props
    // console.log(question,answer);

    let[bool,setBool]=useState(true)
    let handleBool=()=>{
        setBool(!bool)
    }
    
    
  return (
    
    <div className='toggle-que'>
        <div className="container">
            <button onClick={ handleBool}>
                <div className="que">
                    
                    
                <div>{index+1}. {question}</div>
               <div> {bool?'➕':'➖'}</div>
                </div>
           
            <div className="ans">
                {bool?"":answer}
            </div>
             </button>
        </div>

    </div>
  )
}

export default ToggleQuestions