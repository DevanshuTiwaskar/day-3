import React from "react";
import { useForm } from "react-hook-form";

const Form = ({ productData, setProductData }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm();
  console.log(isValid)

  const formSubmit = (data) => {
    console.log(data);
    setProductData([...productData, data]);
    reset();
  };
  console.log(productData);

  return (
    <div className="w-full h-full p-4 flex">
      <form onSubmit={handleSubmit(formSubmit)} className="flex flex-col gap-2">
        <input
          className="border p-2"
          {...register("productname", { required: true })}
          type="text"
          placeholder="Product Name"
        />
        {errors.productname ? <p>Enter your productData</p> : ""}
        <input
          className="border p-2"
          {...register("description", { required: true })}
          type="text"
          placeholder="Description"
        />
        {errors.description ? <p>Enter your Description</p> : ""}

        <input
          className="border p-2"
          {...register("price", { required: true })}
          type="number"
          placeholder="Price"
        />
        {errors.price ? <p>Enter your Price</p> : ""}

        <input
          className="border p-2"
          {...register("imageurl", { required: true })}
          type="url"
          placeholder="Image URL"
        />
        {errors.imageurl ? <p>Enter your ImageUrl</p> : ""}

        <input disabled={!isValid} type="submit" value="Add Product" />
      </form>
    </div>
  );
};

export default Form;
