import { useMemo } from "react";
import { useState } from "react";

const Expen = ()=>{
    const claculation = ()=>{
         let i = 0;
         for( i = 0;i<=99000000;i++){
            i = i+1;
         }
         return i;
    };
    //let res1=useMemo(()=>claculation(),[]);
    let res1 = claculation(); 
    console.log(res1);
    return(
        <>
        <h2>Result is : {res1} </h2>
        </>
    )
}
function ParentComp(){
     const[cnt,setCnt] = useState(0);
        const incnt = ()=>{
            setCnt(cnt+1)
        }
        console.log(cnt);
        return(
            <>
            <Expen />
            <p>After Expensive function</p>
            <button onClick={incnt}
            >Count</button>
            <p>{cnt}</p>
            </>
        )
    }
    export default ParentComp;
