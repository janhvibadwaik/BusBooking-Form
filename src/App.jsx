import { useState } from 'react'
import './App.css'

const STORAGE_KEY = 'busBookingFormData'

function App() {
  const [formData, setFormData] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return {
        name: '',
        source: '',
        destination: '',
        date: '',
        seats: '',
      }
    }

    try {
      return JSON.parse(stored)
    } catch (error) {
      console.error('Failed to parse saved booking data:', error)
      return {
        name: '',
        source: '',
        destination: '',
        date: '',
        seats: '',
      }
    }
  })
  const [savedMessage, setSavedMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData))
    setSavedMessage('Booking details saved to localStorage.')
  }

  return (
    <main className="booking-page">
      <section className="booking-card">
        <h1>Bus Booking Form</h1>
        <p>Enter your journey details and your form will be preserved on refresh.</p>

        <form onSubmit={handleSubmit} className="booking-form">
          <label>
            Passenger Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </label>

          <label>
            From
            <input
              type="text"
              name="source"
              value={formData.source}
              onChange={handleChange}
              placeholder="Source city"
              required
            />
          </label>

          <label>
            To
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="Destination city"
              required
            />
          </label>

          <label>
            Travel Date
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Seats
            <input
              type="number"
              name="seats"
              value={formData.seats}
              onChange={handleChange}
              min="1"
              placeholder="Number of seats"
              required
            />
          </label>

          <button type="submit" className="submit-button">
            Save Booking
          </button>
        </form>

        {savedMessage && <p className="saved-message">{savedMessage}</p>}
      </section>
    </main>
  )
}

export default App