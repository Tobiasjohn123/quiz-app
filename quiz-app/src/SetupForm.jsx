import React, { useState } from 'react'
import { useGlobalContext } from './context'

const categories = ['Sports', 'History', 'Politics']
const difficulties = ['Easy', 'Medium', 'Hard']

const Dropdown = ({ options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="custom-dropdown">
      <div className="dropdown-selected" onClick={() => setIsOpen(!isOpen)}>
        <span>{value}</span>
        <span className={`dropdown-arrow ${isOpen ? 'open' : ''}`}>▾</span>
      </div>
      {isOpen && (
        <ul className="dropdown-list">
          {options.map((option) => (
            <li
              key={option}
              className={`dropdown-item ${value === option ? 'active' : ''}`}
              onClick={() => {
                onChange(option)
                setIsOpen(false)
              }}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const SetupForm = () => {
  const [amount, setAmount] = useState(10)
  const [category, setCategory] = useState('Sports')
  const [difficulty, setDifficulty] = useState('Easy')
  const {fetchQuestions} = useGlobalContext()
  return (
    <main className="container">
      <div className="quiz-setup">
        <h2>Quiz Time</h2>
        <div className="form-control">
          <label>Number of Questions</label>
          <div className="range-wrapper">
            <input
              type="range"
              min={1}
              max={50}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="range-input"
            />
            <span className="range-value">{amount}</span>
          </div>
        </div>
        <div className="form-control">
          <label>Category</label>
          <Dropdown
            options={categories}
            value={category}
            onChange={setCategory}
          />
        </div>
        <div className="form-control">
          <label>Difficulty</label>
          <Dropdown
            options={difficulties}
            value={difficulty}
            onChange={setDifficulty}
          />
        </div>
        <button className="btn" type="button"   onClick={()=>fetchQuestions(amount, category, difficulty) }>
          Start Quiz
        
        </button>
     
      </div>
    </main>
  )
}

export default SetupForm