import { useEffect, useRef, useState } from "react";

function Editor() {
  const pageRef = useRef(null);
  const [saveTimeout, setSaveTimeout] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("content");
    if (saved && pageRef.current) {
      pageRef.current.innerHTML = saved;
    }
  }, []);


  const handleInput = () => {
    if (saveTimeout) clearTimeout(saveTimeout);

    const timeout = setTimeout(() => {
      const content = pageRef.current.innerHTML;
      localStorage.setItem("content", content);
    }, 1000);

    setSaveTimeout(timeout);
  }

  const handleShortcuts = (e) => {
    if (!e.ctrlKey) return;

    switch (e.key.toLowerCase()) {
      case "b":
        e.preventDefault();
        document.execCommand("bold");
        break;

      case "i":
        e.preventDefault();
        document.execCommand("italic");
        break;

      case "u":
        e.preventDefault();
        document.execCommand("underline");
        break;

      case "z":
        e.preventDefault();
        document.execCommand("undo");
        break;

      case "y":
        e.preventDefault();
        document.execCommand("redo");
        break;

      default:
        break;
    }
  }

  return (
    <div className="editor-wrapper">
      <div
        ref={pageRef}
        className="page"
        contentEditable
        onInput={handleInput}
        onKeyDown={handleShortcuts}
      >
      </div>
    </div>
  );
}

export default Editor;
