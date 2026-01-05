import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddPage = ({ data, setData }) => {
  const [dishName, setDishName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newDish = {
      id: data.length + 1,
      dish_name: dishName,
      ingredients: ingredients,
    };

    setData([...data, newDish]); 
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Dish</h2>

      <div>
        <input
          type="text"
          placeholder="Dish name"
          value={dishName}
          onChange={(e) => setDishName(e.target.value)}
          required
        />
      </div>

      <div>
        <input
          type="text"
          placeholder="Ingredients"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          required
        />
      </div>

      <button type="submit">Add</button>
    </form>
  );
};

export default AddPage;
