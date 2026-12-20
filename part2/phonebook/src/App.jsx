import { useState, useEffect } from 'react'
import personServices from './services/personServices'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import Notification from './components/Notification'



const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')


  useEffect(() => {
    personServices
      .getAll()
      .then(initialPersons =>
        setPersons(initialPersons)
      )
  }, [])

  const filteredPersons = search ? persons.filter(person => person.name.toLowerCase().includes(search.toLowerCase())) : persons

  const handleName = (event)=>{
    setNewName(event.target.value)
  }
    const handleNumber = (event)=>{
    setNewNumber(event.target.value)
  }
  const handleSearch = (event) => {
    setSearch(event.target.value)
  }

  const handleDelete = (id) => {
    const personToDelete = persons.find(person => person.id === id )
    console.log('button pressed');
    
    if(window.confirm(`Delete ${personToDelete.name} ?`))
    {
      personServices
        .remove(id)
        .then(removedPerson => {
          setPersons(persons.filter(person => person.id !== id))
        })
        .catch(error => {
          setErrorMessage(`Information of ${personToDelete.name} has already been removed from server`)
        })
    }
  }

  const addPerson = (event) => {
    event.preventDefault();
    const existingPerson = persons.find(person => person.name.trim().toLowerCase() === newName.trim().toLowerCase())
    if(existingPerson)
      {
        if(window.confirm(`${newName} is already added to phonebook, replace the old number with the new one?`))
        {
          const updatedNumber = {
            ...existingPerson,
            number: newNumber
          }
          personServices
            .update(existingPerson.id,updatedNumber)
            .then(updatedNumber => {
              setPersons(persons.map(person =>person.id === existingPerson.id ? updatedNumber : person ))
              setSuccessMessage(`Changed the number for ${updatedNumber.name}`)
              setTimeout(() => {
                setSuccessMessage('')
              }, 5000);
            })
        }
        setNewName('')
        setNewNumber('')
        return
      }
    const newPerson = {
      name: newName,
      number: newNumber
    }
    personServices
      .create(newPerson)
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        setSuccessMessage(`Added ${newPerson.name}`)
        setTimeout(() => {
          setSuccessMessage('')
        }, 5000);
      })
    setNewName('')
    setNewNumber('')
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification errorMessage={errorMessage} successMessage={successMessage}/>
      <Filter search={search} handleSearch={handleSearch} />
      <h2>add a new</h2>
      <PersonForm addPerson={addPerson} newName={newName} newNumber={newNumber} handleName={handleName} handleNumber={handleNumber} />
      <h2>Numbers</h2>
      <Persons filteredPersons={filteredPersons} handleDelete={handleDelete} />
    </div>
  )
}

export default App