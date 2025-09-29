const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const reg = require("./routes/registerRoute")
const homepage = require("./routes/homePageRoute")
const peoplePage = require("./routes/peoplePageRoute")
const { auth } = require('express-oauth2-jwt-bearer');
const cookieParser  = require("cookie-parser")
require("dotenv").config();
const app = express();
app.use(express.json())
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser())
const port = process.env.PORT
const jwtCheck = auth({
  audience: 'http://localhost:5000/api',
  issuerBaseURL: 'https://dealdox.jp.auth0.com/',
  tokenSigningAlg: 'RS256'
});

const connectMongoDb =async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_CONNECTION_URL)
        console.log("DB connected")
    }catch(error){
        console.log(error)
    }
}
const startServer = () => {
  try {
    app.listen(port, () => {
      console.log(`server is running on this port ${port}`);
    });
  } catch (error) {
    console.log(error);
  }
};

connectMongoDb()
app.use("/api/register",reg)
app.use("/api/user",jwtCheck,homepage)
app.use("/api/people",jwtCheck,peoplePage)
startServer();
