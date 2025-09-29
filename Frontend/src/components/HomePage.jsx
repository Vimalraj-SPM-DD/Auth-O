import React, { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import {useNavigate} from "react-router-dom"
  import { ToastContainer, toast } from 'react-toastify';
const HomePage = () => {
    let navigate = useNavigate()
      const { loginWithRedirect,user, isAuthenticated, isLoading } = useAuth0();
const gotoreg = ()=>{
  navigate("/registerPage")
}
useEffect(()=>{
  if(user && isAuthenticated === true){
      toast.success("welcome to HomePage")
      setTimeout(()=>{
           navigate("/DDPage")
      },1000)
   
    
  }else if (user){
    toast.warning("Login Required")
  }
},[user,isAuthenticated])
console.log(user,isAuthenticated,"isAuthenticated")
  return (
    <div>
      {" "}
      <h1>WELCOME TO DEALDOX</h1>
      <button onClick={() => loginWithRedirect()}>Login</button>
      <button onClick={() => gotoreg()}>Register</button>
           <ToastContainer />
    </div>
  );
};

export default HomePage;
