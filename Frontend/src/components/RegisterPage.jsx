import axios from "axios";
import React, { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import {useNavigate} from "react-router-dom"

const RegisterPage = () => {
  let initialuser = {
    name: "",
    email: "",
    password: "",
    city: "",
    phoneNumber: 0,
    NoOfEmp: 0,
  };
      let navigate = useNavigate()
  const [user, setUser] = useState(initialuser);
  console.log(user, "user");
  const setterFunction = (e, field) => {
    const { value } = e.target;
    setUser((preval) => ({
      ...preval,
      [field]: value,
    }));
  };
  const register = async (user) => {
    try {
      const result = await axios.post(
        "http://localhost:5000/api/register/newuser",
        user
      );
      if(result.status === 200){
            toast.success("successfully registered")
          setTimeout(()=>{
           navigate("/")
      },1000)
      }else{
        toast.error(result.data.message)
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      Welcome to Register page
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <input
          type="text"
          placeholder="Name"
          onChange={(e) => {
            setterFunction(e, "name");
          }}
        />
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => {
            setterFunction(e, "email");
          }}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => {
            setterFunction(e, "password");
          }}
        />
        <input
          type="text"
          placeholder="city"
          onChange={(e) => {
            setterFunction(e,"city");
          }}
        />
        <input
          type="number"
          placeholder="Phone Number"
          onChange={(e) => {
            setterFunction(e,"phoneNumber");
          }}
        />
        <input
          type="number"
          placeholder="No Of Emp"
          onChange={(e) => {
            setterFunction(e, "NoOfEmp");
          }}
        />
        <button onClick={() => register(user)}>Register</button>
      </div>
           <ToastContainer />
    </div>
  );
};

export default RegisterPage;
