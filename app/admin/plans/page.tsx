"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Trash2, PlusCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export default function AdminPlansPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  // Form fields
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [billingType, setBillingType] = useState("monthly");
  const [features, setFeatures] = useState<string[]>([""]);

  // Fetch plans
  useEffect(() => {
    const fetchPlans = async () => {
      const snap = await getDocs(collection(db, "plans"));
      setPlans(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    };
    fetchPlans();
  }, []);

  // Add new feature input
  const addFeatureField = () => setFeatures([...features, ""]);

  // Update a feature text
  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };

  // Delete a feature
  const removeFeature = (index: number) => {
    const newFeatures = features.filter((_, i) => i !== index);
    setFeatures(newFeatures);
  };

  // Add new plan
  const addPlan = async () => {
    if (!title || !price) return alert("⚠️ Please fill all required fields.");

    await addDoc(collection(db, "plans"), {
      title,
      desc,
      price,
      billingType,
      features: features.filter((f) => f.trim() !== ""),
      createdAt: serverTimestamp(),
    });

    setTitle("");
    setDesc("");
    setPrice("");
    setBillingType("monthly");
    setFeatures([""]);
    setOpen(false);

    alert("✅ Plan added successfully!");
  };

  // Delete plan
  const deletePlan = async (id: string) => {
    if (confirm("Delete this plan?")) {
      await deleteDoc(doc(db, "plans", id));
      setPlans(plans.filter((p) => p.id !== id));
    }
  };

  // Loading State
  if (loading)
    return (
      <div className="flex justify-center mt-10">
        <Loader2 className="animate-spin text-white" size={30} />
      </div>
    );

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Manage Plans</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <PlusCircle size={16} className="mr-2" /> Create Plan
            </Button>
          </DialogTrigger>

          {/* Modal Content */}
          <DialogContent className="max-w-lg bg-white/10 backdrop-blur-md border border-white/20 text-white">
            <DialogHeader>
              <DialogTitle className="text-2xl font-semibold mb-2">
                Create New Plan
              </DialogTitle>
            </DialogHeader>

            <div className="flex flex-col gap-3">
              <Input
                placeholder="Plan Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-white/20 text-white"
              />
              <Textarea
                placeholder="Description"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="bg-white/20 text-white"
              />
              <Input
                placeholder="Price (₹)"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="bg-white/20 text-white"
                type="number"
              />

              <div>
                <Label className="text-white mb-1">Billing Type</Label>
                <RadioGroup
                  value={billingType}
                  onValueChange={setBillingType}
                  className="flex gap-4 mt-1"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="monthly" id="monthly" />
                    <Label htmlFor="monthly">Monthly</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yearly" id="yearly" />
                    <Label htmlFor="yearly">Yearly</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="lifetime" id="lifetime" />
                    <Label htmlFor="lifetime">Lifetime</Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Features Section */}
              <div>
                <Label className="text-white">Features</Label>
                {features.map((f, index) => (
                  <div key={index} className="flex gap-2 mt-2">
                    <Input
                      value={f}
                      placeholder={`Feature ${index + 1}`}
                      onChange={(e) => updateFeature(index, e.target.value)}
                      className="bg-white/20 text-white flex-1"
                    />
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => removeFeature(index)}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                ))}
                <Button
                  onClick={addFeatureField}
                  size="sm"
                  className="mt-3 bg-blue-600 hover:bg-blue-700"
                >
                  + Add Feature
                </Button>
              </div>

              <Button
                onClick={addPlan}
                className="mt-4 bg-green-600 hover:bg-green-700"
              >
                Save Plan
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Plans List */}
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
        {plans.length === 0 ? (
          <p className="text-white/60">No plans found.</p>
        ) : (
          plans.map((p) => (
            <div
              key={p.id}
              className="flex justify-between items-center border-b border-white/10 py-3 text-white"
            >
              <div>
                <h2 className="font-semibold text-lg">{p.title}</h2>
                <p className="text-sm text-white/70">₹{p.price} ({p.billingType})</p>
                <ul className="text-xs text-white/60 mt-1">
                  {p.features?.map((f: string, i: number) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>
              </div>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => deletePlan(p.id)}
                className="bg-red-600 hover:bg-red-700"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
