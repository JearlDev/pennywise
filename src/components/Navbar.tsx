import { NavLink } from "react-router-dom";
// import AvatarComponent from "./ui/Avatar";

export default function Navbar() {
  return (
    <nav className="bg-primary border-b border-secondary">
      <div className="mx-auto px-4 md:px-7">
        <div className="flex h-20 items-center justify-between">
          <div className="flex flex-1 items-center justify-between md:items-stretch md:justify-start">
            {/* <!-- Logo --> */}
            <NavLink to="/" className="flex shrink-0 items-center mr-4">
              <span className="text-heading uppercase tracking-wider text-xl md:text-2xl font-bold">
                pennywise
              </span>
            </NavLink>
            <div className="md:ml-auto">
              <div className="flex md:space-x-2 items-center">
                <NavLink to="/login" className="btn btn-tertiary">
                  Login
                </NavLink>
                <NavLink to="/sign-up" className="btn btn-primary">
                  Sign Up
                </NavLink>
                {/* <AvatarComponent fallback="JE" /> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
