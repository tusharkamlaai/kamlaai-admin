"use client";

import APIKey from "@/constant";
import Token from "@/token";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

const page = () => {
  const [title, settitle] = useState("");
  const [description, setdescription] = useState("");
  const [requirements, setrequirements] = useState("");
  const [skills, setskills] = useState("");
  const [location, setlocation] = useState("");
  const [salary_range, setsalary_range] = useState("");
  const [qualifications, setqualifications] = useState("");
  const [is_active, setis_active] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  console.log(is_active, ";;");
  const params = useParams();
  const router = useRouter();
  let _id = params.id;

  useEffect(() => {
    getJobsData();
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    let data = {
      title: title,
      description: description,
      requirements: requirements,
      skills: skills,
      location: location,
      salary_range: salary_range,
      qualifications: qualifications,
      is_active: is_active,
    };

    axios
      .put(`${APIKey}/api/jobs/${_id}`, data, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then((res) => {
        console.log(res);
        Swal.fire({
          title: "Job Updated successfully",
          icon: "success",
        });
        router.push("/dashboard/joblist");
      })
      .catch((err) => {
        console.log(err.response.data.error.fieldErrors);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text:
            err.response.data.error.fieldErrors.description ||
            err.response.data.error.fieldErrors.qualifications ||
            err.response.data.error.fieldErrors.title,
          footer: '<a href="#">Why do I have this issue?</a>',
        });
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const getJobsData = () => {
    axios
      .get(`${APIKey}/api/jobs/${_id}`, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then((res) => {
        console.log(res.data.job.is_active, "//");
        settitle(res.data.job.title);
        setdescription(res.data.job.description);
        setrequirements(res.data.job.requirements);
        setskills(res.data.job.skills);
        setlocation(res.data.job.location);
        setsalary_range(res.data.job.salary_range);
        setqualifications(res.data.job.qualifications);
        setis_active(res.data.job.is_active);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50  px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => router.push("/dashboard/joblist")}
          disabled={isLoading}
          type="submit"
          className={`px-8 py-3 cursor-pointer bg-teal-600 rounded-lg text-sm font-medium
                   text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2
                    focus:ring-teal-500 transition duration-200 shadow-md hover:shadow-lg `}
        >
          Back
        </button>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900">
              Post a New Job
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              Fill in the details to find your perfect candidate
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-lg overflow-hidden">
            <div className="bg-teal-600 py-5 px-6">
              <h2 className="text-xl font-semibold text-white">
                Job Information
              </h2>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Job Title <span className="text-rose-500">*</span>
                  </label>
                  <input
                    value={title}
                    onChange={(e) => settitle(e.target.value)}
                    type="text"
                    name="title"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-200"
                    placeholder="e.g. Marketing Manager"
                    required
                  />
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setdescription(e.target.value)}
                    name="description"
                    rows="2"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-200"
                    placeholder="Detailed job description and responsibilities..."
                    required
                  />
                </div>

                {/* Requirements */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Requirements
                  </label>
                  <textarea
                    value={requirements}
                    onChange={(e) => setrequirements(e.target.value)}
                    name="requirements"
                    rows="2"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-200"
                    placeholder="Required experience, certifications, etc."
                  />
                </div>

                {/* Skills */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Key Skills
                  </label>
                  <input
                    value={skills}
                    onChange={(e) => setskills(e.target.value)}
                    type="text"
                    name="skills"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-200"
                    placeholder="SEO, Content Creation, Analytics"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Job Location
                  </label>
                  <div className="relative">
                    <input
                      value={location}
                      onChange={(e) => setlocation(e.target.value)}
                      type="text"
                      name="location"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-200"
                      placeholder="City or Remote"
                    />
                  </div>
                </div>

                {/* Salary Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Salary Range
                  </label>
                  <input
                    value={salary_range}
                    onChange={(e) => setsalary_range(e.target.value)}
                    type="text"
                    name="salary_range"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-200"
                    placeholder="$70,000 - $90,000"
                  />
                </div>

                {/* Qualifications */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Qualifications
                  </label>
                  <input
                    value={qualifications}
                    onChange={(e) => setqualifications(e.target.value)}
                    type="text"
                    name="qualifications"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-200"
                    placeholder="Bachelor's degree or equivalent"
                  />
                </div>

                {/* Active Status */}
                <div className="flex items-center sm:col-span-2 pt-4">
                  <div className="flex items-center h-5">
                    <input
                      type="checkbox"
                      name="is_active"
                      className="h-5 w-5 text-teal-600 rounded focus:ring-teal-500 border-gray-300"
                      id="is_active"
                      checked={is_active}
                      onChange={(e) => setis_active(e.target.checked)}
                    />
                  </div>
                  <label
                    htmlFor="is_active"
                    className="ml-3 text-sm text-gray-700"
                  >
                    Publish this job posting immediately
                  </label>
                </div>
              </div>

              <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                <button
                  disabled={isLoading}
                  type="submit"
                  className={`px-8 py-3 cursor-pointer bg-teal-600 rounded-lg text-sm font-medium
                   text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2
                    focus:ring-teal-500 transition duration-200 shadow-md hover:shadow-lg ${
                      isLoading
                        ? "bg-teal-400 cursor-not-allowed"
                        : "bg-teal-600 hover:bg-teal-700 cursor-pointer"
                    }`}
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    "Post Update"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
