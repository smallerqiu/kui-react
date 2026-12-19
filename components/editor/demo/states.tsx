import { useState, type CSSProperties } from "react";
import { Checkbox } from "react-kui";
import { KEditor } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const initialHtml =
  '<p>这是一段<strong>初始内容</strong>，可以切换只读、禁用与语言。</p><ul><li><p>只读：隐藏工具栏，内容不可编辑</p></li><li><p>禁用：工具栏置灰，所有按钮不可用</p></li></ul>';

const rootStyle: CSSProperties = { display: "grid", gap: 12 };
const actionsStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: 12,
};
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
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [english, setEnglish] = useState(false);
  const [html, setHtml] = useState(initialHtml);

  return (
    <div style={rootStyle}>
      <div style={actionsStyle}>
        <Checkbox checked={readOnly} onChange={({ checked }) => setReadOnly(checked)}>
          只读
        </Checkbox>
        <Checkbox checked={disabled} onChange={({ checked }) => setDisabled(checked)}>
          禁用
        </Checkbox>
        <Checkbox checked={english} onChange={({ checked }) => setEnglish(checked)}>
          英文文案（en-US）
        </Checkbox>
        <span style={tipStyle}>只读时隐藏工具栏，禁用时保留工具栏但不可操作</span>
      </div>
      <KEditor
        value={html}
        onChange={(value) => setHtml(value as string)}
        readOnly={readOnly}
        disabled={disabled}
        locale={english ? "en-US" : "zh-CN"}
        showCount
        placeholder="切换上面的状态试试…"
      />
      <pre style={outputStyle}>{html}</pre>
    </div>
  );
}
