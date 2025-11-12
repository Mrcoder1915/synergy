const jwt = require("jsonwebtoken")
require("dotenv").config()
const {generateAccessToken} = require("../lib/generateToken/Tokens")
const authMe = async (req, res) => {
    await new Promise(r => setTimeout(r, 2000));
    if(req.user){
        console.log("authme: ",req.user);
        
        return res.status(200).json(
            req.user
        )
    }
     return res.status(401).json({ error: "Unauthorized" });
}

const refresh = async  (req,res) => {
    await new Promise(r => setTimeout(r, 2000));
    const refreshToken = req.cookies.refreshToken

    if(!refreshToken) return res.status(401).json("Unauthorize")

    jwt.verify(refreshToken, process.env.SECRET_KEY, (error, result) => {
        if(error) return res.status(401).json("invalid token")
        
        const newToken = generateAccessToken({user_Id: result.user_Id, user_name: result.user_name})
        console.log("refresh call");
        
        return res.status(200).json({accessToken: newToken})
    })
}

module.exports = {
    authMe,
    refresh
}