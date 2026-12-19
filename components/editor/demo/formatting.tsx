import { useRef, useState, type CSSProperties } from "react";
import { Button } from "react-kui";
import { KEditor, type KEditorHandle } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const initialHtml =
  '<h2>排版增强示例</h2><p>选中文字后点击工具栏的<strong>文字颜色</strong>或<strong>背景颜色</strong>按钮打开调色板，再点色块即可应用；「默认」可清除颜色。</p><ul><li><p>任务列表：点击工具栏的清单按钮，勾选左侧复选框</p></li><li><p>缩进与对齐：光标放在段落或列表项中，点击对齐 / 缩进按钮</p></li><li><p>分割线：在段末点击分割线按钮</p></li></ul><p>试着选中这段文字，改成红色文字或黄色背景。</p>';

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
        placeholder="试试文字颜色、背景色、对齐、缩进、任务列表与分割线…"
      />
      <div style={actionsStyle}>
        <Button size="small" onClick={() => editorRef.current?.setContent(initialHtml)}>
          恢复示例内容
        </Button>
        <span style={tipStyle}>
          选中文字点击「文字颜色 / 背景颜色」打开调色板；工具栏还包含对齐、缩进、任务列表与分割线。
        </span>
      </div>
      <details style={detailsStyle}>
        <summary style={summaryStyle}>查看当前 HTML</summary>
        <pre style={outputStyle}>{html}</pre>
      </details>
    </div>
  );
}
