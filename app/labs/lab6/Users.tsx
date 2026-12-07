"use client";

import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import * as client from "../../(kambaz)/account/client";
import type { User } from "../../(kambaz)/account/users/page";
import PeopleDetails from "../../(kambaz)/courses/[cid]/people/Details";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [showUserId, setShowUserId] = useState<string | null>(null);

  const fetchUsers = async () => {
    setUsers(await client.findAllUsers());
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filterUsersByRole = async (role: string) => {
    setRole(role);
    setUsers(role ? await client.findUsersByRole(role) : await client.findAllUsers());
  };

  const filterUsersByName = async (name: string) => {
    setName(name);
    setUsers(name ? await client.findUsersByPartialName(name) : await client.findAllUsers());
  };

  const createUser = async () => {
    const user = await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      section: "S101",
      role: "STUDENT",
    });
    setUsers([...users, user]);
  };

  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      {showUserId && (
        <PeopleDetails
          uid={showUserId}
          onClose={() => {
            setShowUserId(null);
            fetchUsers();
          }}
        />
      )}
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          id="wd-lab6-add-user"
          onClick={createUser}
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
        >
          <FaPlus className="me-1 inline" /> Users
        </button>
        <input
          placeholder="Search people"
          value={name}
          onChange={(e) => filterUsersByName(e.target.value)}
          className="rounded border border-neutral-300 px-2 py-1"
        />
        <select
          value={role}
          onChange={(e) => filterUsersByRole(e.target.value)}
          className="rounded border border-neutral-300 px-2 py-1"
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
        <a id="wd-lab6-users-link" href={`${HTTP_SERVER}/api/users`} className="text-blue-700 underline">
          /api/users
        </a>
      </div>
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="cursor-pointer p-2 text-blue-700" onClick={() => setShowUserId(user._id)}>
                {user.firstName} {user.lastName}
              </td>
              <td className="p-2">{user.role}</td>
              <td className="p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
