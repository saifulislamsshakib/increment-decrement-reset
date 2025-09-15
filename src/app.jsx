import { useState, useRef } from "react";
//import './app.css'

const App = () => {
    const [count,setcount]=useState(0)
    const intervalRef = useRef(null);

   const handleIncrement=(e)=>{
        setcount(count + 1);
    }
  const handleDecrement=()=>{
    if(count>0){
        setcount(count-1)
    }
    return
  }
  const handleReset=()=>{
    setcount('')
  }

  const startDecrement = () => {
    if (intervalRef.current) return; // prevent multiple intervals
    intervalRef.current = setInterval(() => {
      setcount(prev => {
        if (prev > 0) return prev - 1;
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        return 0;
      });
    }, 1000);
  };

  const stopDecrement = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

    return (
        <div className="Container">
            <div>
                <h1>Increment Decrement And Reset</h1>
                <div>
                    <h3>{count}</h3>
                    <button onClick={handleIncrement}>+Inc</button>
                    <button onClick={handleDecrement}>-Dec</button>
                    <button onClick={handleReset}>Re-set</button>
                </div>
                <div>
                    <button onClick={startDecrement}>Start Decrement</button>
                    <button onClick={stopDecrement}>Stop Decrement</button>
                </div>
            </div>
        </div>
    )
}
export default App