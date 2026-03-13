import { useState } from "react";
import "./App.css";

export default function Count() {
  let [count, setCount] = useState(0);

  let [add, setAdd] = useState(1);

  const singleRun = () => {
    const newRun = count + 1;
    setCount(newRun);
  };

  const fourRun = () => {
    setCount(count + 4);
  };

  const sixRun = () => {
    setCount(count + 6);
  };

  const reset = () => {
    const count = 0;
    setCount(count);
  };

  const increase = () => {
    // const newCount = add+1
    setAdd(add + 1);
  };

  const decrease = () => {
    if (add > 1) {
      const newCount = add - 1;
      setAdd(newCount);
    }
  };

  return (
    <>
      <div className="">
        <div className="device">
          <h3>Run Count</h3>
          <p>Total Runs: {count} </p>
          <button onClick={singleRun}>add signle run</button>
          <button onClick={fourRun}>add 4 run</button>
          <button onClick={sixRun}>add 6 run</button>
          <button onClick={reset}>Reset</button>
        </div>

        <div className="device">
          <p>result : {add} </p>
          <button onClick={increase}>increase by 1</button>
          <button onClick={decrease}>decrease by 1</button>
        </div>
      </div>
    </>
  );
}
