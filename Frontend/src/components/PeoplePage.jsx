import React, { useState } from "react";
import { commonService } from "../utils/commonFunctions";
import { useAuth0 } from "@auth0/auth0-react";
import { ToastContainer, toast } from "react-toastify";

const PeoplePage = () => {
  let initialPeople = {
    name: "",
    email: "",
    password: "",
    Role: "",
    phoneNumber: 0,
  };
  const { user, getAccessTokenSilently } = useAuth0();
  const [peopleinfo, setPeopleInfo] = useState(initialPeople);
  console.log(peopleinfo, "peopleinfo");
  const enableOrDisableMfa = async (type) => {
    try {
      console.log(type, "type");
      const result = await commonService(
        `/api/user/${type}`,
        "post",
        { userID: user.sub },
        getAccessTokenSilently
      );
      console.log(result, "result1");
      if (result.status === 200) {
        toast.success(result.data.message);
      } else {
        toast.error(result.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const setterFunction = (e, field) => {
    const { value } = e.target;
    setPeopleInfo((preval) => ({
      ...preval,
      [field]: value,
    }));
  };
  const createPeople = async (peopleinfo) => {
    try {
      let payload = { ...peopleinfo, orgID: user.org_id };
      const response = await commonService(
        "/api/people/newPeople",
        "post",
        payload,
        getAccessTokenSilently
      );
      console.log(response, "response");
      if (response.status === 200) {
        toast.success("People Created");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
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
        placeholder="Role"
        onChange={(e) => {
          setterFunction(e, "Role");
        }}
      />
      <input
        type="number"
        placeholder="Phone Number"
        onChange={(e) => {
          setterFunction(e, "phoneNumber");
        }}
      />
      <button onClick={() => createPeople(peopleinfo)}>Create People</button>
      <button onClick={() => enableOrDisableMfa("enableMFA")}>
        Enable MFA
      </button>
      <button onClick={() => enableOrDisableMfa("disableMfa")}>
        Disable MFA
      </button>
      <ToastContainer />
    </div>
  );
};

export default PeoplePage;
