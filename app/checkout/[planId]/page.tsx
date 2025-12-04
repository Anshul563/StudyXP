"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2, Check } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { motion } from "framer-motion";

export default function CheckoutPage() {
  const { planId } = useParams();
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  // 🧠 Check Auth + Fetch Plan Details
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (u) => {
      if (!u) {
        router.push("/login");
        return;
      }
      setUser(u);

      if (planId) {
        const snap = await getDoc(doc(db, "plans", planId as string));
        if (snap.exists()) {
          setPlan(snap.data());
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router, planId]);

  // 💳 Handle Payment Simulation
  const handlePayment = async () => {
    setProcessing(true);
    try {
      // Simulate payment process
      await new Promise((resolve) => setTimeout(resolve, 2000));

      await updateDoc(doc(db, "users", user.uid), {
        planId,
        planName: plan.title,
        planPrice: plan.price,
        planBillingType: plan.billingType,
        planExpires:
          plan.billingType === "lifetime"
            ? null
            : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      });

      alert(`✅ Successfully subscribed to ${plan.title}!`);
      router.push("/dashboard/user/plans");
    } catch (err) {
      console.error(err);
      alert("Payment failed, please try again.");
    } finally {
      setProcessing(false);
    }
  };

  // ⏳ Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-600 to-indigo-700 text-white">
        <Loader2 className="w-10 h-10 animate-spin" />
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-violet-600 to-indigo-700 text-white text-center p-6">
        <h2 className="text-2xl font-bold mb-3">Plan not found 😕</h2>
        <p className="text-white/70 mb-6">Please go back and choose a valid plan.</p>
        <Button onClick={() => router.push("/plans")} variant="secondary">
          Back to Plans
        </Button>
      </div>
    );
  }

  // 🧾 Display Plan Details
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-violet-600 to-indigo-700 text-white px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="bg-white/10 backdrop-blur-lg border border-white/20 text-white rounded-2xl shadow-xl">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center mb-1">
              {plan.title}
            </CardTitle>
            <p className="text-center text-white/70 text-sm">{plan.desc}</p>
          </CardHeader>

          <Separator className="my-4 bg-white/20" />

          <CardContent>
            <div className="text-center mb-6">
              <span className="text-5xl font-extrabold">₹{plan.price}</span>
              <span className="text-sm text-white/70">
                {" "}
                / {plan.billingType || "month"}
              </span>
            </div>

            {plan.features && plan.features.length > 0 && (
              <ul className="space-y-3">
                {plan.features.map((feature: string, i: number) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <Check className="text-green-400 w-4 h-4" /> {feature}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>

          <CardFooter className="flex flex-col items-center gap-3">
            <Button
              onClick={handlePayment}
              disabled={processing}
              className="w-full bg-white text-black hover:bg-gray-100 font-semibold py-6 text-base rounded-xl"
            >
              {processing ? "Processing Payment..." : "Confirm & Pay"}
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push("/plans")}
              className="text-white border-white/40 hover:bg-white/10"
            >
              Cancel
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
