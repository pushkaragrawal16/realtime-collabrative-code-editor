import React, { useState } from "react";
import Client from "../components/Client.js";
import Editor from'../components/Editor.js';
const EditorPage = () => {
  const [clients, setClients] = useState([
    { socketid: 1, username: "Pushkar" },
    { socketid: 2, username: "Harsh" },
  ]);

  return (
    <div className="editor-container">

      <div className="editor-left-block">

        <div className="logo">
          {/* Add logo later */}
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
        <Editor/>
      </div>

    </div>
  );
};

export default EditorPage;