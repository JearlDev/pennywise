import { NavLink } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { FaMoneyCheck } from "react-icons/fa";
import { GrTransaction } from "react-icons/gr";
import { IoSettings } from "react-icons/io5";

type NavLinkProps = {
  isActive: boolean;
};

export default function Navbar() {
  const linkClass = ({ isActive }: NavLinkProps): string =>
    isActive
      ? `flex gap-3 items-center text-heading font-primary uppercase bg-accent/20 border-l-2 transition-colors border-accent px-4 md:px-7 py-4`
      : `flex gap-3 items-center text-heading font-primary uppercase border-l-2 border-transparent transition-colors hover:text-heading/80 px-4 md:px-7 py-4`;

  return (
    <nav className="bg-primary h-full md:w-60 border-r border-secondary">
      <div className="flex flex-col">
        <NavLink to="/" className={linkClass}>
          <FaHome className="text-2xl" />{" "}
          <span className="hidden md:inline text-sm">Dashboard</span>
        </NavLink>
        <NavLink to="/transactions" className={linkClass}>
          <GrTransaction className="text-2xl" />{" "}
          <span className="hidden md:inline text-sm">Transactions</span>
        </NavLink>
        <NavLink to="/budgets" className={linkClass}>
          <FaMoneyCheck className="text-2xl" />{" "}
          <span className="hidden md:inline text-sm">Budgets</span>
        </NavLink>
        <NavLink to="/settings" className={linkClass}>
          <IoSettings className="text-2xl" />{" "}
          <span className="hidden md:inline text-sm">Settings</span>
        </NavLink>
      </div>
    </nav>
  );
}
