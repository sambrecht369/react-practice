import React, { useState } from 'react';



export default Counter;


function Counter() {
    const [arr, setArr] = useState([0]);

    function addPlus() {
        setArr((prevArr) => [...prevArr, prevArr.length + 1]);
    }   
    
    function addMinus() {
        setArr((prevArr) => prevArr.slice(0, -1));
    } 

    return (
        <div>
            <p>{arr.join(', ')}</p>
            <button onClick={addMinus}>-</button>
            <button onClick={addPlus}>+</button>
        </div>
    );
}