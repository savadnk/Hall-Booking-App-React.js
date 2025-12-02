import { useContext } from "react";
import { BookingContext } from "../context/BookingContext";

function BookedList() {
  const { bookings, selectedDate, formatDate, cancelSeat } =
    useContext(BookingContext);

  const dateKey = formatDate(selectedDate);
  const bookedSeats = bookings[dateKey] || [];

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Booked Seats</h3>
      {bookedSeats.length === 0 ? (
        <p>No seats booked yet.</p>
      ) : (
        <ul>
          {bookedSeats.map((seat) => (
            <li key={seat} style={{ marginBottom: "5px" }}>
              {seat}
              <button onClick={() => cancelSeat(seat)} className="cancel-btn">
                Cancel
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default BookedList;
