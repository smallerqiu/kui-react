import { useRef, type CSSProperties } from "react";
import { Button } from "react-kui";
import { KEditor, createLocalCollabNetwork, type KEditorHandle } from "@kui-editor/react";
import "@kui-editor/react/style.css";

const initialHtml =
  "<h2>协同编辑示例</h2><p>左侧输入一段文字，右侧会实时出现；移动光标可以看到对方的远程光标标签。</p><p>两个编辑器共享同一个 Yjs 文档，撤销栈也由 Yjs 协同管理。</p>";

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
const gridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: 12,
};
const paneStyle: CSSProperties = { display: "grid", gap: 6 };
const labelStyle: CSSProperties = {
  color: "var(--kui-color-text-secondary, #666)",
  fontSize: 12,
  fontWeight: 500,
};

// 演示用的内存协同网络：放在模块级模拟“共享文档服务”，
// 既能在组件卸载后保留会话，也不会被 React StrictMode 的挂载→清理→再挂载误销毁。
const network = createLocalCollabNetwork([
  { name: "你", color: "#54a9ff" },
  { name: "同事", color: "#37c27e" },
]);
const [peerA, peerB] = network.peers;

export default function App() {
  const seededDocs = useRef(new WeakSet<object>());
  const firstRef = useRef<KEditorHandle>(null);

  return (
    <div style={rootStyle}>
      <div style={actionsStyle}>
        <span style={tipStyle}>
          两个编辑器共享同一个 Y.Doc 与 Awareness：在任一侧输入或移动光标（显示远程用户标签）都会实时同步。
        </span>
      </div>
      <div style={gridStyle}>
        <div style={paneStyle}>
          <div style={labelStyle}>{peerA.user.name}</div>
          <KEditor
            ref={firstRef}
            collab={{
              document: peerA.document,
              awareness: peerA.awareness,
              user: peerA.user,
            }}
            placeholder="在这里输入，右侧会同步…"
            onReady={(editor) => {
              if (seededDocs.current.has(peerA.document)) return;
              seededDocs.current.add(peerA.document);
              editor.commands.setContent(initialHtml);
            }}
          />
        </div>
        <div style={paneStyle}>
          <div style={labelStyle}>{peerB.user.name}</div>
          <KEditor
            collab={{
              document: peerB.document,
              awareness: peerB.awareness,
              user: peerB.user,
            }}
            placeholder="或者在这里输入…"
          />
        </div>
      </div>
      <div style={actionsStyle}>
        <Button size="small" onClick={() => firstRef.current?.setContent(initialHtml)}>
          重新写入初始内容
        </Button>
      </div>
    </div>
  );
}
