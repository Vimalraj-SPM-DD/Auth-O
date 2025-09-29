const peopleModel = require("../models/peopleModel");
const {
  getPeopleInfo,
  createUserInAuthO,
  createRole,
  addRolesToOrgMember,
  addUserToOrg,
  getRolesFromAuth0
} = require("../common/commonFunctions");
const createPeople = async (req, res) => {
  try {
    const peopleinfo = {
      ...req.body,
    };
    const authOinfo = {
      email: peopleinfo.email,
      password: peopleinfo.password,
    //   role:peopleinfo.Role
    };
    const response = await getPeopleInfo(peopleinfo.email);
    if (response.data.length < 1) {
      const userCreatedInAuthO = await createUserInAuthO(authOinfo);
      if (userCreatedInAuthO.status === 201) {
        const userAddedToOrg = await addUserToOrg(
          peopleinfo.orgID,
          userCreatedInAuthO.data.user_id
        );
        if (userAddedToOrg.status === 204) {
          const foundRole = await getRolesFromAuth0(peopleinfo.Role);
          let roleCreated;
          if (!foundRole) {
             roleCreated = await createRole(
              `${peopleinfo.Role}`,
              "Limited Permission"
              
            );
            if (roleCreated.status !== 200) {
              return res
                .status(roleCreated.status)
                .json({ message: `${roleCreated.statusText}` });
            }
          }
          const addRoleToOrgMember = await addRolesToOrgMember(
            peopleinfo.orgID,
            userCreatedInAuthO.data.user_id,
            foundRole?foundRole.id:roleCreated.data.id
          );
          if (addRoleToOrgMember.status === 204) {
            const peopleCreated = await peopleModel.create(peopleinfo);
            if (peopleCreated) {
              return res
                .status(200)
                .json({ message: "PeopleCreated Successfully" });
            } else {
              return res
                .status(400)
                .json({ message: "Failed to Create People" });
            }
          } else {
            return res
              .status(userAddedToOrg.status)
              .json({ message: `${userAddedToOrg.statusText}` });
          }
        } else {
          return res
            .status(userAddedToOrg.status)
            .json({ message: `${userAddedToOrg.statusText}` });
        }
      } else {
        return res
          .status(userCreatedInAuthO.status)
          .json({ message: `${userCreatedInAuthO.statusText}` });
      }
    } else {
      return res.status(409).json({ message: "UserEmailID Already in use" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
module.exports = { createPeople };
