const jwt=require("jsonwebtoken")

const authMiddleware=async(req,res,next)=>{
    try {
        const token=req.headers.authorization.split(" ")[1];

        if (!token) {
            return res.send("Access denied")
        }

        const decoded=jwt.verify(token,process.env.jwtPassword);

        req.user=decoded;

        next()
    } catch (error) {
        res.status(500).send(error.message)
    }
}

module.exports=authMiddleware