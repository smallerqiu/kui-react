import { useRef, useState, type CSSProperties } from "react";
import { Button } from "react-kui";
import { KEditor, type KEditorHandle } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const initialHtml =
  '<h2>表格与代码块</h2><p>把光标放进单元格，用鼠标拖拽选中多个单元格后点击「合并单元格」；点击合并后的单元格可「拆分单元格」。</p><table><tbody><tr><th><p>模块</p></th><th><p>负责人</p></th><th><p>状态</p></th></tr><tr><td><p>编辑器内核</p></td><td><p>KUI</p></td><td><p>已完成</p></td></tr><tr><td><p>Vue / React 外壳</p></td><td><p>KUI</p></td><td><p>验证中</p></td></tr><tr><td><p>文档与示例</p></td><td><p>KUI</p></td><td><p>待开始</p></td></tr></tbody></table><p>代码块支持语言切换与一键复制：</p><pre><code class="language-typescript">type MentionItem = { id: string; label: string };\nexport function filterUsers(items: MentionItem[], query: string) {\n  return items.filter((item) => item.label.includes(query));\n}</code></pre>';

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
        placeholder="点击表格或代码块，试试上下文操作栏…"
      />
      <div style={actionsStyle}>
        <Button size="small" onClick={() => editorRef.current?.setContent(initialHtml)}>
          恢复示例内容
        </Button>
        <span style={tipStyle}>
          光标放入表格会显示 10 个表格操作按钮（上下/左右插入、删行/列、合并、拆分、表头、删除表格），拖动列边框可调整列宽；放入代码块可切换语言并点击「复制代码」。
        </span>
      </div>
      <details style={detailsStyle}>
        <summary style={summaryStyle}>查看当前 HTML</summary>
        <pre style={outputStyle}>{html}</pre>
      </details>
    </div>
  );
}
