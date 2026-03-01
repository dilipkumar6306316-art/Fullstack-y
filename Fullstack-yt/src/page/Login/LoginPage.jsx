import { useState } from "react";
import { Link } from "react-router-dom";

const LoginPage = () => {


  const[form,setForm] = useState({
    email:"",
    password:""
  });

  

  const handleChange = (e) => {
    setForm({...form,[e.target.name]:e.target.value});
  
  };

    console.log( "User Form",form);





  return (
    <div className="login-page">
      <div className="login-box">

        <h1>Sign in</h1>

        <form>
          <label>Email or Phone Number</label>

          <input 
          type="text"
          name="email"
          required
          value={form.email}
        
           placeholder="Enter email or phone number" 
           onChange={handleChange}/>

          <label>Password</label>
          <input 
          type="password"
          name="password"
          required
          value={form.password}
        
           placeholder="Enter password" 
           onChange={handleChange}/>

          <button className="login-btn" type="submit">Sign In</button>



          </form>
            <p className="signin-link">
            Don't have an account?
            <Link to="/register"><span>Sign Up</span></Link>
            </p>



        </div>
      
    </div>
  )
}

export default LoginPage;