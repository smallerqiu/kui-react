import { useState, type CSSProperties } from "react";
import { Checkbox } from "react-kui";
import { KEditor, type EditorMentionItem, type KEditorProps } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const people: EditorMentionItem[] = [
  { id: "alice", label: "Alice", description: "alice@example.com" },
  { id: "bob", label: "Bob", description: "bob@example.com" },
  { id: "zhangsan", label: "张三", description: "前端开发" },
  { id: "lisi", label: "李四", description: "设计" },
];

const initialHtml =
  "<p>在下方输入 @ 试试：例如输入 @ali 过滤 Alice，然后按 Enter 或点击列表项插入。</p>";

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
  const [hashTrigger, setHashTrigger] = useState(false);
  const [selected, setSelected] = useState("");

  const mention: NonNullable<KEditorProps["mention"]> = {
    char: hashTrigger ? "#" : "@",
    items: (query) => {
      const keyword = query.trim().toLowerCase();
      return people.filter(
        (person) =>
          !keyword ||
          person.label.toLowerCase().includes(keyword) ||
          person.id.toLowerCase().includes(keyword),
      );
    },
    onSelect: (item) => {
      setSelected(`${item.label}（${item.id}）`);
    },
  };

  return (
    <div style={rootStyle}>
      <div style={actionsStyle}>
        <Checkbox
          checked={hashTrigger}
          onChange={({ checked }) => setHashTrigger(checked)}
        >
          使用 # 触发（会重建编辑器并保留内容）
        </Checkbox>
        <span style={tipStyle}>
          在空段落输入 {hashTrigger ? "#" : "@"} 唤起成员列表；↑/↓ 切换，Enter 或 Tab 插入，Esc 关闭。
        </span>
      </div>
      <KEditor
        value={html}
        onChange={(value) => setHtml(value as string)}
        mention={mention}
        placeholder="输入 @ 唤起成员列表，例如 @ali 过滤 Alice…"
      />
      <div style={actionsStyle}>
        <span style={tipStyle}>最近选中：{selected || "（尚未选择）"}</span>
      </div>
      <details style={detailsStyle}>
        <summary style={summaryStyle}>查看当前 HTML</summary>
        <pre style={outputStyle}>{html}</pre>
      </details>
    </div>
  );
}
