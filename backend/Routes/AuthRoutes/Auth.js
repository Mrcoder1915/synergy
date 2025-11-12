const express = require("express")
const router = express.Router()

const {Login, Logout} = require("../../Controller/authController")

router.post("/api/Login", Login)
router.post("/api/Logout", Logout)

module.exports = router