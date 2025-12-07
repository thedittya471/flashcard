import React, { useRef } from 'react'
import { X } from 'lucide-react'
import '../styles/FlashCardForm.css'

function FlashCardForm({ showModal, onClose, onAdd }) {

    const questionRef = useRef(null)
    const answerRef = useRef(null)

    function submitCard(e){
        e.preventDefault()
        if(!questionRef.current.value || !answerRef.current.value) return;
        const newCard = {
            question: questionRef.current.value,
            answer: answerRef.current.value
        }
        onAdd(newCard)
        onClose()
        
    }

  return (
    <>
        {showModal && (<div className='modal-overlay'>
            <form className='flashcard-form' onSubmit={submitCard}>
                <button className='close-btn' type='button' onClick={onClose}>
                    <X size={24} strokeWidth={2.5} />
                </button>

                <label>Question</label>
                <input ref={questionRef} type='text' name='question' />

                <label>Answer</label>
                <input ref={answerRef} type='text' name='answer' />

                <button type='submit'>Add Flashcard</button>
            </form>
        </div>)}
    </>
  )
}

export default FlashCardForm