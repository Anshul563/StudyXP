"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { doc, getDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";

export default function UserPlansDashboard() {
  const [user, setUser] = useState<any>(null);
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Listen for auth state changes
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      if (!currentUser) {
        router.push("/login");
        return;
      }

      setUser(currentUser);

      const snap = await getDoc(doc(db, "users", currentUser.uid));
      if (snap.exists()) {
        setUserData(snap.data());
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-gray-500">
        Loading your plan details...
      </div>
    );
  }

  return (
    <div className="min-h-screen  flex flex-col items-center justify-center px-6">
      {userData ? (
        <>
          <h1 className="text-4xl font-bold mb-2">
            Welcome, {userData.name ?? user?.displayName ?? "User"} 👋
          </h1>

          <p className=" mb-6 text-center">
            Your current plan:{" "}
            <span className="font-semibold text-yellow-300">
              {userData.plan ? userData.plan.toUpperCase() : "FREE"}
            </span>
          </p>

          {userData.planExpires && (
            <p className="text-sm mb-8">
              Expiry Date:{" "}
              {new Date(
                userData.planExpires.seconds
                  ? userData.planExpires.seconds * 1000
                  : userData.planExpires
              ).toLocaleDateString()}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={() => router.push("/plans")}
              className="bg-white text-black hover:bg-gray-200 font-medium"
            >
              Upgrade / Manage Plan
            </Button>

            <Button
              onClick={handleLogout}
              variant="destructive"
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Logout
            </Button>
          </div>
        </>
      ) : (
        <p className="text-center text-white/70">
          No user data found. Please log in again.
        </p>
      )}
    </div>
  );
}
