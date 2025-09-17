import React, { useState } from "react";
function ColorBox({ color }) {
  return (
    <div
      style={{
        width: "100px",
        height: "100px",
        background: color,
        marginTop: "10px",
        border: "1px solid #000",
      }}
    ></div>
  );
}
function ColorPicker() {
  const [color, setColor] = useState("white");
  return (
    <div>
      <button onClick={() => setColor("red")}>Đỏ</button>
      <button onClick={() => setColor("green")}>Xanh</button>
      <button onClick={() => setColor("yellow")}>Vàng</button>
      <button
        onClick={() => setColor("linear-gradient(to right, #74ebd5, #9face6)")}
      >
        Xanh tím loang
      </button>
      <button
        onClick={() =>
          setColor("linear-gradient(to right, #cd2bc0ff, #eb464bff)")
        }
      >
        Hồng đỏ loang
      </button>
      <ColorBox color={color} />
    </div>
  );
}
export default ColorPicker;
