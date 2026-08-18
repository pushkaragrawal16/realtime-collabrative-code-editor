import React, { useState, useEffect, useRef } from "react";
import Client from "../components/Client.js";
import Editor from "../components/Editor.js";
import { initsocket } from "../socket.js";
import Actions from "../Actions.js";
import {
  useLocation,
  useNavigate,
  Navigate,
  useParams
} from "react-router-dom";
import toast from "react-hot-toast";

const EditorPage = () => {

  const [Clients, setClients] = useState([]);
  const [socket, setSocket] = useState(null);
    const coderef=useRef(null);
  const location = useLocation();
  const { roomId} = useParams();
  const reactNavigator = useNavigate();

  useEffect(() => {

    const socket = initsocket();

    setSocket(socket);

    const handleError = (err) => {
      console.log("socket error", err);
      toast.error("Socket connection failed, please try again later");
      reactNavigator("/");
    };

    const handleJoined = ({ clients, username,socketId }) => {

      if (username !== location.state?.username) {
        toast.success(`${username} joined Successfully`);
         socket.emit(Actions.SYNC_CODE,{
        code:coderef.current,
        socketId
      })
      
      }
     
      setClients(clients);
    };

    const handleDisconnected = ({ socketId, username }) => {

      toast.success(`${username} is disconnected`);

      setClients((prev) => {
        return prev.filter(
          (client) => client.socketId !== socketId
        );
      });
    };

    socket.on("connect_error", handleError);
    socket.on("connect_failed", handleError);

    socket.on(Actions.JOINED, handleJoined);
    socket.on(Actions.DISCONNECTED, handleDisconnected);

    socket.emit(Actions.JOIN, {
      roomId: roomId,
      username: location.state?.username,
    });

    return () => {

      socket.off("connect_error", handleError);
      socket.off("connect_failed", handleError);
      socket.off(Actions.JOINED, handleJoined);
      socket.off(Actions.DISCONNECTED, handleDisconnected);

      socket.disconnect();

      setSocket(null);
    };

  }, []);

  if (!location.state) {
    return <Navigate to="/" />;
  }
 async  function copyroomid(){
  try{
await navigator.clipboard.writeText(roomId);
toast.success('Copied RoomId');
  }catch(err){
    toast.error('Failed to Copy');
  }

}
async function leaveroom(){
  reactNavigator('/');
  }

  return (
    <div className="editor-container">

      <div className="editor-left-block">

        <div className="logo"></div>

        <h3>Connected</h3>

        <div className="clientlist">

          {Clients.map((client) => (
            <Client
              key={client.socketId}
              username={client.username}
            />
          ))}

        </div>

        <div className="editor-buttons">

          <button className="copy-btn" onClick={copyroomid}>
            Copy Room ID
          </button>

          <button className="leave-btn" onClick={leaveroom}>
            Leave Room
          </button>

        </div>

      </div>

      <div className="editor-right-block">

        {socket && (
          <Editor
            socket={socket}
            roomId={roomId}
            OnCodeChange={(code)=>{
              coderef.current=code
            }}
          />
        )}

      </div>

    </div>
  );
};

export default EditorPage;