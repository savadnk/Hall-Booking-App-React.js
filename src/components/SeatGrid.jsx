import { useContext } from "react";
import { BookingContext } from "../context/BookingContext";
import Seat from "./Seat";

function SeatGrid(){
    const { selectedDate, bookings, formatDate , selectedSeats,
    toggleSeat} = useContext(BookingContext)
    
    const seats = ["A1", "A2", "A3", "A4", "A5", "A6", "B1", "B2", "B3", "B4", "B5", "B6", "C1", "C2", "C3", "C4", "C5", "C6", 
                   "D1", "D2", "D3", "D4", "D5", "D6", "E1", "E2", "E3", "E4", "E5", "E6", "F1", "F2", "F3", "F4", "F5", "F6",
    ]

   

    const dateKey = formatDate(selectedDate)
    const bookedSeats = bookings[dateKey] || [];

    return(
        <div>   

            <h3 style={{ color: "#ffcc00", marginBottom: "10px" }}>Seat Layout</h3>

            <div  className="seat-grid">
                 {seats.map((seat) => {
                            const isBooked = bookedSeats.includes(seat);
          const isSelected = selectedSeats.includes(seat);
                    return(
                        <Seat 
        
                    key={seat}
                    seatId={seat}
              onClick={() => !isBooked && toggleSeat(seat)}
              isBooked={isBooked}
              isSelected={isSelected}
                />
                    )
                 })}
            </div>
           
        </div>
    )
}

export default SeatGrid;