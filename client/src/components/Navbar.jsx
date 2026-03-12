import { Link, NavLink } from "react-router-dom";
import { CalendarRange, CircleUserRound, LayoutDashboard, LogOut, MapPinned, ShieldCheck } from "lucide-react";
import useAuth from "../hooks/useAuth";

const navClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition ${
    isActive ? "bg-brand-600 text-white" : "text-ink/70 hover:bg-white hover:text-ink"
  }`;

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-emerald-100/70 bg-sand/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 font-display text-xl font-bold text-ink">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-soft">
            <MapPinned className="h-5 w-5" />
          </span>
          Gamepoints
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navClass}>
            Explore
          </NavLink>
          {user?.role === "player" && (
            <NavLink to="/player" className={navClass}>
              My Bookings
            </NavLink>
          )}
          {user?.role === "owner" && (
            <NavLink to="/owner" className={navClass}>
              Owner Hub
            </NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink to="/admin" className={navClass}>
              Admin Hub
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-soft sm:flex">
                {user.role === "owner" ? (
                  <LayoutDashboard className="h-4 w-4 text-brand-600" />
                ) : user.role === "admin" ? (
                  <ShieldCheck className="h-4 w-4 text-brand-600" />
                ) : (
                  <CircleUserRound className="h-4 w-4 text-brand-600" />
                )}
                <span>{user.name}</span>
              </div>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink/90"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full px-4 py-2 text-sm font-semibold text-ink transition hover:bg-white">
                Login
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                <CalendarRange className="h-4 w-4" />
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
