const connection = require("../dbConnection/connection")
const  messageModel  = require("../Model/messageModel")
const cloudinary = require("../lib/Cloudinary/config")
const multer = require("multer")
const fs = require("fs")
const { type } = require("os")

const createConversation = async (req, res) => {
  const { reciever_id } = req.body
  console.log('recieverID: ', reciever_id)

  await new Promise(r => setTimeout(r, 2000))
  const user = req.user
  try {
    const findUserConv = `
                          SELECT cp.conversationID, m.message
                          FROM conversation_participant cp
                          LEFT JOIN messages m
                          ON m.conversationID = (
                            SELECT conversationID
                            FROM messages m2
                            WHERE m2.conversationID = cp.conversationID
                            LIMIT 1
                          )
                          WHERE cp.userID IN (?, ?)
                          GROUP BY cp.conversationID
                          HAVING COUNT(DISTINCT cp.userID) = 2
                         `
    const findUserConvResult = await connection(findUserConv, [
      reciever_id,
      user.user_Id
    ])
    
    const findReciver = `SELECT first_name, last_name FROM user WHERE user_id = ?`
    const findReciverResult = await connection(findReciver, [reciever_id])
    console.log('reciever: ', findReciverResult)

    const conversationID = findUserConvResult[0]?.conversationID
const mysqlDateTime = new Date().toISOString().slice(0, 19).replace('T', ' ');
        const tempConversation = {
      conversationID: conversationID,
      message: findUserConvResult[0]?.message,
      isFile: 0,
      sender_id: "",
      sender_name: "",
      participantID: "",
      Date:mysqlDateTime,
      receiver_id: "",
      receiver_name: findReciverResult[0]?.first_name + " " + findReciverResult[0]?.last_name,
      temporary: true
    }
    console.log("Messages: ", findUserConvResult[0]?.message);
    
    if (findUserConvResult.length > 0) {
      const conversationIdExist = await messageModel.findConversationId(
        conversationID,
        user.user_Id
      )
      if (conversationIdExist) {
        if(findUserConvResult[0].message){
          return res.status(200).json({ sucess: true, conversationID})
        }
        return res.status(200).json({ sucess: true, conversationID, reciever: findReciverResult[0], tempConversation })
      }
      return res
        .status(401)
        .json({ sucess: false, message: 'invalid conversation id' })
    }

    const firstQuery = `INSERT INTO conversation (groupTitle, isGroup) VALUES (?,?)`
    const conversationResult = await connection(firstQuery, [null, false])
    const conversationId = conversationResult.insertId

    const userIds = [
      [user.user_Id, conversationId],
      [reciever_id, conversationId]
    ]
    const secondQuery = `INSERT INTO conversation_participant (userID, conversationID) VALUES ?`
    await connection(secondQuery, [userIds])

    res
      .status(201)
      .json({
        success: true,
        message: 'conversation created',
        conversationID: conversationId,
        reciever: findReciverResult[0],
        tempConversation
      })
  } catch (error) {
    console.error(error)
    res.status(500).json({ success: false, message: 'Internal Server Error' })
  }
}


const upload = multer({ dest: 'Uploads' })
const insertMessage = async (req, res) => {
  upload.single('file')(req, res, async err => {
    if (err) return res.status(400).json({ success: false, message: err.message })

    const { message, conversationID } = req.body
    const user = req.user
    let Msq = []
    let fileUpload

    await new Promise(r => setTimeout(r, 2000))
    try {
      if (!conversationID ) {
        return res
          .status(404)
          .json({ sucess: false, message: 'invalid conversation id' })
      }

      const conversationIdExist = await messageModel.findConversationId(
        conversationID,
        user.user_Id
      )

      if (conversationIdExist) {
        if (message) {
          const result = await messageModel.insertMessage(
            conversationID,
            message,
            user.user_Id,
            null,
            null
          )

          const sendMessage = {
            user_Id: user.user_Id,
            message,
            conversationID,
            Date: result.Date,
            type: null,
            mime_type: null
          }
          
          Msq.push(sendMessage)
        }

        if (req.file) {
          fileUpload = await cloudinary.uploader.upload(req.file.path, {
            folder: 'Messages'
          })
          console.log("fileUpload: ", fileUpload);
          
          const result = await messageModel.insertMessage(
            conversationID,
            fileUpload.secure_url,
            user.user_Id,
            fileUpload.resource_type,
            fileUpload.resource_type + "/" + fileUpload.format,

          )

          const sendFile = {
            user_Id: user.user_Id,
            message: fileUpload.secure_url,
            conversationID,
            Date: result.Date,
            type: fileUpload.resource_type,
            mime_type: fileUpload.resource_type + "/" + fileUpload.format,
          }

          Msq.push(sendFile)
        }

        console.log('Msg: ', Msq)

        return res.status(201).json({
          sucess: true,
          data: Msq
        })
      }
      return res
        .status(404)
        .json({ sucess: false, message: 'invalid conversation id' })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Internal Server Error' })
    } finally {
      if (req.file?.path && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path)
      }
    }
  })
}


