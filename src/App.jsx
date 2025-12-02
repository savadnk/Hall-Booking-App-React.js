import React from 'react'
import './App.css'
import BookingPage from './components/BookingPage'
import BookingProvider from './context/BookingContext'


function App() {
  return (
    <BookingProvider>
      <div className="app-wrapper">
        <BookingPage />
      </div>
    </BookingProvider>
  );
}


export default App
