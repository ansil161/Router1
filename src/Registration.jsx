
import React from "react"
import { useNavigate } from "react-router-dom"
import "./Rg.css"




function Registration(){
    const navigate=useNavigate()

    function handle(){
       
        navigate("/Login")

    }

   
    return(
    <div className="main">
          
        <h1 className="head">Registration</h1>
    <form >
        <label>Username </label>
        <input type="text" placeholder="Enter username"></input><br></br><br></br>
        <label>Password   </label>
        <input type="password" placeholder="Enter password"/><br></br><br></br>
        <labe>Password      </labe>  
        <input type="password" placeholder="confirm password"/><br></br><br></br>
        <button type="submit" onClick={handle}>SUBMIT</button>
    </form>
    
    </div>
    )
}
export default Registration









