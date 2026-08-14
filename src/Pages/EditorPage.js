import React, { useState, useRef, useEffect } from "react";
import Client from "../components/Client.js";
import Editor from "../components/Editor.js";
import { initsocket } from "../socket.js";
import Actions from "../Actions.js";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import toast from "react-hot-toast";

const EditorPage = ({ roomID }) => {
  const [clients, setClients] = useState([]);
  const socketRef = useRef(null);

  const location = useLocation();
  const reactNavigator = useNavigate();

  useEffect(() => {
    const socket = initsocket();

    socketRef.current = socket;

    const handleError = (err) => {
      console.log("socket error", err);
      toast.error("Socket connection failed, please try again later");
      reactNavigator("/");
    };

    socket.on("connect_error", handleError);
    socket.on("connect_failed", handleError);

    socket.emit(Actions.JOIN, {
      roomId: roomID,
      username: location.state?.username,
    });

    socket.on(
      Actions.JOINED,
      ({ clients, username, socketId }) => {
        if (username !== location.state?.username) {
          toast.success(`${username} joined Successfully`);
        }

        setClients(clients);
      }
    );

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, []);

  if (!location.state) {
    return <Navigate to="/" />;
  }

  return (
    <div className="editor-container">

      <div className="editor-left-block">

        <div className="logo">
        </div>

        <h3>Connected</h3>

        <div className="clientlist">
          {clients.map((client) => (
            <Client
              key={client.socketid}
              username={client.username}
            />
          ))}
        </div>

        <div className="editor-buttons">
          <button className="copy-btn">
            Copy Room ID
          </button>

          <button className="leave-btn">
            Leave Room
          </button>
        </div>

      </div>

      <div className="editor-right-block">
        <Editor />
      </div>

    </div>
  );
};

export default EditorPage;