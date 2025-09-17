import React, { useState } from "react";
function LikeDislike({ text }) {
  const [like, setList] = useState(0);
  const [dislike, setDislike] = useState(0);
  return (
    <div>
      <p>{text}</p>
      <button onClick={() => setList(like + 1)}>👍{like}</button>
      <button onClick={() => setDislike(dislike + 1)}>👎 {dislike}</button>
    </div>
  );
}
function Post() {
  return (
    <div>
      <div
        style={{
          width: "100%",
          height: "100px",
          border: "1px solid #000",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        <LikeDislike text="Học ReactJS có khó không?" />
      </div>
      <div
        style={{
          width: "100%",
          height: "100px",
          border: "1px solid #000",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        <LikeDislike text="Bạn có thích lập trình không?" />
      </div>
      <div
        style={{
          width: "100%",
          height: "100px",
          border: "1px solid #000",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        <LikeDislike text="Bạn có muốn học thêm ngôn ngữ lập trình khác không?" />
      </div>
    </div>
  );
}
export default Post;
