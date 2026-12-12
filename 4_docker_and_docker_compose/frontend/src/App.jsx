 
import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:3000/data");
        setUserData(response.data.data);
      } catch (error) {
        console.log("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="grid grid-cols-3 gap-5 p-5">
      {userData.map((elem) => (
        <div
          key={elem.id}
          className="border p-5 rounded-lg shadow-md"
        >
          <h2>Name: {elem.name}</h2>
          <p>ID: {elem.id}</p>
          <p>Age: {elem.age}</p>
          <p>Email: {elem.email}</p>
          <p>City: {elem.city}</p>
          <p>Role: {elem.role}</p>
          <p>Salary: ₹{elem.salary}</p>
          <p>Status: {elem.isActive ? "Active" : "Inactive"}</p>
        </div>
      ))}
    </div>
  );
};

export default App;
 