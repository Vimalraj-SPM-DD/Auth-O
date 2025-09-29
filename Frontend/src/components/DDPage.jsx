import React, { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import axios from "axios";
import { commonService } from "../utils/commonFunctions";
  import { ToastContainer, toast } from 'react-toastify';

const DDPage = () => {
  const { user, isAuthenticated, isLoading, getAccessTokenSilently, logout } =
    useAuth0();
  const [adminInfo, setAdminInfo] = useState({});
  if (isLoading) {
    return <div>Loading ...</div>;
  }
  console.log(user, "userinfo1");
  const getUserInfo = async () => {
    try {
      const userinfo = await commonService(
        `/api/user/info?useremail=${user.email}`,
        "get",
        undefined,
        getAccessTokenSilently
      );
      console.log(userinfo, "userinfo2");
      setAdminInfo((preval) => ({
        ...preval,
        phoneNumber: userinfo?.data?.data?.phoneNumber,
      }));
    } catch (error) {
      console.log(error);
    }
  };
  const enableOrDisableMfa = async(type)=>{
    try {
      console.log(type,"type")
    const result = await commonService(`/api/user/${type}`,"post",{userID:user.sub},getAccessTokenSilently)
    console.log(result,"result1")
    if(result.status === 200){toast.success(result.data.message)
}  else{
  toast.error(result.data.message)
} 
  

    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div>
      <h2> Welcome to DDPage</h2>

      {isAuthenticated && <div>{user.nickname}</div>}
      <button
        onClick={() =>
          logout({ logoutParams: { returnTo: window.location.origin } })
        }
      >
        Log Out
      </button>
      <button
        style={{ marginLeft: "10px" }}
        onClick={() => {
          getUserInfo();
        }}
      >
        UserInfo
      </button>
      <button onClick={()=>enableOrDisableMfa("enableMFA")}>Enable MFA</button>
      <button onClick={()=>enableOrDisableMfa("disableMfa")}>Disable MFA</button>
      <h1>{adminInfo.phoneNumber}</h1>
      <ToastContainer />
    </div>
  );
};

export default DDPage;
