const connection = require("../dbConnection/connection")
const token = require("../lib/generateToken/Tokens")

const Login = async (req, res) => {
    const {email, password} = req.body
    await new Promise(r => setTimeout(r, 2000));
    try {
         if(!email || !password) return res.status(404).json("invalid Email or password f")

        const query = `SELECT Password, user_Id, user_name FROM user WHERE Email = ? `
        const results = await connection(query, [email])
        
        const result = results[0]
        console.log("Loginresult: ", result);
        
        if(results.length === 0) return res.status(404).json("no user Found")

        if(result.Password != password) return res.status(400).json("invalid Email or password")
        
        const accessToken = token.generateAccessToken({user_name: result.user_name, user_Id: result.user_Id})
        const refreshToken = token.generateRefreshToken({user_name: result.user_name, user_Id: result.user_Id})

        res.cookie("refreshToken", refreshToken, {httpOnly: true , secure: true, sameSite: "strict", maxAge: 7 * 24 * 60 * 60 * 1000})
        res.status(200).json({
            accessToken,
            user: {
                user_Id : result.user_Id,
                user_name: result.user_name
            }
        })
        
    } catch (error) {
        res.status(500).json("internal server Error: ", error)
        console.log(error);
        
    }
   
}

const Logout =async (req, res) => {
    await new Promise(r => setTimeout(r, 2000));
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/",
    })
    res.clearCookie("accessToken", {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/",
    })
    return res.status(200).json("Logout success")
}

module.exports = {
    Login,
    Logout
}