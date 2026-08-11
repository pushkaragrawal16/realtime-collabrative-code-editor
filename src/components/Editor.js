import React, { useEffect, useRef, useState } from 'react'
import { basicSetup } from "codemirror" 
import { EditorState } from "@codemirror/state"
import { EditorView, keymap } from "@codemirror/view"
import { defaultKeymap } from "@codemirror/commands"
import { dracula } from "@uiw/codemirror-theme-dracula"
import { javascript } from "@codemirror/lang-javascript" 

const Editor = () => {
  const [typedText, setTypedText] = useState("")
  const myBox = useRef(null)

  useEffect(() => {
    const setupData = EditorState.create({
      doc: typedText,
      extensions: [
        basicSetup, 
        keymap.of(defaultKeymap),
        dracula, 
        javascript({ jsx: true }), 

        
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
            overflow: "auto" 
          }
        }),

        EditorView.updateListener.of((changes) => {
          if (changes.docChanged) {
            setTypedText(changes.state.doc.toString())
          }
        })
      ]
    })

    const myEditor = new EditorView({
      state: setupData,
      parent: myBox.current
    })

    return () => {
      myEditor.destroy()
    }
  }, [])

  return (
    <div id="content-area" ref={myBox}></div>
  )
}

export default Editor