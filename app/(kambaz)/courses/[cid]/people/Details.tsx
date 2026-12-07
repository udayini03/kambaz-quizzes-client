"use client";

import { useEffect, useState } from "react";
import { FaCheck, FaUserCircle } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import type { User } from "../../../account/users/page";

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [user, setUser] = useState<Partial<User>>({});
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      if (!uid) return;
      const next = await client.findUserById(uid);
      setUser(next ?? {});
      setName(`${next?.firstName ?? ""} ${next?.lastName ?? ""}`.trim());
    };
    fetchUser();
  }, [uid]);

  if (!uid) return null;

  const saveUser = async () => {
    const [firstName, ...rest] = name.split(" ");
    const lastName = rest.join(" ") || user.lastName;
    const updatedUser = { ...user, firstName, lastName, _id: uid };
    await client.updateUser(updatedUser);
    setUser(updatedUser);
    setEditing(false);
    onClose();
  };

  const deleteUser = async (uid: string) => {
    await client.deleteUser(uid);
    onClose();
  };

  return (
    <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-80 overflow-y-auto bg-white p-4 shadow-lg">
      <button onClick={onClose} type="button" className="wd-close-details float-end">
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="mx-auto text-8xl text-neutral-500" />
      </div>
      <hr className="my-2" />
      <div className="mb-2 text-lg text-red-700">
        {!editing && (
          <FaPencil onClick={() => setEditing(true)} className="wd-edit float-end mt-1 cursor-pointer" />
        )}
        {editing && (
          <FaCheck onClick={saveUser} className="wd-save float-end mt-1 cursor-pointer" />
        )}
        {!editing && (
          <div onClick={() => setEditing(true)} className="wd-name cursor-pointer">
            {user.firstName} {user.lastName}
          </div>
        )}
        {editing && (
          <input
            onChange={(e) => setName(e.target.value)}
            defaultValue={`${user.firstName ?? ""} ${user.lastName ?? ""}`}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveUser();
            }}
            className="wd-edit-name w-3/4 rounded border border-neutral-300 px-2 py-1 text-base text-black"
          />
        )}
      </div>
      <label htmlFor="wd-user-email" className="block text-sm font-semibold">
        Email:
      </label>
      <input
        id="wd-user-email"
        type="email"
        value={user.email ?? ""}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        className="mb-2 w-full rounded border border-neutral-300 px-2 py-1 text-sm"
      />
      <label htmlFor="wd-user-role" className="block text-sm font-semibold">
        Role:
      </label>
      <select
        id="wd-user-role"
        value={user.role ?? "STUDENT"}
        onChange={(e) => setUser({ ...user, role: e.target.value })}
        className="mb-2 w-full rounded border border-neutral-300 px-2 py-1 text-sm"
      >
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
      <br />
      <b>Section:</b> <span className="wd-section">{user.section}</span>
      <br />
      <b>Total Activity:</b> <span className="wd-total-activity">{user.totalActivity}</span>
      <hr className="my-2" />
      <button
        onClick={() => deleteUser(uid)}
        type="button"
        className="wd-delete float-end ms-2 rounded bg-red-600 px-3 py-1.5 text-sm text-white"
      >
        Delete
      </button>
      <button
        onClick={onClose}
        type="button"
        className="wd-cancel float-end rounded bg-neutral-200 px-3 py-1.5 text-sm"
      >
        Cancel
      </button>
    </div>
  );
}
