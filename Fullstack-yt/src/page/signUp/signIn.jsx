import { useState } from "react";
import { Link } from "react-router-dom";

const SignInPage = () => {


  const[form,setForm] = useState({
    name:"",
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

        <h1>Create Account</h1>

        <form>

          <label>Name</label>
          <input 
          type="text"
          name="name"
          required
          value={form.name}
           placeholder="Enter your name" 
           onChange={handleChange}/>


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

          <button className="login-btn" type="submit">Sign Up</button>

          </form>
          <p className="signin-link">
            Already have an account? 
            <Link to="/login"><span>Sign In</span></Link>
            </p>

          


        </div>
    </div>
  )
}

export default SignInPage;