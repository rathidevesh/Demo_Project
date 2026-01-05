import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Main_page from "./main_page";
import AddPage from "./Add_Page";

function App() {
  const [data, setData] = useState([
    { 
      id: 1, 
      dish_name: "Pav Bhaji", 
      ingredients: "Pav, Bhaji" 
    },

    { 
      id: 2, 
      dish_name: "Pani Puri", 
      ingredients: "Pani, Puri" 
    },
    { 
      id: 3, 
      dish_name: "Dal Bati", 
      ingredients: "Dal, Bati" 
    },
  ]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main_page data={data} setData={setData} />} />
        <Route path="/add" element={<AddPage data={data} setData={setData} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
