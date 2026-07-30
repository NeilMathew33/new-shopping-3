import logo from './logo.svg';
import './App.css';
import { AddProduct } from './Components/AddProduct';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import DeleteProduct from './Components/DeleteProduct';
import ViewAllProducts from './Components/ViewAllProducts';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AddProduct />} />
        <Route path="/Delete" element={<DeleteProduct />} />
        <Route path="/ViewAll" element={<ViewAllProducts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
