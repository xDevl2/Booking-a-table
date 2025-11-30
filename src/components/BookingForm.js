import React, { useState } from 'react';

const BookingForm = ({ availableTimes, dispatch, submitForm }) => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("Birthday");

  const handleDateChange = (e) => {
    setDate(e.target.value);
    dispatch({ type: 'UPDATE_TIMES', payload: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitForm({ date, time, guests, occasion });
  };

  return (
    <header>
      <section>
        <form onSubmit={handleSubmit}>
          <fieldset>
            <div>
              <label htmlFor="book-date">Choose Date</label>
              <input 
                id="book-date" 
                value={date} 
                onChange={handleDateChange} 
                type="date" 
                required 
              />
            </div>

            <div>
              <label htmlFor="book-time">Choose Time</label>
              <select id="book-time" value={time} onChange={(e) => setTime(e.target.value)} required>
                <option value="">Select a time</option>
                {availableTimes.map(availableTime => {
                  return <option key={availableTime}>{availableTime}</option>
                })}
              </select>
            </div>

            <div>
              <label htmlFor="book-guests">Number of Guests</label>
              <input 
                id="book-guests" 
                min="1" 
                value={guests} 
                onChange={(e) => setGuests(e.target.value)} 
                type="number" 
                placeholder="0" 
                max="10" 
                required 
              />
            </div>

            <div>
              <label htmlFor="book-occasion">Occasion</label>
              <select id="book-occasion" key={occasion} value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                <option>Birthday</option>
                <option>Anniversary</option>
              </select>
            </div>

            <div className="btnReceive">
              <input aria-label="On Click" type="submit" value={"Make Your reservation"} />
            </div>
          </fieldset>
        </form>
      </section>
    </header>
  );
};

export default BookingForm;