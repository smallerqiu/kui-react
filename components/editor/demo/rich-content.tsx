import { useRef, useState, type CSSProperties } from "react";
import { Button } from "react-kui";
import { KEditor, type KEditorHandle } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const initialHtml =
  '<h2>季度 OKR 复盘</h2><p>这是一段包含 <strong>加粗</strong>、<em>斜体</em>、<code>行内代码</code> 与 <a href="https://k-ui.cn" title="KUI">链接</a> 的说明。</p><blockquote><p>把光标放进表格或代码块，会出现对应的上下文操作栏。</p></blockquote><table><tbody><tr><th><p>目标</p></th><th><p>负责人</p></th><th><p>状态</p></th></tr><tr><td><p>编辑器内核</p></td><td><p>KUI</p></td><td><p>已完成</p></td></tr><tr><td><p>Vue / React 外壳</p></td><td><p>KUI</p></td><td><p>验证中</p></td></tr></tbody></table><pre><code class="language-javascript">function greet(name) {\n  const total = 1 + 2;\n  console.log("Hello, " + name, total);\n}</code></pre><ul><li><p>表格支持下方插入行、右侧插入列、删除行 / 列与删除表格</p></li><li><p>代码块支持语言切换与语法高亮</p></li></ul>';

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
        maxLength={5000}
        showCount
        placeholder="试试表格操作栏、代码块语言选择与全屏…"
      />
      <div style={actionsStyle}>
        <Button size="small" onClick={() => editorRef.current?.setContent(initialHtml)}>
          恢复示例内容
        </Button>
        <span style={tipStyle}>
          光标放入表格会出现表格操作栏；放入代码块会出现语言选择；工具栏最后是全屏按钮。
        </span>
      </div>
      <details style={detailsStyle}>
        <summary style={summaryStyle}>查看当前 HTML</summary>
        <pre style={outputStyle}>{html}</pre>
      </details>
    </div>
  );
}
