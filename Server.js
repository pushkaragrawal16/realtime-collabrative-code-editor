import express from 'express';
import http from 'http'
import { Server } from 'socket.io';
const app=express();
const server=http.createServer(app);
const io=new Server(server);
io.on('connection',(socket)=>{
console.log(`socket.id`,socket.id);
});
const port=process.env.port || 5000;
server.listen(port,()=>{
    console.log(`Server is running on ${port}`);
});