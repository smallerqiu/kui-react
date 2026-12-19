import { useRef, useState, type CSSProperties } from "react";
import { Checkbox } from "react-kui";
import { KEditor, type KEditorHandle, type ToolbarEntry } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const toolbar: ToolbarEntry[] = [
  "undo",
  "redo",
  "bold",
  "italic",
  "underline",
  {
    name: "review",
    label: "标记已读",
    group: "custom",
    svgPath: "M5 12.5l4.2 4.2L19 7",
    run: (editor) => {
      editor.chain().focus().insertContent("<p>已复核 ✓</p>").run();
    },
  },
  {
    name: "timestamp",
    label: "插入时间",
    group: "custom",
    icon: "Sparkles",
    run: (editor) => {
      editor.chain().focus().insertContent(`<p>${new Date().toLocaleString()}</p>`).run();
    },
  },
  {
    name: "smartLink",
    label: "打开链接面板",
    group: "custom",
    icon: "Link",
    run: (editor, context) => {
      context.requestLink(editor);
    },
  },
  "link",
  "unlink",
  "clearFormat",
  "fullscreen",
];

const initialHtml =
  "<p>这是一个<strong>自定义工具栏</strong>示例：内置按钮与自定义按钮可以混排。</p><p>点击「标记已读」插入一段标记，点击「插入时间」写入当前时间，点击「打开链接面板」复用内置链接编辑面板。</p>";

const rootStyle: CSSProperties = { display: "grid", gap: 12 };
const actionsStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: 12,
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
  const [hideToolbar, setHideToolbar] = useState(false);
  const editorRef = useRef<KEditorHandle>(null);

  return (
    <div style={rootStyle}>
      <div style={actionsStyle}>
        <Checkbox checked={hideToolbar} onChange={({ checked }) => setHideToolbar(checked)}>
          隐藏工具栏（toolbar=false）
        </Checkbox>
        <span style={tipStyle}>
          自定义按钮支持 label、icon 或 svgPath，run(editor, context) 可调用 context.requestLink 等能力。
        </span>
      </div>
      <KEditor
        ref={editorRef}
        value={html}
        onChange={(value) => setHtml(value as string)}
        toolbar={hideToolbar ? false : toolbar}
        placeholder="试试自定义工具栏按钮…"
      />
      <details style={detailsStyle}>
        <summary style={summaryStyle}>查看当前 HTML</summary>
        <pre style={outputStyle}>{html}</pre>
      </details>
    </div>
  );
}
