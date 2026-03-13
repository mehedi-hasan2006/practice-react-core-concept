import { use } from "react";
import "./App.css";
import ShowQuotes from "./ShowQuotes";

function Quotes({ receiveQuotes }) {
  const msg = use(receiveQuotes);
 const value = msg.quotes

  return (
    <div className="device">
      <p> Quotes: {msg.quotes.length} </p>
      {
        value.map((ms)=>
            <ShowQuotes key= {ms.id} ms={ms}></ShowQuotes>
        )
      }
    </div>
  );
}


export default Quotes;
