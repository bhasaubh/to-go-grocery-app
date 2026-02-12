import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Search from "./pages/Search";
import ShoppingList from "./pages/ShoppingList";
import Pantry from "./pages/Pantry";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import AIBuddy from "./pages/AIBuddy";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<Search />} />
        <Route path="/shopping-list" element={<ShoppingList />} />
        <Route path="/pantry" element={<Pantry />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/ai-buddy" element={<AIBuddy />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
