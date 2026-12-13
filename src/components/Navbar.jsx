import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";

export default function Navbar() {
    const currentUser = useSelector((state) => state.auth.currentUser);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    const displayName = currentUser?.username || currentUser?.prenom || "Profile";
    const initialLetter = displayName.charAt(0).toUpperCase();

    return (
        <header className="navbar">
            <div className="nav-left">
                {/* إلى بغيتي أول حرف من الاسم كـ Avatar بحال Netflix */}
                {currentUser ? (
                    <Link to="/profile" className="avatar-badge" title={displayName}>
                        {initialLetter}
                    </Link>
                ) : (
                    <span className="avatar-badge" aria-hidden="true">
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                    </span>
                )}

                {currentUser ? (
                    <>
                        <Link to="/profile" className="profile-name">
                            {displayName}
                        </Link>
                        <button type="button" className="nav-auth-btn" onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <div className="nav-auth-links">
                        <Link to="/login" className="nav-link">
                            Login
                        </Link>
                        <Link to="/register" className="nav-link">
                            Sign Up
                        </Link>
                    </div>
                )}
            </div>

            <nav className="nav-center">
                <NavLink
                    to="/search"
                    className={({ isActive }) =>
                        isActive ? "nav-pill active" : "nav-icon-btn"
                    }
                    aria-label="Search"
                >
                    Search
                </NavLink>
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive ? "nav-pill active" : "nav-link"
                    }
                >
                    Home
                </NavLink>
                <NavLink
                    to="/shows"
                    className={({ isActive }) =>
                        isActive ? "nav-pill active" : "nav-link"
                    }
                >
                    Shows
                </NavLink>
                <NavLink
                    to="/movies"
                    className={({ isActive }) =>
                        isActive ? "nav-pill active" : "nav-link"
                    }
                >
                    Movies
                </NavLink>
                <NavLink
                    to="/my-list"
                    className={({ isActive }) =>
                        isActive ? "nav-pill active" : "nav-link"
                    }
                >
                    My Netflix
                </NavLink>
            </nav>

            <div className="nav-right">
                <Link to="/" className="brand-n" style={{ textDecoration: "none" }}>
                    N
                </Link>
            </div>
        </header>
    );
}