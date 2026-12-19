import { useState, type CSSProperties } from "react";
import { Button } from "react-kui";
import { KEditor } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const sampleHtml =
  '<h2>KEditor 富文本编辑器</h2><p>支持 <strong>加粗</strong>、<em>斜体</em>、<u>下划线</u>、<s>删除线</s>、<code>行内代码</code> 与 <a href="https://k-ui.cn">链接</a>。</p><ul><li><p>有序列表与无序列表</p></li><li><p>引用、分割线与表格</p></li></ul><blockquote><p>左侧工具栏可以完成大部分排版。</p></blockquote>';

const rootStyle: CSSProperties = { display: "grid", gap: 12 };
const actionsStyle: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 };
const tipStyle: CSSProperties = { color: "var(--kui-color-text-secondary, #666)", fontSize: 12 };
const outputStyle: CSSProperties = {
  margin: 0,
  padding: "10px 12px",
  maxHeight: 160,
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
  const [html, setHtml] = useState(sampleHtml);
  const [changedLength, setChangedLength] = useState(0);

  return (
    <div style={rootStyle}>
      <KEditor
        value={html}
        onChange={(value, payload) => {
          setHtml(value as string);
          setChangedLength(payload.text.length);
        }}
        placeholder="请输入内容…"
        maxLength={2000}
        showCount
      />
      <div style={actionsStyle}>
        <Button size="small" onClick={() => setHtml(sampleHtml)}>
          填入示例
        </Button>
        <Button size="small" onClick={() => setHtml("")}>
          清空
        </Button>
        <span style={tipStyle}>@change 文本长度：{changedLength}</span>
      </div>
      <pre style={outputStyle}>{html}</pre>
    </div>
  );
}
