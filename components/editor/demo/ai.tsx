import { useRef, useState, type CSSProperties } from "react";
import { Button } from "react-kui";
import { KEditor, type KEditorHandle, type KEditorProps } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const initialHtml =
  "<p>选中这段文字再点击 AI 写作，生成结果会替换当前选区。</p><p>如果不选中任何文字，AI 会根据光标前后的上下文在光标处续写。</p>";

const ai: NonNullable<KEditorProps["ai"]> = {
  prompt: "请润色这段文字",
  write: async (request) => {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(resolve, 900);
      request.signal.addEventListener(
        "abort",
        () => {
          clearTimeout(timer);
          reject(new Error("生成已取消"));
        },
        { once: true },
      );
    });
    if (request.prompt.includes("error")) {
      throw new Error("模拟生成失败");
    }
    if (request.selection.trim()) {
      return `${request.prompt}：${request.selection.trim()}`;
    }
    const context = request.before.slice(-24) || "空白文档";
    return `${request.prompt}：\n承接上文「${context}」生成的新段落。`;
  },
};

const rootStyle: CSSProperties = { display: "grid", gap: 12 };
const actionsStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: 8,
};
const tipStyle = {
  color: "var(--kui-color-text-secondary, #666)",
  fontSize: 12,
  lineHeight: 1.6,
} as CSSProperties;
const detailsStyle: CSSProperties = { fontSize: 13 };
const summaryStyle: CSSProperties = {
  cursor: "pointer",
  color: "var(--kui-color-primary, #165dff)",
  marginBottom: 8,
};
const outputStyle: CSSProperties = {
  margin: 0,
  padding: "10px 12px",
  maxHeight: 200,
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
  const [html, setHtml] = useState(initialHtml);
  const editorRef = useRef<KEditorHandle>(null);

  return (
    <div style={rootStyle}>
      <KEditor
        ref={editorRef}
        value={html}
        onChange={(value) => setHtml(value as string)}
        ai={ai}
        placeholder="选中文字后点击工具栏的 AI 写作，或取消选区让 AI 按前文续写…"
      />
      <div style={actionsStyle}>
        <Button size="small" onClick={() => editorRef.current?.setContent(initialHtml)}>
          恢复示例内容
        </Button>
        <span style={tipStyle}>
          点击工具栏「AI 写作」打开面板；要求中包含 error 会模拟生成失败；生成中可点击「取消」中断请求。
        </span>
      </div>
      <details style={detailsStyle}>
        <summary style={summaryStyle}>查看当前 HTML</summary>
        <pre style={outputStyle}>{html}</pre>
      </details>
    </div>
  );
}
