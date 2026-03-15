"use client"

import { useEditor, EditorContent, Editor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { useEffect } from "react"

type Props = {
  content?: string
  onChange?: (html: string) => void
  onReady?: (editor: Editor) => void
}

export default function TextEditor({
  content = "",
  onChange,
  onReady
}: Props) {

  const editor = useEditor({
    extensions: [StarterKit],
    content,
    immediatelyRender: false,

    editorProps: {
      attributes: {
        class: "min-h-[200px] border rounded-md p-3 focus:outline-none"
      }
    },

    onUpdate({ editor }) {
      const html = editor.getHTML()
      onChange?.(html)
    }
  })

  useEffect(() => {
    if (editor) {
      onReady?.(editor)
    }
  }, [editor])

  useEffect(() => {
    if (editor && content) {
      editor.commands.setContent(content)
    }
  }, [content, editor])

  if (!editor) return null

  return <EditorContent editor={editor} />
}