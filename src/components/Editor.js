import React, { useEffect, useRef } from "react";
import { basicSetup } from "codemirror";
import { EditorState, Annotation } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { defaultKeymap } from "@codemirror/commands";
import { javascript } from "@codemirror/lang-javascript";
import Actions from "../Actions.js";

const remoteUpdate = Annotation.define();

const Editor = ({ socket, roomId, OnCodeChange }) => {
  const myBox = useRef(null);

  useEffect(() => {
    if (!socket) {
      return;
    }

    const setupData = EditorState.create({
      doc: "",

      extensions: [
        basicSetup,

        keymap.of(defaultKeymap),

        javascript({
          jsx: true,
        }),

        // Custom light theme
        EditorView.theme({
          "&": {
            height: "100vh",
            fontSize: "16px",
            backgroundColor: "#ffffff",
            color: "#1f2937",
          },

          ".cm-content": {
            paddingTop: "20px",
            paddingLeft: "10px",
            paddingBottom: "40px",
            caretColor: "#2563eb",
          },

          ".cm-line": {
            paddingLeft: "5px",
          },

          ".cm-gutters": {
            backgroundColor: "#f8fafc",
            color: "#94a3b8",
            border: "none",
            borderRight: "1px solid #e5e7eb",
          },

          ".cm-activeLine": {
            backgroundColor: "#f8fafc",
          },

          ".cm-activeLineGutter": {
            backgroundColor: "#eef2ff",
            color: "#2563eb",
          },

          ".cm-selectionBackground": {
            backgroundColor: "#dbeafe !important",
          },

          ".cm-scroller": {
            overflow: "auto",
          },

          ".cm-cursor": {
            borderLeftColor: "#2563eb",
            borderLeftWidth: "2px",
          },
        }),

        EditorView.updateListener.of((update) => {
          if (!update.docChanged) {
            return;
          }

          const isRemoteUpdate = update.transactions.some(
            (transaction) => transaction.annotation(remoteUpdate)
          );

          if (isRemoteUpdate) {
            return;
          }

          const code = update.state.doc.toString();

          OnCodeChange(code);

          console.log("Sending code:", code);

          socket.emit(Actions.CODE_CHANGE, {
            roomId: roomId,
            code: code,
          });
        }),
      ],
    });

    const myEditor = new EditorView({
      state: setupData,
      parent: myBox.current,
    });

    const handleCodeUpdate = ({ code }) => {
      console.log("Received code:", code);

      myEditor.dispatch({
        changes: {
          from: 0,
          to: myEditor.state.doc.length,
          insert: code,
        },
        annotations: remoteUpdate.of(true),
      });
    };

    socket.on(Actions.CODE_UPDATE, handleCodeUpdate);

    return () => {
      socket.off(Actions.CODE_UPDATE, handleCodeUpdate);
      myEditor.destroy();
    };
  }, [socket, roomId, OnCodeChange]);

  return (
    <div
      id="content-area"
      ref={myBox}
      style={{
        width: "100%",
        height: "100vh",
      }}
    />
  );
};

export default Editor;