"use client";

import React, { useEffect, useState } from "react";
import { getUsers } from "@/services/operations/userDataApi"
import UserTable from "@/components/organisms/user-table/UserTable";


export default function UserDataPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const users = await getUsers();
        console.log("Fetched users:", users);
        setData(users);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
  
    fetchUsers();
  }, []);


  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Dummy Users Table</h1>

      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-md">
        <UserTable data={data} />
      </div>

      {data.length === 0 && (
        <p className="text-center mt-4 text-gray-500">Loading users...</p>
      )}
    </div>
  );
}
