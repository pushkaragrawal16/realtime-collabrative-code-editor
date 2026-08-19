import express from "express";
import http from "http";
import { Server } from "socket.io";
import Actions from "./Actions.js";
import path from "path";
import { fileURLToPath } from "url";
const app = express();
const filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(filename);

const buildPath = path.join(__dirname, "build");
const server = http.createServer(app);
app.use(express.static('build'));
app.use((req,res,next)=>{
  res.sendFile(path.join(buildPath,'index.html'));
})
const io = new Server(server
//   , 
//   {
//   cors: {
//     origin: "http://localhost:3000",
//     methods: ["GET", "POST"],
//   },
// }
);

const userSocketMap = {};

function getAllConnectedClients(roomId) {
  return Array.from(
    io.sockets.adapter.rooms.get(roomId) || []
  ).map((socketId) => ({
    socketId,
    username: userSocketMap[socketId],
  }));
}

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  socket.on(Actions.JOIN, ({ roomId, username }) => {
    if (!roomId || !username) {
      console.log("Invalid JOIN data:", { roomId, username });
      return;
    }

    userSocketMap[socket.id] = username;

    socket.join(roomId);

    const clients = getAllConnectedClients(roomId);

    clients.forEach(({ socketId }) => {
      io.to(socketId).emit(Actions.JOINED, {
        clients,
        username,
        socketId: socket.id,
      });
    });

    console.log("User joined:", username);
    console.log("Room:", roomId);
    console.log("Clients:", clients);
  });

  socket.on(Actions.CODE_CHANGE, ({ roomId, code }) => {
    console.log("CODE_CHANGE");
    console.log("Socket:", socket.id);
    console.log("Room:", roomId);
    console.log("Code:", code);

    socket.to(roomId).emit(Actions.CODE_UPDATE, {
      code,
    });
  });

  socket.on("disconnecting", () => {
    const rooms = [...socket.rooms];

    rooms.forEach((roomId) => {
      if (roomId !== socket.id) {
        socket.in(roomId).emit(Actions.DISCONNECTED, {
          socketId: socket.id,
          username: userSocketMap[socket.id],
        });
      }
    });

    delete userSocketMap[socket.id];
  });

  socket.on("disconnect", (reason) => {
    console.log("Socket disconnected:", socket.id);
    console.log("Reason:", reason);
  });
  socket.on(Actions.SYNC_CODE,({socketId,code})=>{
    io.to(socketId).emit(Actions.CODE_UPDATE,{code});
  })
});

const port = process.env.PORT || 5000;

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});