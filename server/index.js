import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";

const app = express();
const http = createServer(app);
const io = new Server(http, {
    cors: { origin: "http://localhost:5173" },
});

io.on("connection", (socket) => {
    console.log("Conectado:", socket.id);
});

http.listen(3000, () => console.log("Puerto 3000"));
