"use client";
import { useState } from "react";
import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import type { Editor } from "@tiptap/react";

export default function Home() {
  const [editor, setEditor] = useState<Editor | null>(null)

  return (
    <div style={{ padding: 40 }} className="border w-400 mx-auto">
      <SimpleEditor
        onReady={(instance) => {
          setEditor(instance)
          console.log("Editor ready", instance)
        }}
      />

      <div className="mt-4">
        <button
          onClick={() => {
            if (editor) {
              alert(editor.getHTML())
            }
          }}
          className="px-4 py-2 bg-slate-700 text-white rounded"
        >
          Get HTML from Home
        </button>
      </div>
    </div>
  )
}
