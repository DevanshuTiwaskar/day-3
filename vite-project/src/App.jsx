import React, { useState } from "react";
import Form from "./components/Form";
import ProductCard from "./components/ProductCard";

const App = () => {
  const [productData, setProductData] = useState([]);
  console.log("app=>", productData);

  return (
    <div >
      <h3>Add Product</h3>
      <Form productData={productData} setProductData={setProductData} />

   <div className="flex w-full">
       {productData.map((product, index) => (
        <div  key={index}>
          <ProductCard product={product} />
        </div>
      ))}
   </div>
    </div>
  );
};

export default App;
