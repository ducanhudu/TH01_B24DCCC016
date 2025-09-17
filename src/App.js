import React from "react";
import TodoList from "./components/TodoList";
import ColorPicker from "./components/ColorPicker";
import Mar from "./components/Mar";
import LikeDislike from "./components/LikeDislike";
import Quiz from "./components/Quiz";
function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>TH01 - Bài 1: To-do List</h1>
      <TodoList />
      <hr />
      <h1>TH01 - Bài 2: Color Picker</h1>
      <ColorPicker />
      <hr />
      <h1>TH01 - Bài 3: Giỏ hàng</h1>
      <Mar />
      <hr />
      <h1>TH01 - Bài 4: Like/Dislike Post</h1>
      <LikeDislike />
      <hr />
      <h1>TH01 - Bài 5: Quiz App</h1>
      <Quiz />
    </div>
  );
}

export default App;
