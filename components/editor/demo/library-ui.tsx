import { useState, type CSSProperties } from "react";
import { KEditor, type ToolbarEntry } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const initialHtml =
  '<h2>内置 kui 组件</h2><p>工具栏按钮使用 <strong>react-kui Button + Tooltip</strong>，悬停可看到 kui 的文字提示气泡。</p><p>选中一段文字，点击「文字颜色」或「背景颜色」，面板就是 <strong>react-kui ColorPickerPanel</strong>：拖动取色会实时写入选区，面板保持打开，点「完成」或面板外关闭。</p>';

const toolbar: ToolbarEntry[] = [
  "undo",
  "redo",
  "bold",
  "italic",
  "underline",
  "textColor",
  "backgroundColor",
  {
    name: "review",
    label: "标记已读",
    group: "custom",
    svgPath: "M5 12.5l4.2 4.2L19 7",
    run: (editor) => {
      editor.chain().focus().insertContent("<p>已复核 ✓</p>").run();
    },
  },
  "link",
  "clearFormat",
];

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

  return (
    <div style={rootStyle} className="editor-library-ui">
      <div style={actionsStyle}>
        <span style={tipStyle}>
          编辑器内置使用 react-kui 的 <code>Button</code>、<code>Tooltip</code>、<code>ColorPickerPanel</code>、
          <code>Input</code>、<code>TextArea</code>、<code>Select</code>、<code>Slider</code>、<code>Upload</code>、<code>Progress</code>
          等组件（工具栏、颜色面板、链接面板、代码块/表格操作栏、图片设置与文件选择全部由 kui 组件构成）：
          工具栏悬停可看到 kui 文字提示，文字颜色 / 背景颜色面板即 kui 的 <code>ColorPickerPanel</code>（拖选实时预览，
          点「完成」或面板外关闭）。<code>@kui-editor/react</code> 以 <code>react-kui</code> 为 peerDependency，按需安装即可。
        </span>
      </div>
      <KEditor
        value={html}
        onChange={(value) => setHtml(value as string)}
        toolbar={toolbar}
        placeholder="选中文字后点颜色按钮试试 kui 颜色选择器…"
      />
      <details style={detailsStyle}>
        <summary style={summaryStyle}>查看当前 HTML</summary>
        <pre style={outputStyle}>{html}</pre>
      </details>
    </div>
  );
}
