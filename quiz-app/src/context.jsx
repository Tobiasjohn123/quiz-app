import React, { useContext, useEffect, useReducer } from 'react'
import reducer from './reducer'
import {
  SET_LOADING,
  SET_QUESTIONS,
} from './action'

const initialState = {
  loading: false,
  error: null,
  questions: [],
  currentQuestion: 0,
  userScore: 0,
  isModalOpen: false,
}

const table = {
  sports: 21,
  history: 23,
  politics: 24,
}

const API_ENDPOINT = 'https://opentdb.com/api.php?'

const AppContext = React.createContext()

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState)

  const fetchQuestions = async (amount, category, difficulty) => {
    dispatch({ type: SET_LOADING, payload: true })
    const response = await fetch(
      `${API_ENDPOINT}amount=${amount}&category=${table[category.toLowerCase()]}&type=multiple&difficulty=${difficulty.toLowerCase()}`
    )
    const data = await response.json()
    dispatch({ type: SET_QUESTIONS, payload: data.results })
    dispatch({ type: SET_LOADING, payload: false })
     console.log(data.results)
  }

 

  return (
    <AppContext.Provider value={{ ...state, dispatch, fetchQuestions }}>
      {children}
    </AppContext.Provider>
  )
}

export const useGlobalContext = () => {
  return useContext(AppContext)
}

export { AppContext, AppProvider }