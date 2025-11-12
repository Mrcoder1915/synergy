const connection = require("../dbConnection/connection")
const userSocketID = {}

const SocketIO = async (server) => {
    const {Server} = require("socket.io")
    const io = new Server(server,{
        cors: {
            origin: ["http://localhost:5173"]
        }
    })
    
    io.on("connect", (socket) => {
        
        socket.on("send-message" , (data) => {
            socket.to(data.to).emit("send-message", data)
            console.log(data);
        })
    })
}

module.exports = SocketIO