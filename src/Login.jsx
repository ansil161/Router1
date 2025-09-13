import { useNavigate } from "react-router-dom"


import "./Rg.css"



function Login(){
    const navigate=useNavigate()
     function handle(){
       
        navigate("/Home")

    }

    return(
        <div className="main">
           
              <h1 className="head"> Login</h1>
    <form >
        <label className="form">Username</label>
        <input type="text" placeholder="Enter username" name="username" /><br></br><br></br>
        <label>Password</label>
        <input type="password" placeholder="Enter Password" name="password" /><br></br><br></br>
        <button type="submit" onClick={handle}>SUBMIT</button>
    </form>
    </div>
  
        
        )
}
export default Login