import React, { useEffect, useRef } from "react";
import { basicSetup } from "codemirror";
import { EditorState, Annotation } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { defaultKeymap } from "@codemirror/commands";
import { dracula } from "@uiw/codemirror-theme-dracula";
import { javascript } from "@codemirror/lang-javascript";
import Actions from "../Actions.js";

const remoteUpdate = Annotation.define();

const Editor = ({ socket, roomId,OnCodeChange }) => {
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

        dracula,

        javascript({
          jsx: true,
        }),

        EditorView.theme({
          "&": {
            minHeight: "calc(100vh - 20px)",
            fontSize: "20px",
            lineHeight: "1.6",
          },

          ".cm-content": {
            paddingTop: "20px",
          },

          ".cm-scroller": {
            overflow: "auto",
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
  }, [socket, roomId]);

  return (
    <div
      id="content-area"
      ref={myBox}
    />
  );
};

export default Editor;