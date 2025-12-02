import React, {useContext} from 'react'
import DateSelector from './DateSelector'
import SeatGrid from './SeatGrid'
import BookedList from './BookedList'
import { BookingContext } from '../context/BookingContext'

function BookingPage(){
    const {selectedSeats, bookSeat } = useContext(BookingContext)

    return(
        <div className='App' >
      <h1>Seminar Hall Booking </h1>

      <div className="seat-container">

       <DateSelector />  
        <SeatGrid />

          {selectedSeats.length > 0 && (
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <p>Selected Seats: {selectedSeats.join(", ")}</p>
          <button
            onClick={bookSeat}
            style={{
              backgroundColor: "#00c853",
              border: "none",
              borderRadius: "8px",
              padding: "10px 20px",
              color: "white",
              cursor: "pointer",
            }}
          >
            Confirm Booking
          </button>
        </div>
      )}

      <BookedList/>
      </div>
    </div>
    )
}

export default BookingPage