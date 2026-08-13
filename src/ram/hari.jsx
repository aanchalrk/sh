import {useState} from "react";
const Vineet = () => {
    const [count, setcount] = useState(0);
    const inc = () => {
        setcount((prev)=>prev+1);
    }
    return(
        <div>
            <button onClick={inc}> clickme </button>
            <h1> count : {count} </h1>
        </div>
    )
}
export default Vineet;