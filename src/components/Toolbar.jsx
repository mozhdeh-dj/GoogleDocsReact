import { useEffect, useState } from "react";

function Toolbar() {

  const [activeFormat, setActiveFormat] = useState({
    bold: false,
    italic: false,
    underline: false,
    h1: false,
    h2: false,
    normal: true,
    right: false,
    center: false,
    left: false,

  })

  const bulletalign = (direction) => {
    document.execCommand(
      direction === "left"
        ? "justifyLeft"
        : direction === "center"
          ? "justifyCenter"
          : "justifyRight"
    )

    const lists = document.querySelectorAll(".page ul, .page ol");
    lists.forEach((list) => {
      list.style.textAlign = direction;
    })

  }


  const format = (command) => {
    document.execCommand(command, false, null);
  }

  return (
    <div className="toolbar">

      <select
        value={
          activeFormat.h1 ? "h1" :
            activeFormat.h2 ? "h2" : "normal"
        }
        className="tool-select"
        onChange={(e) => {
          const val = e.target.value;

          if (val === "normal") {
            document.execCommand("formatBlock", false, "<p>");

            setActiveFormat({ normal: true, h1: false, h2: false });
          }
          if (val === "h1") {
            document.execCommand("formatBlock", false, "<h1>");

            setActiveFormat({ normal: false, h1: true, h2: false });
          }
          if (val === "h2") {
            document.execCommand("formatBlock", false, "<h2>");

            setActiveFormat({ normal: false, h1: false, h2: true });
          }
        }}
      >
        <option value="normal">Normal</option>
        <option value="h1">Heading 1</option>
        <option value="h2">Heading 2</option>
      </select>



      <button className={activeFormat.bold ? "tool-btn active" : "tool-btn"}
        onClick={() => {
          format("bold");
          setActiveFormat((prev) => ({
            ...prev,
            bold: !prev.bold
          }))
        }}
      >B</button>

      <button className={activeFormat.italic ? "tool-btn active" : "tool-btn"}
        onClick={() => {
          format("italic");
          setActiveFormat((prev) => ({
            ...prev,
            italic: !prev.italic
          }))
        }}>I</button>

      <button className={activeFormat.underline ? "tool-btn active" : "tool-btn"} onClick={() => {
        format("underline");
        setActiveFormat((prev) => ({
          ...prev,
          underline: !prev.underline
        }))
      }}>U</button>


      <button onClick={() => bulletalign("left")}>Left</button>
      <button onClick={() => bulletalign("center")}>Center</button>
      <button onClick={() => bulletalign("right")}>Right</button>


      <button onClick={() => format("insertUnorderedList")}>• List</button>
      <button onClick={() => format("insertOrderedList")}>1. List</button>

      <button onClick={() => format("undo")}>Undo</button>
      <button onClick={() => format("redo")}>Redo</button>

    </div >
  );
}

export default Toolbar;