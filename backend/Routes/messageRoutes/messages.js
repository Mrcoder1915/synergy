const express = require("express")
const router = express.Router()
const messageCont = require("../../Controller/messagesController")
const authenticated = require("../../middleware/authMiddleware")

router.post("/api/insertMessage", authenticated,  messageCont.insertMessage)
router.post("/api/createConversation", authenticated,  messageCont.createConversation)
router.get("/api/getConversation",  authenticated,  messageCont.getConversation)
router.get("/api/getMessage", authenticated, messageCont.getMessages)
router.get("/api/findUser", authenticated,  messageCont.findUser)
router.get("/api/getImages", authenticated,  messageCont.getImages)
router.get("/api/getFiles", authenticated,  messageCont.getFiles)
router.get("/api/getLinks", authenticated,  messageCont.getLinks)

module.exports = router