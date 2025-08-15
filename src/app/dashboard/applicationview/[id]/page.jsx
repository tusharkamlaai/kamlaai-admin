"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import Token from "@/token";
import APIKey from "@/constant";
import Link from "next/link";

const page = () => {
  const router = useRouter();

  const [data, setdata] = useState("");
  const [downloadResume, setdownloadResume] = useState("");
  const [status, setStatus] = useState("");
  const params = useParams();
  const _id = params.id;
  console.log(_id);

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  useEffect(() => {
    getApplicationdatawithid();
    getResume();
  }, []);

  const getApplicationdatawithid = () => {
    axios
      .get(`${APIKey}/api/admin/applications/${_id}`, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then((res) => {
        console.log(res.data.application);
        setdata(res.data.application);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const getResume = () => {
    axios
      .get(`${APIKey}/api/applications/${_id}/resume-url`, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then((res) => {
        console.log(res.data);
        setdownloadResume(res.data.url);
        setStatus(res.data.status);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const authHeader = {
    Authorization: `Bearer ${Token}`,
  };

  const handleChange = () => {
    if (!status) return;
    axios
      .patch(
        `${APIKey}/api/admin/applications/${_id}`,
        { status }, // <-- BODY
        { headers: authHeader } // <-- CONFIG
      )
      .then((res) => {
        // Update local UI without a refetch
        setdata((prev) => (prev ? { ...prev, status } : prev));
        console.log("Status updated:", res.data);
      })
      .catch((err) => {
        console.error("Error updating status:", err);
      });
  };

  return (
    <>
      <p>{data.name}</p>

      <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => router.back("/dashboard/applicationlist")}
          className="cursor-pointer mb-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg shadow-md transition duration-200"
        >
          Back
        </button>
        <div className="max-w-3xl mx-auto">
          <div className="bg-white shadow-xl rounded-lg overflow-hidden">
            {/* Header */}
            <div className="bg-teal-600 py-5 px-6">
              <h1 className="text-xl font-semibold text-white">
                Application Preview
              </h1>
            </div>

            {/* Application Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Candidate Info */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">
                  {data.name}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    {data.email}
                  </span>
                  <span className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    {data.phone}
                  </span>
                  <span className="flex items-center">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    {data.city}, {data.location}
                  </span>
                </div>
              </div>

              {/* Application Details */}
              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Application Details
                </h3>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Position Applied
                    </p>
                    <p className="mt-1 text-gray-600">
                      {data.position_applying}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Expected Salary
                    </p>
                    <p className="mt-1 text-gray-600">{data.expected_salary}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Education
                    </p>
                    <p className="mt-1 text-gray-600">{data.education}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Applied At
                    </p>
                    <p className="mt-1 text-gray-600">
                      {formatDate(data.applied_at)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {" "}
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Skills
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">{data.skills}</div>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Experience
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {data.experience}
                  </div>
                </div>
              </div>

              {/* Cover Letter */}
              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Cover Letter
                </h3>
                <p className="mt-2 text-gray-600 whitespace-pre-line">
                  {data.cover_letter || "No cover letter provided"}
                </p>
              </div>

              {/* Resume */}
              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-lg mb-5 font-semibold text-gray-900">
                  Resume
                </h3>
                <Link
                  href={downloadResume}
                  target="_blank"
                  className="cursor-pointer mb-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg shadow-md transition duration-200"
                >
                  Download Resume
                </Link>
              </div>

              {/* Status */}
              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Application Status
                </h3>
                <button
                  className={`mb-2 px-5 py-2 rounded-2xl text-white ${
                    data?.status === "pending"
                      ? "bg-yellow-300"
                      : data?.status === "approved"
                      ? "bg-green-800"
                      : data?.status === "rejected"
                      ? "bg-red-600"
                      : data?.status === "reviewed"
                      ? "bg-pink-700"
                      : ""
                  }`}
                >
                  {data?.status || "-"}
                </button>

                <div className="flex items-center gap-3">
                  <select
                    value={data.status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="p-2 border rounded"
                  >
                    <option value="pending">⏳ Pending</option>
                    <option value="reviewed">👍 Reviewed</option>
                    <option value="approved">✅ Approved</option>
                    <option value="rejected">❌ Rejected</option>
                  </select>

                  <button
                    onClick={handleChange}
                    disabled={!status || status === data?.status}
                    className="cursor-pointer px-6 py-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-medium rounded-lg shadow-md transition duration-200"
                  >
                    Submit New Status
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
