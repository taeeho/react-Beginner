import React, { useState } from 'react';

const App = () => {

    const [name,setName] = useState([
        {id:1,text:'java'},
        {id:2,text:'python'},
        {id:3,text:'react'},
    ]);
    const nameList = name.map((name1)=>
        <li key={name1.id}>{name1.text}</li>
    );

    const [input,setInput] = useState(""); //input창을 공백으로 초기화
    // const [nextId,setNextId]=useState(4);

    const onChange = (e)=>setInput(e.target.value);
    //입력을 할 때마다 상태 변경(input 타입 텍스트 창에 넣음)

    return (
        <div>
            <input onChange={onChange} value={input} />
            <div>{input}</div>
            {/* <button onClick={onClick}>추가</button> */}
            <ul>{nameList}</ul>
        </div>
    );
};

export default App;