const getConversation = async (req,res) => {
    const user_id = req.user

    await new Promise(r => setTimeout(r, 2000));
    try {
             
        const conversationQuery = `SELECT 
                                        c.conversationID,
                                        m.message,
                                        m.type,
                                        m.user_id AS sender_id,
                                        u_sender.user_name AS sender_name,
                                        p.participantID,
                                        m.Date,
                                        u_receiver.user_id AS receiver_id,
                                        u_receiver.user_name AS receiver_name
                                   FROM conversation c
                                   JOIN conversation_participant p
                                        ON p.conversationID = c.conversationID
                                   JOIN messages m
                                        ON m.message_id = (
                                            SELECT m2.message_id
                                            FROM messages m2
                                            WHERE m2.conversationID = c.conversationID
                                            ORDER BY m2.Date DESC
                                            LIMIT 1
                                        )
                                    JOIN user u_sender
                                        ON u_sender.user_id = m.user_id
                                    JOIN conversation_participant p2
                                        ON p2.conversationID = c.conversationID 
                                    AND p2.userID != p.userID
                                    JOIN user u_receiver
                                        ON u_receiver.user_id = p2.userID
                                    WHERE p.userID = ?
                                    ORDER BY m.Date DESC;
                                `
        const result = await connection(conversationQuery,[user_id.user_Id])

        if(!result || result.length === 0)  return res.status(404).json({ success: false, message: "Conversation Not Found" })

        return res.status(200).json(result)
    } catch (error) {
         console.error(error)
         res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

const getMessages = async (req, res) => {
  const { conversationID } = req.query
  const user = req.user
  await new Promise(r => setTimeout(r, 2000))
  try {
    if (!conversationID) {
      return res.status(401).json({ message: 'Conversation ID is required' })
    }

    const conversationExist = await messageModel.findConversationId(
      conversationID,
      user.user_Id
    )

    if(!conversationExist){
      return res.status(404).json({sucess: false, message: 'Conversation not found' })
    }

    const messagesQuery = `SELECT p.conversationID, m.message, m.Date, m.user_Id, m.message_id , m.type, r.first_name
                           FROM conversation_participant p
                           LEFT JOIN messages m
                           ON p.conversationID = m.conversationID
                           JOIN conversation_participant rp
                           ON rp.conversationID = p.conversationID AND rp.userID != p.userID
                           JOIN user r
                           ON r.user_id = rp.userID
                           WHERE p.conversationID = ? AND p.userID = ? ORDER BY m.Date`
    const messagesQueryResult = await connection(messagesQuery, [
      conversationID,
      user.user_Id
    ])

    if (!messagesQueryResult || messagesQueryResult.length === 0) {
      return res
        .status(404)
        .json({ sucess: false, message: 'message not found' })
    }

    return res.status(201).json(messagesQueryResult)
  } catch (error) {
    console.error(error)
    return res
      .status(500)
      .json({ success: false, message: 'Internal Server Error' })
  }
}


const findUser = async (req, res) => {
    let { search, offset, limit } = req.query
    const user = req.user
    
    offset = parseInt(offset)
    limit = parseInt(limit)
    
    try {
    const query = `SELECT
                     first_name, last_name, user_Id
                   FROM
                     user
                   WHERE
                     first_name
                   LIKE ? AND user_Id != ? ORDER BY first_name LIMIT ? OFFSET ? `
    const result = await connection(query, [`%${search}%`, user.user_Id, limit, offset])

    if(result.length == 0) return res.status(404).json({message: "USer not found"})

    res.status(200).json(result)
    } catch (error) {
        return res.status(500).json({sucess: false, message: "Internal Server Error"})
    }
}

const getImages = async (req,res) => {
  let { conversationID, limit, offset } = req.query
  limit = Number(limit)
  offset = Number(offset)
  const user = req.user
  console.log( conversationID, limit, offset);
  
  try {
      const data = await messageModel.getMessagesByType("image", user.user_Id, conversationID, limit, offset)
      console.log("data: ", data);
      
      if(data.result.length == 0) return res.status(404).json({success: false, message: "message not found"})

      return res.status(200).json({success: true, data: data.result})
  } catch (error) { 
    return res.status(500).json({sucess: false, message: "Internal Server Error"})
  }
}
const getFiles = async (req,res) => {
  const { conversationID, limit, offset } = req.query
  const user = req.user
  console.log(type, conversationID, limit, offset);
  
  try {
      const data = await messageModel.getMessagesByType("file", user.user_Id, conversationID, limit, offset)
      console.log("data: ", data);
      
      if(data.result.length == 0) return res.status(404).json({success: false, message: "message not found"})

      return res.status(200).json({success: true, data: data.result})
  } catch (error) { 
    return res.status(500).json({sucess: false, message: "Internal Server Error"})
  }
}
const getLinks = async (req,res) => {
  const { conversationID, limit, offset } = req.query
  const user = req.user
  console.log(type, conversationID, limit, offset);
  
  try {
      const data = await messageModel.getMessagesByType("link", user.user_Id, conversationID, limit, offset)
      console.log("data: ", data);
      
      if(data.result.length == 0) return res.status(404).json({success: false, message: "message not found"})

      return res.status(200).json({success: true, data: data.result})
  } catch (error) { 
    return res.status(500).json({sucess: false, message: "Internal Server Error"})
  }
}

module.exports = {
    getConversation,
    insertMessage,
    getMessages,
    createConversation,
    findUser,
    getImages,
    getFiles,
    getLinks
} 