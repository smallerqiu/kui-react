import { useRef, useState, type CSSProperties } from "react";
import { Alert, Button } from "react-kui";
import { KEditor, type KEditorHandle, type KEditorProps, type ToolbarEntry } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160"><rect width="320" height="160" fill="#e8f3ff"/><text x="160" y="88" font-family="sans-serif" font-size="18" text-anchor="middle" fill="#54a9ff">KUI Editor</text></svg>';
const sampleSrc = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

const initialHtml = `<p>点击下面的图片可打开设置栏，调整对齐、宽度、替代文本与说明。</p><figure class="k-editor-image" data-align="center"><img src="${sampleSrc}" alt="示例图片"><figcaption>示例图片说明</figcaption></figure><p>上传新图片时会出现进度占位卡：可取消，文件名包含 fail 会模拟失败并可重试或移除。</p>`;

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
  "taskList",
  "bulletList",
  "orderedList",
  "link",
  "unlink",
  "image",
  "clearFormat",
  "fullscreen",
];

const upload: NonNullable<KEditorProps["upload"]> = (file, { signal, onProgress }) =>
  new Promise((resolve, reject) => {
    let percent = 0;
    const tick = setInterval(() => {
      percent = Math.min(90, percent + 15);
      onProgress?.(percent);
    }, 150);
    const done = setTimeout(() => {
      clearInterval(tick);
      if (file.name.toLowerCase().includes("fail")) {
        reject(new Error("文件名包含 fail，模拟上传失败"));
        return;
      }
      onProgress?.(100);
      resolve({ src: URL.createObjectURL(file), alt: file.name });
    }, 1000);
    signal.addEventListener(
      "abort",
      () => {
        clearInterval(tick);
        clearTimeout(done);
        reject(new Error("上传已取消"));
      },
      { once: true },
    );
  });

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
  const [errors, setErrors] = useState<string[]>([]);
  const editorRef = useRef<KEditorHandle>(null);

  return (
    <div style={rootStyle}>
      <KEditor
        ref={editorRef}
        value={html}
        onChange={(value) => setHtml(value as string)}
        toolbar={toolbar}
        upload={upload}
        maxSize={2048}
        placeholder="点击图片可设置对齐、宽度、替代文本与说明；也可以上传新图片…"
        onUploadError={(error) => {
          const text = `${error.file.name}：${error.reason === "failed" ? "上传失败" : error.reason}`;
          setErrors((previous) => [text, ...previous].slice(0, 3));
        }}
      />
      <div style={actionsStyle}>
        <Button
          size="small"
          onClick={() => {
            editorRef.current?.setContent(initialHtml);
            setErrors([]);
          }}
        >
          恢复示例内容
        </Button>
        <span style={tipStyle}>
          点击文档中的图片打开设置栏；上传时显示占位卡，点击「取消」可中断，文件名包含 fail 会模拟失败并可重试。
        </span>
      </div>
      {errors.length > 0 && <Alert type="warning" message={errors.join("；")} />}
      <details style={detailsStyle}>
        <summary style={summaryStyle}>查看当前 HTML</summary>
        <pre style={outputStyle}>{html}</pre>
      </details>
    </div>
  );
}
