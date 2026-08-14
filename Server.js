import express from 'express';
import http from 'http'
import { Server } from 'socket.io';
import Actions from './Actions.js';
const app=express();
const server=http.createServer(app);
const io=new Server(server);
const userSocketMap={};
function getallconnectedClients(roomId){
    return Array.from(io.sockets.adapter.rooms.get(roomId) || []).map((socketid)=>{
       return {
        socketid,
        username:userSocketMap[socketid]
       }
    })
}
io.on('connection',(socket)=>{
socket.on(Actions.JOIN,({roomId,username})=>{
    userSocketMap[socket.id]=username;

    socket.join(roomId);
    const clients=getallconnectedClients(roomId);
    clients.forEach(({socketid})=>{
        io.to(socketid).emit(Actions.JOINED,{
            clients,
            username,
            socketId:socket.id
        })
    });
    console.log(clients);
});
console.log(socket.id);

});
const port=process.env.port || 5000;
server.listen(port,()=>{
    console.log(`Server is running on ${port}`);
});