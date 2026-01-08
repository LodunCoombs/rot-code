import React, { useRef, useEffect } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import type { editor } from "monaco-editor";
import { initVimMode } from "monaco-vim";
import { useStore } from "../store/useStore";

interface CodeEditorProps {
  initialCode?: string;
  onChange?: (value: string | undefined) => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  initialCode = "// Write your code here...",
  onChange,
}) => {
  const { isVimMode, fontSize } = useStore();
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const [isEditorReady, setIsEditorReady] = React.useState(false);
  const vimModeRef = useRef<{ dispose(): void } | null>(null);
  const statusNodeRef = useRef<HTMLDivElement>(null);

  const handleEditorDidMount: OnMount = (editor) => {
    editorRef.current = editor;
    setIsEditorReady(true);

    // Configure editor
    editor.updateOptions({
      fontFamily: "'Fira Code', 'Consolas', monospace",
      fontSize: fontSize,
      minimap: { enabled: false },
      scrollBeyondLastLine: false,
      automaticLayout: true,
      wordWrap: "on",
      theme: "vs-dark",
    });
  };

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.updateOptions({ fontSize });
    }
  }, [fontSize]);

  useEffect(() => {
    if (!editorRef.current || !statusNodeRef.current || !isEditorReady) return;

    if (isVimMode) {
      if (!vimModeRef.current) {
        const vim = initVimMode(editorRef.current, statusNodeRef.current);
        vimModeRef.current = vim;
      }
    } else {
      if (vimModeRef.current) {
        vimModeRef.current.dispose();
        vimModeRef.current = null;
      }
    }

    return () => {
      if (vimModeRef.current) {
        vimModeRef.current.dispose();
        vimModeRef.current = null;
      }
    };
  }, [isVimMode, isEditorReady]);

  useEffect(() => {
    if (editorRef.current && initialCode !== undefined) {
      if (editorRef.current.getValue() !== initialCode) {
        editorRef.current.setValue(initialCode);
      }
    }
  }, [initialCode]);

  return (
    <div className="flex flex-col h-full relative group">
      <Editor
        height="100%"
        defaultLanguage="typescript"
        value={initialCode}
        onMount={handleEditorDidMount}
        onChange={onChange}
        theme="vs-dark"
        options={{
          padding: { top: 16 },
        }}
      />

      {/* Vim Status Bar */}
      <div
        ref={statusNodeRef}
        className={`bg-[#007acc] text-white text-xs font-mono px-2 py-1 absolute bottom-0 left-0 right-0 z-10 ${
          isVimMode ? "block" : "hidden"
        }`}
      />
    </div>
  );
};
