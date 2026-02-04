import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Parent from "./components/Parent";
import Contacts from "./components/Contacts";
import "./components/Auth.css";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        {/* AUTH (LOGIN + SIGNUP handled inside Parent) */}
        <Route path="/login" element={<Parent />} />
        <Route path="/signup" element={<Parent />} />

        {/* CONTACTS */}
        <Route
          path="/contacts"
          element={
            <PrivateRoute>
              <Contacts />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
