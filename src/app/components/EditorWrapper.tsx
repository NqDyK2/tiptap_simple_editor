"use client"

import { useState } from "react"
import { Editor } from "@tiptap/react"
import TextEditor from "./TextEditor"
import TextEditorToolBar from "./TextEditorToolBar"

export default function EditorWrapper() {

  const [content, setContent] = useState("")
  const [editor, setEditor] = useState<Editor | null>(null)

  return (
    <div className="max-w-2xl mx-auto">

      <TextEditorToolBar editor={editor} />

      <TextEditor
        content={content}
        onChange={(html) => setContent(html)}
        onReady={(instance) => setEditor(instance)}
      />

      <div className="mt-6">
        <h3 className="font-bold">Preview HTML</h3>
        <pre className="bg-gray-100 p-3 rounded">{content}</pre>
      </div>

    </div>
  )
}