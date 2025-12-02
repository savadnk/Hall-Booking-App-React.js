function Seat({ seatId, isBooked, isSelected, onClick}){
    return(
        <button 
            onClick={onClick}
            className="seat-btn"
            style={{
                backgroundColor: isBooked
                  ? "#444"
                  : isSelected
                  ? "#00c853"
                  : "#222",
                cursor: isBooked ? "not-allowed" : "pointer",
            }}

    
        >
            {seatId}
        </button>
    )

}

export default Seat;