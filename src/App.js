// src/App.js
import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Gallery from "./components/Gallery";
import HeaderLayout from "./components/HeaderLayout";
// import Dashboard from "./pages/Dashboard";
// import Reports from "./pages/Reports";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [isRefresh, setIsRefresh] = useState(true);

  const setRefresh = (status) => {
    setIsRefresh(status);
  };

  return (
    <Router>
      <div className="flex">
        <Sidebar />

        <div className="App flex-1 min-h-screen flex flex-col items-center justify-start w-full">
        <HeaderLayout />
          <Routes>
            {/* 🏠 Rute utama menampilkan Header (yang juga akan memanggil TodoList) */}
            <Route
              path="/todo"
              element={
                <Header setRefreshx={setRefresh} isRefresh={isRefresh} />
              }
            />
            <Route
              path="/"
              element={
                <Gallery />
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
