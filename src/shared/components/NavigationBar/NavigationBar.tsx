import { Link } from "react-router";

export function NavigationBar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="px-4 py-4 w-full">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-gray-900">AutoFinder</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="#"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Inventory
            </Link>
            <Link
              href="#"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Financing
            </Link>
            <Link
              href="#"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Trade-In
            </Link>
            <Link
              href="#"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              About Us
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center">
              <span className="text-gray-600 font-medium">1-800-AUTO-FIND</span>
            </div>
            <button className="bg-black p-2 text-white">My Account</button>
            <button className="bg-black p-2 text-white">Contact Us</button>
          </div>
        </div>
      </div>
    </header>
  );
}
