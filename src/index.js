import ReactDOM from "react-dom/client";
import React from "react";
import App from "./App"
//named export


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(  //index.html에 렌더링:전달
    <React.StrictMode>
        <App />
    </React.StrictMode>
)