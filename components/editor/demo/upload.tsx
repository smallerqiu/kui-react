import { useState, type CSSProperties } from "react";
import { Alert, Button, message } from "react-kui";
import { KEditor, type KEditorProps } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const reasonText: Record<string, string> = {
  accept: "文件类型不支持",
  maxSize: "超过 1MB 限制",
  failed: "上传失败",
};

const upload: NonNullable<KEditorProps["upload"]> = async (file, { signal }) => {
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, 600);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new Error("上传已取消"));
      },
      { once: true },
    );
  });
  if (file.name.toLowerCase().includes("fail")) {
    throw new Error("文件名包含 fail，模拟上传失败");
  }
  return { src: URL.createObjectURL(file), alt: file.name };
};

const initialHtml = "<p>可以点击工具栏的「图片」，也可以直接粘贴截图或把图片拖进来。</p>";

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
  const [html, setHtml] = useState(initialHtml);
  const [errors, setErrors] = useState<string[]>([]);

  return (
    <div style={rootStyle}>
      <KEditor
        value={html}
        onChange={(value) => setHtml(value as string)}
        upload={upload}
        accept="image/*"
        maxSize={1024}
        placeholder="点击工具栏「图片」选择图片，或直接粘贴 / 拖入图片…"
        onUploadError={(error) => {
          const text = `${error.file.name}：${reasonText[error.reason] ?? error.reason}`;
          setErrors((previous) => [text, ...previous].slice(0, 3));
          message.warning(text);
        }}
      />
      <div style={actionsStyle}>
        <span style={tipStyle}>
          模拟上传：延迟 600ms 后返回本地预览地址；单张不超过 1MB，文件名包含 fail 会模拟上传失败。
        </span>
        <Button
          size="small"
          onClick={() => {
            setHtml(initialHtml);
            setErrors([]);
          }}
        >
          重置
        </Button>
      </div>
      {errors.length > 0 && <Alert type="warning" message={errors.join("；")} />}
      <pre style={outputStyle}>{html}</pre>
    </div>
  );
}
