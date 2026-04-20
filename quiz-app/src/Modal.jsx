import React from 'react'
import { useGlobalContext } from './context'
import { CLOSE_MODAL, RESET_QUIZ } from './action'

const Modal = () => {
  const { isModalOpen, userScore, questions, dispatch } = useGlobalContext()

  if (!isModalOpen) return null

  const total = questions.length
  const percentage = Math.round((userScore / total) * 100)

  const getResult = () => {
    if (percentage === 100) return { label: '🏆 Legendary!', msg: 'Perfect score. You are unstoppable.', color: '#f59e0b' }
    if (percentage >= 80) return { label: '🔥 Excellent!', msg: 'Outstanding performance. You really know your stuff.', color: '#10b981' }
    if (percentage >= 60) return { label: '👍 Good Job!', msg: 'Solid effort. A little more practice and you\'ll ace it.', color: '#06b6d4' }
    if (percentage >= 40) return { label: '😅 Average', msg: 'Not bad, but there\'s room to grow. Give it another shot!', color: '#a855f7' }
    return { label: '💀 Ouch!', msg: 'Rough round. Dust yourself off and try again!', color: '#ef4444' }
  }

  const { label, msg, color } = getResult()

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-score-ring" style={{ '--score-color': color }}>
          <span className="modal-percentage">{percentage}%</span>
          <span className="modal-score-label">Score</span>
        </div>
        <h2 className="modal-result-label" style={{ color }}>{label}</h2>
        <p className="modal-msg">{msg}</p>
        <p className="modal-tally">{userScore} out of {total} correct</p>
        <button
          className="btn"
          onClick={() => dispatch({ type: RESET_QUIZ })}
        >
          Play Again
        </button>
      </div>
    </div>
  )
}

export default Modal