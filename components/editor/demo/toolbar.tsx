import { useRef, useState, type CSSProperties } from "react";
import { Button } from "react-kui";
import { KEditor, type KEditorHandle, type KEditorProps } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const toolbar: KEditorProps["toolbar"] = [
  "undo",
  "redo",
  "bold",
  "italic",
  "underline",
  "strike",
  "heading1",
  "heading2",
  "blockquote",
  "bulletList",
  "orderedList",
  "link",
  "unlink",
  "clearFormat",
  "fullscreen",
];

const rootStyle: CSSProperties = { display: "grid", gap: 12 };
const actionsStyle: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 };
const outputStyle: CSSProperties = {
  margin: 0,
  padding: "10px 12px",
  maxHeight: 220,
  overflow: "auto",
  border: "1px solid var(--kui-color-border, #e5e6eb)",
  borderRadius: 6,
  background: "var(--kui-color-bg-component, #f7f8fa)",
  color: "var(--kui-color-text-secondary, #666)",
  fontSize: 12,
  lineHeight: 1.6,
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
};

export default function App() {
  const [html, setHtml] = useState(
    "<p>这是一个<strong>自定义工具栏</strong>的示例，只保留常用排版按钮。</p>",
  );
  const [json, setJson] = useState("");
  const editorRef = useRef<KEditorHandle>(null);

  const focusEnd = () => {
    editorRef.current?.focus("end");
  };
  const appendSignature = () => {
    editorRef.current?.editor?.chain().focus("end").insertContent("<p>—— 来自 KEditor</p>").run();
  };
  const showJson = () => {
    setJson(JSON.stringify(editorRef.current?.getJSON() ?? {}, null, 2));
  };
  const reset = () => {
    editorRef.current?.setContent("<p>内容已重置。</p>");
    setJson("");
  };
  const clear = () => {
    editorRef.current?.clear();
    setJson("");
  };

  return (
    <div style={rootStyle}>
      <KEditor
        ref={editorRef}
        value={html}
        onChange={(value) => setHtml(value as string)}
        toolbar={toolbar}
        maxLength={300}
        placeholder="自定义工具栏示例，最多 300 字…"
      />
      <div style={actionsStyle}>
        <Button size="small" onClick={focusEnd}>
          聚焦到末尾
        </Button>
        <Button size="small" onClick={appendSignature}>
          追加签名
        </Button>
        <Button size="small" onClick={showJson}>
          读取 JSON
        </Button>
        <Button size="small" onClick={reset}>
          重置
        </Button>
        <Button size="small" onClick={clear}>
          清空
        </Button>
      </div>
      {json && <pre style={outputStyle}>{json}</pre>}
    </div>
  );
}
