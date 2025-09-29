const { default: axios } = require("axios");
let managmentToken = null;
let tokenExpiry = 0;
 const getManagementToken = async () => {
  const now = Math.floor(Date.now() / 1000);
  if (managmentToken && tokenExpiry > now) {
    return managmentToken;
  }
  try {
    const response = await fetch("https://dealdox.jp.auth0.com/oauth/token", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        client_id: "cp6UykIkUNAjWgvIRqSX57wP53L6KEro",
        client_secret:
          "7s9NpYWB0-csHJFek7pgKmUHt-rFBTLS65EmRHc5ooogeekkHJSVOSZuK9UcQK2X",
        audience: "https://dealdox.jp.auth0.com/api/v2/",
        grant_type: "client_credentials",
      }),
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    console.log(data, "ingettoken");
    managmentToken = data.access_token;
    tokenExpiry = data.expires_in - 60;
    return data.access_token;
  } catch (error) {
    console.error("Error fetching token:", error);
  }
};
 const authORequest = async (method, url, data = {}) => {
  try {
    const token = await getManagementToken();
    const result = await axios({
      method,
      url: `https://dealdox.jp.auth0.com/api/v2${url}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data,
    });
    return result;
  } catch (error) {
    console.log(error);
  }
};
 const createUserInAuthO = async (authOinfo) => {
  try {
    const result = await authORequest("POST", `/users`,   
        {
        connection: "DD",
        email: authOinfo.email,
        password: authOinfo.password,
        app_metadata: {
          organaizationID: authOinfo.orgID,
        },
      },);
    console.log(result, "check usercreated in AUTH0 OR NOT ");
    return result;
  } catch (error) {
    console.log(error);
  }
};
 const extractOrg = (email) => {
  const orgname = email.split("@")[1].split(".")[0].toLowerCase();
  console.log(orgname, "orgname");
  return orgname;
};
 const finOrgByName = async (useremail) => {
  try {
    let orgname = await extractOrg(useremail);
    const result = await authORequest("GET", `/organizations`);
    console.log(result, "result");
    const check = result.data.find((org) => org.name === orgname);
    return check;
  } catch (error) {
    console.log(error);
  }
};
 const createOrgInAuthO = async (useremail) => {
  try {
    let orgname = await extractOrg(useremail);
    const result = await authORequest("POST", `/organizations`, {
      name: orgname,
      display_name: orgname.charAt(0).toUpperCase() + orgname.slice(1),
    });
    console.log(result, "creatorg");
    return result;
  } catch (error) {
    console.log(error);
  }
};
 const getPeopleInfo = async (peopleemail) => {
  try {
    const result = await authORequest(
      "GET",
      `/users-by-email?email=${peopleemail}`
    );
    console.log(result, "getpeopleinfoResult");
    return result;
  } catch (error) {
    console.log(error);
  }
};
 const addUserToOrg = async (orgID, userID) => {
  try {
    const result = await authORequest(
      "POST",
      `/organizations/${orgID}/members`,
      {
        members: [userID],
      }
    );
    console.log(result, "addusertoparticularorg");
    return result;
  } catch (error) {
    console.log(error);
  }
};
 const addRolesToOrgMember = async (orgID, userID, userRole) => {
  console.log(userRole, "check userrole is comming ornot ");
  try {
    const result = await authORequest(
      "POST",
      `/organizations/${orgID}/members/${userID}/roles`,
      {
        roles: [`${userRole}`],
      }
    );
    console.log(result, "afteraddrolestoorgmember");
    return result;
  } catch (error) {
    console.log(error);
  }
};
 const getRolesFromAuth0 = async (roleName) => {
  try {
    const result = await authORequest("GET", `/roles`);
    const found = result.data.find((role)=>role.name === roleName)
    console.log(result,"checkalltheroles");
    console.log( found," found,")
    return found;
  } catch (error) {
    console.log(error);
  }
};
 const createRole = async (userRole, roleDescription) => {
  try {
    const result = await authORequest("POST", `/roles`, {
      name: userRole,
      description: roleDescription,
    });
    console.log(result, "createRole");
    return result;
  } catch (error) {
    console.log(error);
  }
};
 const enableConncection = async (orgID, connectionName) => {
  console.log(orgID, connectionName, "payload");
  try {
    const connectionsResp = await authORequest("GET", `/connections`);
    console.log(connectionsResp, "connectionsResp");
    const connection = connectionsResp.data.find(
      (connection) => connection.name === connectionName
    );
    console.log(connection, "connectionafterfilter");

    if (!connection) throw new Error("Connection not found");
    const result = await authORequest(
      "POST",
      `/organizations/${orgID}/enabled_connections`,
      {
        connection_id: connection.id,
        assign_membership_on_login: true,
      }
    );
    console.log(result, "checkenableconnection");
    return result;
  } catch (error) {
    console.log(error);
  }
};
module.exports = {
  enableConncection,
  createRole,
  getRolesFromAuth0,
  addRolesToOrgMember,
  addUserToOrg,
  getPeopleInfo,
  createOrgInAuthO,
  finOrgByName,
  extractOrg,
  createUserInAuthO,
  authORequest,
  getManagementToken,
};
