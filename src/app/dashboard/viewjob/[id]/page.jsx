"use client";

import APIKey from "@/constant";
import Token from "@/token";
import axios from "axios";
// import { useParams } from "next/router";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";

const JobView = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState(".");
  const [skills, setSkills] = useState("");
  const [location, setLocation] = useState("");
  const [salaryRange, setSalaryRange] = useState("");
  const [qualification, setqualification] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [postedDate, setposteddate] = useState("");

  const params = useParams();
  const _id = params.id;
  const router = useRouter();
  console.log(_id, "999");

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  useEffect(() => {
    getJobsList();
  }, []);

  const getJobsList = () => {
    axios
      .get(`${APIKey}/api/jobs/${_id}`, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then((res) => {
        setTitle(res.data.job.title);
        setDescription(res.data.job.description);
        setRequirements(res.data.job.requirements);
        setSkills(res.data.job.skills);
        setLocation(res.data.job.location);
        setSalaryRange(res.data.job.salary_range);
        setIsActive(res.data.job.is_active);
        setqualification(res.data.job.qualifications);
        console.log(res.data.job);
        setposteddate(res.data.job.created_at);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 ">
      <button
        onClick={() => router.push("/dashboard/joblist")}
        className="cursor-pointer mb-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg shadow-md transition duration-200"
      >
        Back
      </button>
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow-xl rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-teal-600 py-5 px-6">
            <h1 className="text-xl font-semibold text-white">Job Preview</h1>
          </div>

          {/* Job Content */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Title and Basic Info */}
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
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
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {location}
                </span>
                <span className="flex items-center text-teal-600 font-medium">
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
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {salaryRange}
                </span>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                    isActive
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Job Description
              </h3>
              <p className="mt-2 text-gray-600 whitespace-pre-line">
                {description}
              </p>
            </div>

            {/* Requirements */}
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Requirements
              </h3>
              <ul className="mt-2 text-gray-600 list-disc list-inside">
                {requirements.split(", ").map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Key Skills
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {skills.split(", ").map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Qualifications */}
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Qualifications
              </h3>
              <div className="mt-2 text-gray-600">{qualification}</div>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Posted Date
              </h3>
              <div className="mt-2 text-gray-600">{formatDate(postedDate)}</div>
            </div>

            {/* Apply Button */}
            <div className="border-t border-gray-200 pt-6">
              {/* <button className="w-full px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg shadow-md transition duration-200">
                Apply Now
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobView;
