import { BrowserRouter, Routes, Route } from "react-router-dom";

import Registration from "./Registration";
import Login from "./Login";
import Home from "./Home";



function App() {
  return (
    <BrowserRouter>
  
      <Routes>
        <Route path="/" element={<Registration/>} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Home" element={<Home/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;








