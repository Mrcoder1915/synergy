const express = require("express")
const router = express.Router()
const userCont = require("../../Controller/userController")
const authenticated = require("../../middleware/authMiddleware")

router.get("/api/auth", authenticated, userCont.authMe)
router.get("/api/refresh",  userCont.refresh)

module.exports = router