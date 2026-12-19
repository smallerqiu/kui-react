import { useState, type CSSProperties } from "react";
import { Checkbox } from "react-kui";
import { KEditor, type ToolbarEntry } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const initialHtml =
  '<p>这是一段包含<strong>加粗</strong>、<em>斜体</em>、<span style="color: rgb(207, 34, 46)">彩色文字</span>与 <a href="https://k-ui.cn">链接</a> 的内容。</p><blockquote><p>暗色主题下工具栏、链接面板、调色板与 @提及弹层都应保持清晰对比度。</p></blockquote><pre><code class="language-javascript">const theme = "dark";\nconsole.log(theme);</code></pre>';

const toolbar: ToolbarEntry[] = [
  "undo",
  "redo",
  "bold",
  "italic",
  "underline",
  "textColor",
  "backgroundColor",
  "alignLeft",
  "alignCenter",
  "alignRight",
  "link",
  "unlink",
  "codeBlock",
  "fullscreen",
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

export default function App() {
  const [html, setHtml] = useState(initialHtml);
  const [dark, setDark] = useState(false);
  const [light, setLight] = useState(false);
  const theme: "light" | "dark" | undefined = light ? "light" : dark ? "dark" : undefined;

  return (
    <div style={rootStyle}>
      <div style={actionsStyle}>
        <Checkbox checked={dark} onChange={({ checked }) => setDark(checked)}>
          强制暗色（theme="dark"）
        </Checkbox>
        <Checkbox checked={light} onChange={({ checked }) => setLight(checked)}>
          强制亮色（theme="light"）
        </Checkbox>
        <span style={tipStyle}>
          都不勾选时跟随 kui 的 [theme-mode="dark"] 继承主题；切换后可打开颜色面板、链接面板检查对比度。
        </span>
      </div>
      <KEditor
        value={html}
        onChange={(value) => setHtml(value as string)}
        theme={theme}
        toolbar={toolbar}
        placeholder="切换主题试试…"
      />
    </div>
  );
}
