const connection = require( "../dbConnection/connection");

const findConversationId = async (conversationID, userID) => {
    const checkConversationId = `SELECT conversationID FROM conversation_participant WHERE conversationID = ? AND userID = ?`
    const result = await connection(checkConversationId, [conversationID, userID])

    return result.length > 0
} 

const insertMessage = async (conversationID, message, user_id , type, mime_type) => {
    const insertMessage = `INSERT INTO messages (conversationID, message, user_id, type, mime_type) VALUES (?,?,?,?,?)`
    const result = await connection(insertMessage, [conversationID, message, user_id, type, mime_type])
    console.log("res: ",result);

    const [insertedMessage] = await connection(
            `SELECT message_id, message, user_id, type, Date
            FROM messages WHERE message_id = ?`,
  [result.insertId]
)
    
    return {success: true, Date: insertedMessage.Date}
}

const getMessagesByType = async (type, user_id, conversationID, limit, offset) => {
    const sql = `SELECT m.type, m.message, m.Date
                 FROM conversation_participant cp
                 JOIN messages m
                 ON m.conversationID = cp.conversationID
                 WHERE m.type = ?
                 AND cp.userID = ?
                 AND cp.conversationID = ?
                 LIMIT ?
                 OFFSET ?
    `
    const result = await connection(sql, [type, user_id, conversationID, limit, offset])

    return {success: true, result}
}

module.exports = {
    findConversationId,
    insertMessage,
    getMessagesByType
}