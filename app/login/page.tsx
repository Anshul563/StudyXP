"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signInWithGoogle } from "@/lib/auth";
import { auth, db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Mail, Lock, Loader2, X } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);

  // 🧠 Handle Login with Role Check
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // 🔍 Check user role in Firestore
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const role = docSnap.data().role || "user";

        if (role === "admin") {
          router.push("/admin");
        } else {
          router.push("/dashboard/user");
        }
      } else {
        // No user doc? Create default
        await setDoc(docRef, {
          uid: user.uid,
          name: user.displayName || "User",
          email: user.email,
          role: "user",
          createdAt: new Date(),
        });
        router.push("/dashboard/user");
      }
    } catch (err: any) {
      alert(err.message || "Login failed!");
    } finally {
      setLoading(false);
    }
  };

  // 🔑 Forgot Password Handler
  const handleForgotPassword = async () => {
    if (!email) {
      alert("Please enter your email first.");
      return;
    }
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset link sent to your email!");
      setForgotMode(false);
    } catch (err: any) {
      alert(err.message || "Error sending reset email!");
    } finally {
      setLoading(false);
    }
  };

  // 🟢 Google Login with Role Check
  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const user = await signInWithGoogle();

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        // If first time login, create new user document
        await setDoc(docRef, {
          uid: user.uid,
          name: user.displayName || "User",
          email: user.email,
          photoUrl: user.photoURL,
          role: "user",
          createdAt: new Date(),
          provider: "google",
        });
      }

      const role = docSnap.data()?.role || "user";
      if (role === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard/user");
      }
    } catch (err) {
      alert("Google login failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-700 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl w-full max-w-md p-6"
      >
        <div className="flex justify-end w-full">
          <Button variant={"ghost"} onClick={() => router.push("/")}>
            <X />
          </Button>
        </div>

        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-2">
            <Image src={"/logo.png"} alt="logo" width={40} height={40} />
          </div>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-center">
            {forgotMode
              ? "Reset your password"
              : "Login to continue your learning journey"}
          </p>
        </div>

        {/* Form */}
        {!forgotMode ? (
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">
                Email
              </Label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="text-gray-700 dark:text-gray-300">
                Password
              </Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="pl-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="text-right">
              <button
                type="button"
                className="text-sm text-violet-600 hover:underline"
                onClick={() => setForgotMode(true)}
              >
                Forgot Password?
              </button>
            </div>

            <Button
              type="submit"
              className="w-full bg-violet-600 hover:bg-violet-700 text-white"
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>
        ) : (
          <div className="space-y-5">
            <div>
              <Label htmlFor="resetEmail" className="text-gray-700 dark:text-gray-300">
                Email Address
              </Label>
              <Input
                id="resetEmail"
                type="email"
                placeholder="Enter your email to reset password"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <Button
              onClick={handleForgotPassword}
              className="w-full bg-violet-600 hover:bg-violet-700 text-white"
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
              {loading ? "Sending..." : "Send Reset Link"}
            </Button>

            <button
              onClick={() => setForgotMode(false)}
              className="text-sm text-gray-600 dark:text-gray-400 hover:underline w-full text-center block mt-3"
            >
              Back to Login
            </button>
          </div>
        )}

        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300 dark:border-gray-700"></div>
          <span className="mx-4 text-gray-500 dark:text-gray-400 text-sm">OR</span>
          <div className="flex-grow border-t border-gray-300 dark:border-gray-700"></div>
        </div>

        <Button
          onClick={handleGoogleLogin}
          variant="outline"
          className="w-full border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-white"
          disabled={loading}
        >
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            alt="Google"
            className="w-5 h-5 mr-2"
          />
          {loading ? "Please wait..." : "Continue with Google"}
        </Button>

        <p className="text-center text-gray-500 dark:text-gray-400 mt-6 text-sm">
          Don’t have an account?{" "}
          <button
            onClick={() => router.push("/register")}
            className="text-violet-600 hover:underline font-medium"
          >
            Create one
          </button>
        </p>
      </motion.div>
    </div>
  );
}
