require("dotenv").config()
const express=require("express");
const cors=require("cors")
const connectDb = require("./configure/Db");
const router = require("./Routes/authRoutes");
const WorkpaceRouter = require("./Routes/workspaceRoutes");
const invitationRoutes = require("./Routes/invitationRoutes");
const projectRouter = require("./Routes/projectRoutes");
const taskRouter = require("./Routes/taskRoutes");

const app=express();
connectDb()

app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173/"
}))

app.use("/api",router)
app.use("/api",WorkpaceRouter)
app.use("/api/invitations", invitationRoutes);
app.use('/api',projectRouter);
app.use("/api",taskRouter)

app.listen(3000,()=>{
    console.log("app running 3000");
})