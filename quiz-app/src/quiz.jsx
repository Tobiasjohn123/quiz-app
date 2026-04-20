import React, { useState } from 'react'
import { useGlobalContext } from './context'
import { CHECK_ANSWER, NEXT_QUESTION } from './action'
import { OPEN_MODAL } from './action'

const decodeHTML = (str) => {
  const txt = document.createElement('textarea')
  txt.innerHTML = str
  return txt.value
}

export default function Quiz() {
const [selected, setSelected] = useState(null)
const { questions, currentQuestion, dispatch } = useGlobalContext()

const currentQ = questions[currentQuestion]

const answers = React.useMemo(() =>
  currentQ ? [...currentQ.incorrect_answers, currentQ.correct_answer].sort(() => Math.random() - 0.5) : [],
  [currentQuestion]
)

if (!currentQ) return null

const { question, correct_answer, difficulty, category } = currentQ

  return (
    <main className="container">
      <div className="question-card">
        <div className="question-meta">
          <span className={`badge badge-${difficulty}`}>{difficulty}</span>
          <span className="badge badge-category">{category}</span>
          <span className="badge badge-category">{currentQuestion + 1}/{questions.length}</span>
        </div>
        <h2 className="question-text">{decodeHTML(question)}</h2>
        <div className="answers-grid">
          {answers.map((answer, i) => (
            <button
              key={i}
              className={`answer-btn ${
                selected === answer
                  ? answer === correct_answer ? 'correct' : 'wrong'
                  : selected && answer === correct_answer ? 'correct' : ''
              }`}
              onClick={() => {
                if (selected) return
                setSelected(answer)
                dispatch({ type: CHECK_ANSWER, payload: answer })
              }}
            >
              {decodeHTML(answer)}
            </button>
      
          ))}
        </div>

      
        <button className='btn' onClick={()=>{
          if(!selected)return
             setSelected(null)
                 if (currentQuestion + 1 === questions.length ) {
                 // dispatch OPEN_MODAL
                  dispatch({ type: OPEN_MODAL })
                   
                } else {
                   dispatch({ type: NEXT_QUESTION })
            }
            
        }}>next</button>
      </div>



      
    </main>
  )
}