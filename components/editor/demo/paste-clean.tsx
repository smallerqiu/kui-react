import { useRef, useState, type CSSProperties } from "react";
import { Button, Checkbox } from "react-kui";
import { KEditor, type KEditorHandle } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const dirtyHtml =
  '<div style="font-family: Arial"><span style="color: rgb(255, 0, 0); font-size: 20px">外部复制的内容：</span><b style="font-weight: 700">加粗文字</b> <i>斜体</i> <a href="javascript:alert(1)" onclick="alert(2)">危险链接</a> <a href="https://k-ui.cn" target="_blank">安全链接</a><img src="/favicon.png" alt="favicon" onerror="alert(3)"><img src="data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=" alt="bad"><script>alert(1)</script></div>';
const cleanHtml = "<p>这是一段<strong>正常 HTML</strong>，会被完整保留。</p>";

const rootStyle: CSSProperties = { display: "grid", gap: 12 };
const actionsStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: 8,
};
const tipStyle: CSSProperties = {
  color: "var(--kui-color-text-secondary, #666)",
  fontSize: 12,
  lineHeight: 1.6,
};
const outputStyle: CSSProperties = {
  margin: 0,
  padding: "10px 12px",
  maxHeight: 180,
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
  const [enabled, setEnabled] = useState(true);
  const [html, setHtml] = useState("<p></p>");
  const editorRef = useRef<KEditorHandle>(null);

  const dispatchPaste = (content: string) => {
    const editor = editorRef.current?.editor;
    if (!editor) return;
    editor.commands.focus();
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", {
      value: {
        types: ["text/html"],
        files: [],
        getData: (type: string) => (type === "text/html" ? content : ""),
      },
    });
    editor.view.dom.dispatchEvent(event);
  };

  return (
    <div style={rootStyle}>
      <div style={actionsStyle}>
        <Checkbox checked={enabled} onChange={({ checked }) => setEnabled(checked)}>
          启用粘贴清洗
        </Checkbox>
        <Button size="small" onClick={() => dispatchPaste(dirtyHtml)}>
          模拟粘贴外部脏 HTML
        </Button>
        <Button size="small" onClick={() => dispatchPaste(cleanHtml)}>
          模拟粘贴普通 HTML
        </Button>
        <Button size="small" onClick={() => editorRef.current?.clear()}>
          清空
        </Button>
      </div>
      <KEditor
        key={String(enabled)}
        ref={editorRef}
        value={html}
        onChange={(value) => setHtml(value as string)}
        pasteClean={enabled}
        placeholder="点击上方按钮模拟粘贴，或直接从网页复制内容粘贴到这里…"
      />
      <span style={tipStyle}>
        脏 HTML 包含 script、javascript: 链接、data: 图片、内联颜色与 font-weight
        样式；开启清洗后会丢弃 script 与危险链接、把样式转成 strong / em / u 等标记并提升图片为独立块。
      </span>
      <pre style={outputStyle}>{html}</pre>
    </div>
  );
}
