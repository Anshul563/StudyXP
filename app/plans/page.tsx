"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function PlansPage() {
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
        <Loader2 className="animate-spin text-violet-600 w-10 h-10" />
      </div>
    );
  }

  if (plans.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
        <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-3">
          No Plans Available Yet 💤
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Please check back later or contact the admin.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 px-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 flex flex-col items-center justify-center">
      {/* 🌟 Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto mb-16 space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          Simple Pricing,{" "}
          <span className="text-violet-600">Powerful Results</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Choose the plan that fits your study goals. Upgrade anytime for
          unlimited access and premium benefits.
        </p>
      </motion.div>

      {/* 📦 Plans Grid */}
      <div className="grid gap-8 md:grid-cols-3 max-w-7xl w-full">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative group"
          >
            {/* Popular Badge */}
            {plan.billingType === "yearly" && (
              <div className="absolute -top-4 left-0 right-0 mx-auto w-32 bg-violet-600 text-white text-xs font-bold uppercase py-1 rounded-full text-center shadow-md z-20">
                Most Popular
              </div>
            )}

            <Card
              className={cn(
                "h-full flex flex-col justify-between transition-all duration-300 border-2",
                plan.billingType === "yearly"
                  ? "border-violet-600 shadow-2xl scale-100 bg-white dark:bg-gray-900"
                  : "border-gray-200 dark:border-gray-800 hover:border-violet-300 hover:shadow-lg bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm"
              )}
            >
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
                  {plan.title}
                </CardTitle>
                <CardDescription className="text-sm text-gray-500 dark:text-gray-400">
                  {plan.desc || "Upgrade to unlock more power."}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                    ₹{plan.price}
                  </span>
                  <span className="text-gray-500 text-sm font-medium">
                    / {plan.billingType}
                  </span>
                </div>

                {plan.features && plan.features.length > 0 && (
                  <ul className="space-y-3">
                    {plan.features.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3 text-sm">
                        <Check className="w-4 h-4 text-violet-600" />
                        <span className="text-gray-700 dark:text-gray-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>

              <CardFooter>
                <Button
                  onClick={() => router.push(`/checkout/${plan.id}`)}
                  className={cn(
                    "w-full py-6 text-base font-semibold transition-all",
                    plan.billingType === "yearly"
                      ? "bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-200 dark:shadow-none text-white"
                      : "border border-gray-300 dark:border-gray-700 hover:bg-violet-50 hover:text-violet-700 dark:hover:bg-gray-800 dark:text-white"
                  )}
                >
                  {plan.billingType === "lifetime"
                    ? "Buy Lifetime Access"
                    : plan.billingType === "yearly"
                    ? "Upgrade to Yearly"
                    : "Subscribe Now"}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Have questions?{" "}
          <span className="text-violet-600 font-medium cursor-pointer hover:underline">
            Contact our support team
          </span>
        </p>
      </div>
    </div>
  );
}
