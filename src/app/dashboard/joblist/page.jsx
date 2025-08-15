"use client";

import APIKey from "@/constant";
import Token from "@/token";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Table from "./Table";

const page = () => {
  const [data, setData] = useState([]);
  const [id, setid] = useState("");

  useEffect(() => {
    getJobsList();
  }, []);

  const getJobsList = () => {
    axios
      .get(`${APIKey}/api/jobs/admin/all/list`, {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      })
      .then((res) => {
        console.log(res.data.jobs, "&&&");
        setData(res.data.jobs);
        setid(res.data.jobs.id);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">All Jobs List</h1>
        <p className="mt-2 text-lg text-gray-600">
          See Active and Deactive Jobs
        </p>
      </div>
      <Table data={data} getJobsList={getJobsList} />
    </div>
  );
};

export default page;
