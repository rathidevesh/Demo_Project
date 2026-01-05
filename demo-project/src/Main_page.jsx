import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Main_page = ({ data, setData }) => {
  const navigate = useNavigate();

  const [editId, setEditId] = useState(null);
  const [editDishName, setEditDishName] = useState("");
  const [editIngredients, setEditIngredients] = useState("");

  const handleEdit = (item) => {
    setEditId(item.id);
    setEditDishName(item.dish_name);
    setEditIngredients(item.ingredients);
  };

  const handleSave = (id) => {
    const updatedData = data.map((item) =>
      item.id === id
        ? { ...item, dish_name: editDishName, ingredients: editIngredients }
        : item
    );

    setData(updatedData);
    setEditId(null);
  };

  const handleCancel = () => {
    setEditId(null);
  };

  const handleDelete = (id) => {
  const filteredData = data.filter((item) => item.id !== id);
  setData(filteredData);
};

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        width: "100vw",
      }}
    >
      <div>
        <button onClick={() => navigate("/add")}>Add Item</button>
      </div>

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Dish Name</th>
            <th>Ingredients</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>

              <td>
                {editId === item.id ? (
                  <input
                    value={editDishName}
                    onChange={(e) => setEditDishName(e.target.value)}
                  />
                ) : (
                  item.dish_name
                )}
              </td>

              <td>
                {editId === item.id ? (
                  <input
                    value={editIngredients}
                    onChange={(e) => setEditIngredients(e.target.value)}
                  />
                ) : (
                  item.ingredients
                )}
              </td>

              <td>
                {editId === item.id ? (
                  <>
                    <button onClick={() => handleSave(item.id)}>Save</button>
                    <button onClick={handleCancel}>Cancel</button>
                  </>
                ) : (
                <>
                  <button onClick={() => handleEdit(item)}>Edit</button>
                  <button onClick={() => handleDelete(item.id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Main_page;
