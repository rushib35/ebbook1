import { useState } from "react";
import Parent1 from "./Parent1";

function Reactmemo(){
    const[cnt,setCnt]= useState(0);
    const inct = ()=>{
        setCnt(cnt+1)
    }
return(<>
<p>{cnt}</p>
<button onClick={inct}>
    increment
</button>
<Parent1 />
</>)
}

export default Reactmemo;

