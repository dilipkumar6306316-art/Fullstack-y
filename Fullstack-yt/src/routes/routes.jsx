import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "../page/Home.jsx";
import LoginPage from "../page/Login/LoginPage.jsx";
import SignInPage from "../page/signUp/signIn.jsx";

const Allroutes = ()=>{


    return(
        <>
        <BrowserRouter>
        <Routes  >
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<SignInPage />} />
        <Route path='/' element={<Home />} />
        </Routes>
        </BrowserRouter>
        </>
    )
}

export default Allroutes;
        
        