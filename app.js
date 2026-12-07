const express = require("express");
const expenseRoute = require("./src/routes/expenseRoutes");
const connectDb = require("./src/config/db");
require("dotenv").config();

connectDb();

const app = express();


app.use(express.json());

app.use("/expenses",expenseRoute);
// this one hide and maybe give error b/c i dont write it on env
const Port = process.env.Port || 3000;

app.listen(Port, () =>{
    console.log(`runnning on port {$}`);
})