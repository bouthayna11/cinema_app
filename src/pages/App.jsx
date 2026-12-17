import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Catalog from "./Catalog";
import Search from "./Search";
import MyList from "./MyList";
import ShowDetail from "./ShowDetail";
import Profile from "./Profile";
import Login from "./auth/Login";
import Register from "./auth/Register";
import ForgotPassword from "./auth/ForgotPassword";
import ResetPassword from "./auth/ResetPassword";
import PrivateRoute from "./auth/privateroute";

export default function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shows" element={<Catalog type="show" title="Shows" />} />
        <Route
          path="/movies"
          element={<Catalog type="movie" title="Movies" />}
        />
        <Route
          path="/my-list"
          element={
            <PrivateRoute>
              <MyList />
            </PrivateRoute>
          }
        />
        <Route path="/search" element={<Search />} />
        <Route
          path="/show/:id"
          element={
            <PrivateRoute>
              <ShowDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
