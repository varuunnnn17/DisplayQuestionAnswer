import React from 'react'
import { questions_data } from './questions_data';
import ToggleQuestions from './ToggleQuestions';
import './QuestionAnswer.css'

const DisplayQuestions = () => {
    
  return (
    <>
      <div className="imp-que">
        <h1>Important Questions</h1> 
            {questions_data.map((elemObj , index)=>{
                // destructuring objects
                let {id, question, answer, category}=elemObj
                return(
                    <div key={index}>
                        <ToggleQuestions question={question} answer={answer} index={index}/>
                    </div>
                )


            })}
      </div>
    </>
  )
}

export default DisplayQuestions