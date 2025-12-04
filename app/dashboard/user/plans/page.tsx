"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export default function UserPlansPage() {
  const router = useRouter();
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const snap = await getDocs(collection(db, "plans"));
        const fetchedPlans = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setPlans(fetchedPlans);
      } catch (error) {
        console.error("Error fetching plans:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-600 to-indigo-700 text-white">
        <Loader2 className="w-10 h-10 animate-spin" />
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-br from-violet-600 to-indigo-700 text-white p-8">
        <h2 className="text-3xl font-bold mb-4">No Plans Available 😴</h2>
        <p className="text-white/80 mb-6 max-w-lg">
          It looks like there are no active plans right now. Please check back
          later or contact support.
        </p>
        <Button
          onClick={() => router.push("/dashboard/user")}
          className="bg-white text-black hover:bg-gray-100"
        >
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 to-indigo-700 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Choose Your StudyPro+ Plan
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 flex flex-col justify-between transition hover:scale-105 duration-300"
          >
            <div>
              <h2 className="text-2xl font-bold mb-2">{plan.title}</h2>
              <p className="text-3xl font-semibold mb-4">
                ₹{plan.price}{" "}
                <span className="text-sm text-white/70">
                  / {plan.billingType || "month"}
                </span>
              </p>
              <ul className="space-y-2 text-sm text-white/80 mb-4">
                {plan.features?.length > 0 ? (
                  plan.features.map((feature: string, i: number) => (
                    <li key={i}>✅ {feature}</li>
                  ))
                ) : (
                  <li className="text-white/60">No features listed</li>
                )}
              </ul>
            </div>

            <Button
              onClick={() => router.push(`/checkout/${plan.id}`)}
              className="mt-4 bg-white text-black hover:bg-gray-100 font-medium"
            >
              Get Started
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
