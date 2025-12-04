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
import { Textarea } from "@/components/ui/textarea";
import { Loader2, PlusCircle, Trash2, Calendar, Trophy, ImageIcon } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { format } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";

// 🛠️ Helper to safely format dates from Firestore or Strings
const formatDate = (dateInput: any) => {
  if (!dateInput) return "N/A";
  
  try {
    // If it's a Firestore Timestamp (has .seconds)
    if (typeof dateInput === 'object' && dateInput.seconds) {
      return format(new Date(dateInput.seconds * 1000), "MMM d, yyyy");
    }
    // If it's a String or standard Date object
    return format(new Date(dateInput), "MMM d, yyyy");
  } catch (error) {
    return "Invalid Date";
  }
};

export default function AdminChallengesPage() {
  const [challenges, setChallenges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  // Form fields
  const [title, setTitle] = useState("");
  const [reward, setReward] = useState("");
  const [desc, setDesc] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  // 🧠 Fetch challenges
  useEffect(() => {
    const fetchChallenges = async () => {
      try {
        const snap = await getDocs(collection(db, "challenges"));
        setChallenges(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (error) {
        console.error("Error fetching challenges:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchChallenges();
  }, []);

  // ☁️ Upload image to Cloudinary
  const uploadToCloudinary = async (file: File) => {
    const cloudName = "dpipuaqgh"; 
    const preset = "flutter-upload"; 

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", preset);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || "Image upload failed.");
    return data.secure_url;
  };

  // ➕ Create Challenge
  const addChallenge = async () => {
    if (!title || !reward || !desc || !startDate || !endDate || !imageFile) {
      alert("Please fill all fields!");
      return;
    }

    setUploading(true);
    try {
      const imageUrl = await uploadToCloudinary(imageFile);
      
      const newChallenge = {
        title,
        reward,
        desc,
        startDate,
        endDate,
        imageUrl,
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, "challenges"), newChallenge);

      setOpen(false);
      
      // Update local state optimistically
      setChallenges([
        ...challenges,
        { id: docRef.id, ...newChallenge },
      ]);

      // Reset Form
      setTitle("");
      setReward("");
      setDesc("");
      setImageFile(null);
      setStartDate("");
      setEndDate("");
      
      alert("✅ Challenge created successfully!");
    } catch (e) {
      console.error(e);
      alert("Failed to create challenge. Check console for details.");
    } finally {
      setUploading(false);
    }
  };

  // ❌ Delete challenge
  const deleteChallenge = async (id: string) => {
    if (confirm("Delete this challenge? This cannot be undone.")) {
      try {
        await deleteDoc(doc(db, "challenges", id));
        setChallenges(challenges.filter((c) => c.id !== id));
      } catch (error) {
        console.error("Error deleting:", error);
        alert("Failed to delete challenge");
      }
    }
  };

  // 💫 Loading State
  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin text-violet-600" size={40} />
      </div>
    );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Community Challenges</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Create and manage daily quests for students.</p>
        </div>
        <Button
          onClick={() => setOpen(true)}
          className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-200 dark:shadow-none transition-all"
        >
          <PlusCircle size={18} className="mr-2" /> Create Challenge
        </Button>
      </div>

      {/* Challenge Grid */}
      {challenges.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-800">
            <Trophy className="mx-auto h-12 w-12 text-gray-400 mb-3" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">No challenges yet</h3>
            <p className="text-gray-500 dark:text-gray-400">Get started by creating your first challenge.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {challenges.map((c) => (
            <Card 
              key={c.id} 
              className="overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="relative h-48 w-full bg-gray-100 dark:bg-gray-800">
                {c.imageUrl ? (
                  <img
                    src={c.imageUrl}
                    alt={c.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        <ImageIcon size={32} />
                    </div>
                )}
                <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded-full">
                    Active
                </div>
              </div>

              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-1">{c.title}</h2>
                    <span className="flex items-center text-yellow-500 font-bold text-sm bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-md">
                        <Trophy size={14} className="mr-1" /> {c.reward} XP
                    </span>
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-4 min-h-[40px]">
                  {c.desc}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="text-gray-500 dark:text-gray-400 text-xs flex items-center gap-1">
                    <Calendar size={14} />
                    <span>
                        {formatDate(c.startDate)} - {formatDate(c.endDate)}
                    </span>
                  </div>

                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => deleteChallenge(c.id)}
                    className="h-8 w-8 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* 🧩 Create Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white">
          <DialogHeader>
            <DialogTitle className="text-xl">Create New Challenge</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div>
              <Label className="text-gray-700 dark:text-gray-300">Title</Label>
              <Input
                placeholder="Ex: 7-Day Focus Streak"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1.5 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
              />
            </div>

            <div>
              <Label className="text-gray-700 dark:text-gray-300">Description</Label>
              <Textarea
                placeholder="Explain what students need to do..."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="mt-1.5 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 resize-none"
              />
            </div>

            <div>
              <Label className="text-gray-700 dark:text-gray-300">Reward (XP)</Label>
              <Input
                type="number"
                placeholder="500"
                value={reward}
                onChange={(e) => setReward(e.target.value)}
                className="mt-1.5 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-gray-700 dark:text-gray-300">Start Date</Label>
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="mt-1.5 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 w-full block"
                />
              </div>
              <div>
                <Label className="text-gray-700 dark:text-gray-300">End Date</Label>
                <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="mt-1.5 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 w-full block"
                />
              </div>
            </div>

            <div>
              <Label className="text-gray-700 dark:text-gray-300">Cover Image</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                className="mt-1.5 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 cursor-pointer"
              />
            </div>

            <div className="pt-2">
                <Button
                onClick={addChallenge}
                disabled={uploading}
                className="w-full bg-violet-600 hover:bg-violet-700 text-white"
                >
                {uploading ? (
                    <>
                    <Loader2 className="animate-spin mr-2" size={16} />
                    Uploading Assets...
                    </>
                ) : (
                    "Create Challenge"
                )}
                </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}