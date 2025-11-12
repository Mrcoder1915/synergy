const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const http = require("http")
const SocketIO = require("./socket/socket")

const authRoutes = require("./Routes/AuthRoutes/Auth")
const messRoutes = require("./Routes/messageRoutes/messages")
const userRoutes = require("./Routes/userRoutes/user")

const app = express()
app.use(cookieParser())
app.use(express.json())
app.use(cors({origin: ["http://localhost:5173"], credentials: true}))

app.use("/", authRoutes)
app.use("/", messRoutes)
app.use("/", userRoutes)

const server = http.createServer(app)
SocketIO(server)

server.listen(3000, () => {
    console.log("listening on port 3000");
})
