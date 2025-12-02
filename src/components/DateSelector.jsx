import { useContext } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "../styles/datepicker-dark.css";
import { BookingContext } from "../context/BookingContext";

function DateSelector() {
    const {selectedDate, setSelectedDate} = useContext(BookingContext)

    return(
        <div style={{marginBottom: "20px"}}>
            <h3 style={{ color: "#ffcc00" }}>Select Date</h3>

            <DatePicker
                selected={selectedDate}
                onChange={(date) => setSelectedDate(date)}
                 dateFormat="yyyy-MM-dd"
        className="dark-datepicker"
            />
        </div>
    )
}

export default DateSelector;