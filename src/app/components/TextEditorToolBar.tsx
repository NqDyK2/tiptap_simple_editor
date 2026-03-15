"use client"

import { Editor } from "@tiptap/react"

type Props = {
  editor: Editor | null
}

export default function TextEditorToolBar({ editor }: Props) {
  if (!editor) return null

  return (
    <div className="flex gap-2 mb-2 border p-2 rounded bg-gray-50">
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className="px-2 py-1 border rounded"
      >
        Bold
      </button>

      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className="px-2 py-1 border rounded"
      >
        Italic
      </button>

      <button
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        }
        className="px-2 py-1 border rounded"
      >
        H2
      </button>

      <button
        onClick={() =>
          editor.chain().focus().toggleBulletList().run()
        }
        className="px-2 py-1 border rounded"
      >
        List
      </button>
    </div>
  )
}