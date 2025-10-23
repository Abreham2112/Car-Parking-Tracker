import React, { useState } from "react";
import './App.css'
function App() {
  const [targa, setTarga] = useState("");
  const [cars, setCars] = useState([]);

  // Add new car
  const addCar = () => {
    if (targa.trim() === "") return;

    const newCar = {
      id: Date.now(),
      targa,
      entryTime: new Date(), // current time
    };

    setCars([...cars, newCar]);
    setTarga("");
  };

  // Handle when car leaves
  const leaveCar = (id) => {
    const car = cars.find((c) => c.id === id);
    const exitTime = new Date();

    const diffMs = exitTime - new Date(car.entryTime);
    const diffMins = diffMs / (1000 * 60); // convert ms to minutes

    const ratePerMinute = 1; // 💰 change this value if you want
    const totalPayment = Math.ceil(diffMins * ratePerMinute);

    alert(
      `Car ${car.targa} stayed for ${diffMins.toFixed(
        1
      )} minutes.\nTotal payment: ${totalPayment} ETB`
    );

    // remove car from parked list
    setCars(cars.filter((c) => c.id !== id));
  };

  return (
    <div class="container" style={styles.container}>
      <h4>The Car Parking Tracker is a simple and efficient web application designed to help parking lot managers and Parking Workers track vehicles in real time and can calculate the parking fee.</h4>
      <h1 style={styles.title}>🚗 Car Parking Tracker</h1>

      {/* Input Section */}
      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter car targa number..."
          value={targa}
          onChange={(e) => setTarga(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addCar();
          }}
          style={styles.input}
        />
        <button onClick={addCar} >
          Park Car
        </button>
      </div>

      {/* List of Parked Cars */}
      <h2>Currently Parked Cars</h2>
      {cars.length === 0 ? (
        <p>No cars parked.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Targa Number</th>
              <th>Entry Time</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car.id}>
                <td>{car.targa}</td>
                <td>{new Date(car.entryTime).toLocaleTimeString()}</td>
                <td>
                  <button
                    onClick={() => leaveCar(car.id)}
                    style={styles.leaveButton}
                  >
                    Leave
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  title: { marginBottom: "20px" },
  inputContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    width: "60%",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginRight: "5px",
  },
  button: {
    padding: "10px 15px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  leaveButton: {
    backgroundColor: "red",
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "5px 10px",
    cursor: "pointer",
  },
};

export default App;
