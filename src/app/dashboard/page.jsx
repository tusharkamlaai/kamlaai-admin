"use client";

import APIKey from "@/constant";
import Token from "@/token";
import axios from "axios";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [applications_per_job, setapplications_per_job] = useState([]);
  const [totalJobs,setTotalJobs] = useState('')
  const [userCount,setusercount] = useState('')

  useEffect(() => {
    getAllCount();
  }, []);

  const getAllCount = () => {
    axios
      .get(`${APIKey}/api/admin/stats`, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then((res) => {
        console.log(res.data);
        setapplications_per_job(res.data.applications_per_job);
        setTotalJobs(res.data.total_jobs)
        setusercount(res.data.total_users);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Stats Cards */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">
            Total Applications
          </h3>

          {applications_per_job.length > 0 ? (
            applications_per_job.map((items, index) => {
              return (
                <p key={index} className="text-2xl font-bold mt-2">
                  {items.applications_count}
                </p>
              );
            })
          ) : (
            <p className="text-2xl font-bold mt-2">Loading...</p>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total Users</h3>
          <p className="text-2xl font-bold mt-2">{userCount ? userCount:"Loading..."}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500 text-sm font-medium">Total Jobs</h3>
          <p className="text-2xl font-bold mt-2">{totalJobs?totalJobs:"Loading..."}</p>

        </div>

       
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Recent Activity
        </h2>
        {/* Activity content would go here */}
      </div>
    </div>
  );
}
