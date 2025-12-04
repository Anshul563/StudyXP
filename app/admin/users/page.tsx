"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, updateDoc, doc, deleteDoc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2, ShieldCheck } from "lucide-react";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const snap = await getDocs(collection(db, "users"));
      setUsers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    };
    fetchUsers();
  }, []);

  const makeAdmin = async (id: string) => {
    await updateDoc(doc(db, "users", id), { role: "admin" });
    alert("User promoted to admin!");
  };

  const deleteUser = async (id: string) => {
    if (confirm("Delete this user?")) {
      await deleteDoc(doc(db, "users", id));
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  if (loading)
    return (
      <div className="flex justify-center mt-10">
        <Loader2 className="animate-spin text-white" size={30} />
      </div>
    );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-white">Manage Users</h1>
      <div className="overflow-x-auto bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
        <table className="w-full text-left text-white">
          <thead>
            <tr className="border-b border-white/20 text-sm text-white/70">
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Role</th>
              <th className="p-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-white/10">
                <td className="p-2">{u.name || "—"}</td>
                <td className="p-2">{u.email}</td>
                <td className="p-2 capitalize">{u.role || "user"}</td>
                <td className="p-2 flex gap-2 justify-end">
                  {u.role !== "admin" && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => makeAdmin(u.id)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <ShieldCheck size={16} className="mr-1" /> Make Admin
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => deleteUser(u.id)}
                    className="bg-red-600 hover:bg-red-700"
                  >
                    <Trash2 size={16} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
