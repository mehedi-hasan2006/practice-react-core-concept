import { Suspense } from "react";
import "./App.css";
import Count from "./Count";
import Api from "./Api";
import Quotes from "./Quotes";

// fetch data using normal function
const url = fetch("https://jsonplaceholder.typicode.com/users").then((res) =>
  res.json(),
);

// fetch data using async await
const fetchQuotes = async () => {
  const res = await fetch("https://dummyjson.com/quotes/");
  return res.json();
};

function App() {
  
  // receive fetchUsers() function
  const receiveQuotes = fetchQuotes();
  return (
    <>
      <Suspense fallback={<h2> Ruko!! Sabar Karo. </h2>}>
        <Quotes receiveQuotes={receiveQuotes}> </Quotes>
      </Suspense>

      <Suspense fallback={<p>Loading.....</p>}>
        <Api url={url}></Api>
      </Suspense>

      <Count></Count>

      <Salami event="Eid " amount=" 100"></Salami>
      <Salami event="Getting Job"></Salami>
      <Student name="Mehedi" age="20" hobby="coding"></Student>
      <Student name="Salman" age="19" hobby="travelling"></Student>

      <Device name="realme" model="14x 5G" price="22000"></Device>
      <Device name="vivo" model="y91c" price="12000"></Device>
      <Device name="samsung" model="S26" price="25000"></Device>
    </>
  );
}

function Salami({ event, amount = "500" }) {
  return (
    <div className="device">
      <p>Salami for : {event} </p>
      <p>Amount : {amount} </p>
    </div>
  );
}

function Student(props) {
  return (
    <div
      style={{
        border: "2px solid red",
        margin: "12px",
        borderRadius: "4px",
      }}
    >
      <p>name : {props.name} </p>
      <p>age : {props.age} </p>
      <p>hobby : {props.hobby} </p>
    </div>
  );
}

function Device(props) {
  const style = {
    color: "green",
    fontSize: "26px",
  };

  const priceStyle = {
    color: "salmon",
    fontSize: "22px",
  };

  return (
    <div className="device">
      <p style={style}> Name : {props.name} </p>
      <p style={{ color: "purple", fontSize: "20px" }}>
        {" "}
        Model : {props.model}{" "}
      </p>
      <p style={priceStyle}> Price : {props.price} </p>
    </div>
  );
}

export default App;
