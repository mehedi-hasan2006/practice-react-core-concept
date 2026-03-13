import { use } from "react";
import "./App.css";

function Api({ url }) {
  const receiveMsg = use(url);

  return (
    <div className="device">
      <p>user: {receiveMsg.length} </p>
      {
        receiveMsg.map(m=> {
            return (
                <p> Name: {m.name} </p>
            )
        })
      }
    </div>
  );
}


export default Api; 
