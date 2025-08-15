"use client";

import {
  MagnifyingGlassIcon,
  BellIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import Cookies from "js-cookie";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    Cookies.remove("adminToken");
    localStorage.removeItem("adminToken");
    router.push("/");
  };

  // Utility function for desktop link styles
  const linkClasses = (path) =>
    pathname === path
      ? "border-indigo-500 text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
      : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium";

  // Utility function for mobile link styles
  const mobileLinkClasses = (path) =>
    pathname === path
      ? "bg-indigo-50 border-indigo-500 text-indigo-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium"
      : "border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium";

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            {/* Mobile menu button */}
            <div className="flex-shrink-0 flex items-center md:hidden">
              <button
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <span className="sr-only">Open main menu</span>
                {mobileMenuOpen ? (
                  <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Desktop menu */}
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              <Link href="/dashboard" className={linkClasses("/dashboard")}>
                Dashboard
              </Link>
              <Link
                href="/dashboard/jobpost"
                className={linkClasses("/dashboard/jobpost")}
              >
                Jobs Post
              </Link>
              <Link
                href="/dashboard/joblist"
                className={linkClasses("/dashboard/joblist")}
              >
                Jobs List
              </Link>
              <Link
                href="/dashboard/applicationlist"
                className={linkClasses("/dashboard/applicationlist")}
              >
                Application List
              </Link>
              <Link
                href="/dashboard/uerslist"
                className={linkClasses("/dashboard/uerslist")}
              >
                Users List
              </Link>
            </div>
          </div>

          {/* Right-side buttons */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <button
                onClick={handleLogout}
                type="button"
                className="relative cursor-pointer inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1">
            <Link
              onClick={() => setMobileMenuOpen(false)}
              href="/dashboard"
              className={mobileLinkClasses("/dashboard")}
            >
              Dashboard
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              href="/dashboard/jobpost"
              className={mobileLinkClasses("/dashboard/viewjobs")}
            >
              Jobs Post
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              href="/dashboard/joblist"
              className={mobileLinkClasses("/dashboard/joblist")}
            >
              Jobs List
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              href="/dashboard/applicationlist"
              className={mobileLinkClasses("/dashboard/applicationlist")}
            >
              Application List
            </Link>
            <Link
              onClick={() => setMobileMenuOpen(false)}
              href="/dashboard/uerslist"
              className={mobileLinkClasses("/dashboard/uerslist")}
            >
              Users List
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
