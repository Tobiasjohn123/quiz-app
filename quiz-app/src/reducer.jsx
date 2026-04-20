import {
  SET_LOADING,
  SET_QUESTIONS,
  CHECK_ANSWER,
  NEXT_QUESTION,
  OPEN_MODAL,
  CLOSE_MODAL,
  RESET_QUIZ
} from './action'
import { useGlobalContext } from "./context"

const reducer = (state, action) => {
 
  switch(action.type) {
    // cases here
  
    case SET_LOADING:
      return{...state,
        loading: action.payload
      }

      case SET_QUESTIONS:
        return{...state,
          questions:action.payload
        }

       case CHECK_ANSWER:
  return {
    ...state,
userScore: action.payload === state.questions[state.currentQuestion].correct_answer ? state.userScore + 1 : state.userScore  }
  

    case NEXT_QUESTION:
      return{...state,
     currentQuestion: state.currentQuestion + 1
      } 
        case OPEN_MODAL:
          return{...state,
            isModalOpen:true
          }

          case CLOSE_MODAL:
            return{...state,
               isModalOpen:false
            }
 
          case RESET_QUIZ:
            return{...state,
               questions:[], currentQuestion: 0, userScore:0, isModalOpen:false
            }
 
        default:
        return state
  }
}
export default reducer