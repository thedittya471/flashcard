import "./App.css";
import { Plus } from "lucide-react";
import FlashCard from "./components/FlashCard";
import FlashCardForm from "./components/FlashCardForm";
import { useState } from "react";

function App(){

  const [showAddModal, setShowAddModal] = useState(false)
  const [flashcards, setFlashcards] = useState([])

  function addFlashCard(card){
    const lastId = flashcards.length > 0 ? flashcards[flashcards.length - 1].id : -1
    const newId = lastId + 1
    setFlashcards(prev => [...prev, {id: newId, ...card}])
  }

  function delFlashCard(id){
    setFlashcards((prev) => prev.filter((card) => card.id !== id))
  }

  function toggleModal(){
    setShowAddModal((prev) => !prev)
  }

  return (
    <>
      <nav>
        <h1 className="nav-title">FlashCard</h1>
        <button id="add-button" onClick={toggleModal}>
          <Plus />
        </button>
      </nav>
      <div>
        <FlashCardForm onAdd={addFlashCard} showModal={showAddModal} onClose={toggleModal} />
        <div className="flashcard-container">
          {flashcards?.map((card) => {
            return <FlashCard key={card.id} id={card.id} question={card.question} answer={card.answer} onDel={delFlashCard} />
          })}
        </div>
      </div>
    </>
  )
}

export default App;
