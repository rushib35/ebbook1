import { useRef } from "react";
import React from "react";

function Parent1(){

    let cnt = useRef(0);
    return(<>
    <pre>Nothing changed but i haved rendered...</pre>
    <p>{cnt.current++}</p>
    </>)
}
export default React.memo(Parent1);
//export default Parent1;