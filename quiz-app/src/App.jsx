import React from 'react'
import { useGlobalContext } from './context'

import SetupForm from './SetupForm'
import Loading from './Loading'
import Modal from './Modal'
import Quiz from './quiz'
function App() {
  const {loading, questions} = useGlobalContext()
  if (loading) return <Loading />
  if (questions.length > 0) return (
        <>
        <Quiz />
        <Modal />
        </>
      )

  return(
    <>
     <SetupForm />
     
    </>
  )
}

export default App
