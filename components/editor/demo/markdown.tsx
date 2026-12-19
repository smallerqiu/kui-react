import { useState, type CSSProperties } from "react";
import { Button, Checkbox } from "react-kui";
import { KEditor } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const rootStyle: CSSProperties = { display: "grid", gap: 12 };
const actionsStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: 8,
};
const tipStyle: CSSProperties = { color: "var(--kui-color-text-secondary, #666)", fontSize: 12 };
const tipsStyle: CSSProperties = {
  margin: 0,
  paddingLeft: 18,
  color: "var(--kui-color-text-secondary, #666)",
  fontSize: 12,
  lineHeight: 1.8,
};
const codeStyle: CSSProperties = {
  padding: "1px 4px",
  borderRadius: 4,
  background: "var(--kui-color-bg-component, #f7f8fa)",
  fontSize: 12,
};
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
  const [enabled, setEnabled] = useState(true);
  const [html, setHtml] = useState("<p></p>");

  return (
    <div style={rootStyle}>
      <div style={actionsStyle}>
        <Checkbox checked={enabled} onChange={({ checked }) => setEnabled(checked)}>
          启用 Markdown 快捷输入
        </Checkbox>
        <Button size="small" onClick={() => setHtml("<p></p>")}>
          清空
        </Button>
        <span style={tipStyle}>切换开关会重建编辑器（该属性在创建时读取）</span>
      </div>
      <KEditor
        key={String(enabled)}
        value={html}
        onChange={(value) => setHtml(value as string)}
        markdownShortcuts={enabled}
        placeholder="在空段落输入 # 标题、**粗体**、[文字](https://k-ui.cn)，或输入 ```js 后接空格创建代码块"
      />
      <ul style={tipsStyle}>
        <li>
          块级：<code style={codeStyle}>{"# "}</code> / <code style={codeStyle}>{"## "}</code> /{" "}
          <code style={codeStyle}>{"> "}</code> / <code style={codeStyle}>{"- "}</code> /{" "}
          <code style={codeStyle}>{"1. "}</code> / 三个反引号加 <code style={codeStyle}>{"js "}</code> /{" "}
          <code style={codeStyle}>---</code>
        </li>
        <li>
          行内：<code style={codeStyle}>**粗体**</code> / <code style={codeStyle}>*斜体*</code> /{" "}
          <code style={codeStyle}>~~删除线~~</code> / <code style={codeStyle}>++下划线++</code> /
          反引号包裹行内代码
        </li>
        <li>
          链接与图片：<code style={codeStyle}>[KUI](https://k-ui.cn)</code> /{" "}
          <code style={codeStyle}>![logo](/favicon.png)</code>
        </li>
      </ul>
      <pre style={outputStyle}>{html}</pre>
    </div>
  );
}
