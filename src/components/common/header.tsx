import { NavLink } from "react-router";

import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <NavLink to="/" className="text-xl font-bold">
            Honest Assignment
          </NavLink>

          <nav className="flex items-center gap-6">
            <NavLink to="/" className="hover:text-gray-300">
              Home
            </NavLink>

            <NavLink to="/about" className="hover:text-gray-300">
              About
            </NavLink>

            <NavLink to="/contact">
              <Button>Contact</Button>
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
