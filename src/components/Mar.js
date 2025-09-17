import React, { useState } from "react";
function Product({ product, addToMar }) {
  return (
    <div>
      {product.name} - {product.price}VND
      <button onClick={() => addToMar(product)}>Thêm vào giỏ</button>
    </div>
  );
}
function Mar() {
  const [mar, setMar] = useState([]);
  const products = [
    { id: "1", name: "Sách", price: 15000 },
    { id: "2", name: "Vở", price: 10000 },
    { id: "3", name: "Bút", price: 5000 },
  ];
  const addToMar = (product) => {
    setMar([...mar, product]);
  };
  const total = mar.reduce((sum, product) => sum + product.price, 0);
  return (
    <div>
      <h3>Sản phẩm</h3>
      {products.map((product) => (
        <Product key={product.id} product={product} addToMar={addToMar} />
      ))}
      <h3>Giỏ hàng</h3>
      <ul>
        {mar.map((product, i) => (
          <li key={product.id}>
            {product.name} - {product.price} VND
          </li>
        ))}
      </ul>
      <p>Tổng tiền: {total} VND</p>
    </div>
  );
}
export default Mar;
