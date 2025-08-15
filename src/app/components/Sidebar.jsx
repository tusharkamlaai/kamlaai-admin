"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CogIcon } from "@heroicons/react/24/outline";
import { MdDashboard, MdOutlineWorkOutline } from "react-icons/md";
import { IoIosList } from "react-icons/io";
import { CiUser } from "react-icons/ci";
import { FaTableList } from "react-icons/fa6";
export default function Sidebar() {
  const pathname = usePathname();

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: MdDashboard },
    {
      name: "Jobs Post",
      href: "/dashboard/jobpost",
      icon: MdOutlineWorkOutline,
    },
    { name: "Jobs List", href: "/dashboard/joblist", icon: IoIosList },
    { name: "Application List List", href: "/dashboard/applicationlist", icon: FaTableList },
    { name: "Users List", href: "/dashboard/uerslist", icon: CiUser },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-indigo-700">
      <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-4">
          <h1 className="text-white text-xl font-bold">Kamla Ai </h1>
        </div>
        <nav className="mt-5 flex-1 px-2 space-y-1">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`${
                  isActive
                    ? "bg-indigo-800 text-white"
                    : "text-indigo-100 hover:bg-indigo-600"
                } group flex items-center px-2 py-2 text-sm font-medium rounded-md`}
              >
                <item.icon
                  className={`mr-3 flex-shrink-0 h-6 w-6 ${
                    isActive ? "text-indigo-200" : "text-indigo-300"
                  }`}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex-shrink-0 flex border-t border-indigo-800 p-4">
        <Link
          href="/dashboard/settings"
          className={`flex-shrink-0 w-full group block ${
            pathname === "/dashboard/settings"
              ? "text-white"
              : "text-indigo-200"
          }`}
        >
          <div className="flex items-center">
            <div>
              <CogIcon className="inline-block h-6 w-6" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">Settings</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
