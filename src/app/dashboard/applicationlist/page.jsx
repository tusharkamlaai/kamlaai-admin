"use client";

import APIKey from "@/constant";
import Token from "@/token";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";

const page = () => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingItems, setLoadingItems] = useState({});
  const [data, setdata] = useState([]);
  const [getId,setgetid] = useState('')
  const itemsPerPage = 5;

  // Sort data
    const sortedData = [...data].sort((a, b) => {
      if (sortConfig.key) {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
      }
      return 0;
    });

  // Pagination
    const totalPages = Math.ceil(sortedData.length / itemsPerPage);
    const paginatedData = sortedData.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );

    const requestSort = (key) => {
      let direction = "asc";
      if (sortConfig.key === key && sortConfig.direction === "asc") {
        direction = "desc";
      }
      setSortConfig({ key, direction });
    };

  useEffect(() => {
    getapplications();
  }, []);

  const getapplications = () => {
    axios
      .get(`${APIKey}/api/admin/applications`, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then((res) => {
        console.log(res.data.applications, "???");
        setdata(res.data.applications);
      })
      .catch((err) => {
        console.log(err);
      });
  };

const handleDelete = (id) => {
    axios
      .delete(`${APIKey}/api/admin/applications/${id}`, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then((res) => {
        console.log(res);
        Swal.fire({
          title: "Job Deleted Successfully",
          icon: "success",
        });
        getapplications();
      })
      .catch((err) => {
        console.log(err);
      });
  };


  return (
    <>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Mobile Cards */}
        <div className="md:hidden space-y-4 p-4">
          {paginatedData.map((item, index) => (
            <div key={index} className="border rounded-lg p-4 shadow-sm">
              <div className="flex justify-between">
                <span className="font-medium">Name:</span>
                <span>{item.name}</span>
              </div>
              <div className="flex justify-between mt-2">
                <span className="font-medium">Position Apply:</span>
                <span className="text-blue-600">{item.position_applying}</span>
              </div>
               <div className="flex justify-between mt-2">
                <span className="font-medium">Education:</span>
                <span className="text-blue-600">{item.education}</span>
              </div>
              <div className="flex justify-between mt-2">
                <span className="font-medium">Status:</span>
                <div className="font-medium text-gray-900">
                  {item.status}
                </div>
              </div>
              <div className="flex justify-between mt-2">
                <span className="font-medium">Actions:</span>
                <div className="whitespace-nowrap text-sm font-medium">
               
                  <Link
                    href={`/dashboard/viewjob/${item.id}`}
                    className="text-green-600 cursor-pointer  mr-3"
                  >
                    View
                  </Link>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-900 cursor-pointer  mr-3"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => requestSort("name")}
                >
                  Name{" "}
                  {sortConfig.key === "name" && (
                    <span>{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                  )}
                </th>
                <th
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => requestSort("email")}
                >
                  Position Apply{" "}
                  {sortConfig.key === "email" && (
                    <span>{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                  )}
                </th>
                  <th
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => requestSort("email")}
                >
                  Education{" "}
                  {sortConfig.key === "email" && (
                    <span>{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                  )}
                </th>
                <th
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => requestSort("status")}
                >
                  Status{" "}
                  {sortConfig.key === "status" && (
                    <span>{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                  )}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedData.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">
                      {item.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">
                      {item.position_applying}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900">
                      {item.education}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                  {item.status}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    
                    <Link
                      href={`/dashboard/applicationview/${item.id}`}
                      className="text-green-600 cursor-pointer  mr-3"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-900 cursor-pointer  mr-3"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 flex items-center justify-between border-t border-gray-200">
          <div className="text-sm text-gray-700">
            Showing{" "}
            <span className="font-medium">
              {(currentPage - 1) * itemsPerPage + 1}
            </span>{" "}
            to{" "}
            <span className="font-medium">
              {Math.min(currentPage * itemsPerPage, sortedData.length)}
            </span>{" "}
            of <span className="font-medium">{sortedData.length}</span> results
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border rounded-md text-sm disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="px-3 py-1 border rounded-md text-sm disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
