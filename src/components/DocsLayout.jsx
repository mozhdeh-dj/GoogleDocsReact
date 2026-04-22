import Toolbar from "./Toolbar";
import Editor from "./Editor";
import "../styles/style.css";

function DocsLayout() {
  return (
    <div className="docs-container">
      <Toolbar />
      <Editor />
    </div>
  );
}

export default DocsLayout;
