/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from "react";

export const BookingContext = createContext();

function BookingProvider({ children }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [bookings, setBookings] = useState(() => {
    const stored = localStorage.getItem("bookings");
    return stored ? JSON.parse(stored) : {};
  });
  const [selectedSeats, setSelectedSeats] = useState([]);

  const formatDate = (date) => date.toISOString().split("T")[0];

  useEffect(() => {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }, [bookings]);

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  const bookSeat = () => {
    const dateKey = formatDate(selectedDate);

    setBookings((prev) => {
      const seats = prev[dateKey] || [];
      const updated = [
        ...seats,
        ...selectedSeats.filter((seat) => !seats.includes(seat)),
      ];

      return {
        ...prev,
        [dateKey]: updated,
      };
    });
    setSelectedSeats([]);
  };

  const cancelSeat = (seat) => {
    const dateKey = formatDate(selectedDate);

    setBookings((prev) => {
      const seats = prev[dateKey] || [];
      const updated = seats.filter((s) => s !== seat);

      return {
        ...prev,
        [dateKey]: updated,
      };
    });
  };

  return (
    <BookingContext.Provider
      value={{
        selectedDate,
        setSelectedDate,
        bookings,
        selectedSeats,
        toggleSeat,
        bookSeat,
        cancelSeat,
        formatDate,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export default BookingProvider;
