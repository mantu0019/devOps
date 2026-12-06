import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);
  useEffect(() => {
    const fun = async () => {
      const data = await axios.get("http://localhost:3000/data");

      setUserData(data.data.users);
    };
    fun();
  }, []);

  return (
    <div className=" text-3xl">
      <div className="">
        {userData.map((data) => {
          return (
            <div key={data.id} className="">
              {data.name}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
