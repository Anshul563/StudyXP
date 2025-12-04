"use client";

import { Users, CreditCard, Trophy } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminPage() {
  const stats = [
    {
      title: "Total Users",
      value: "248",
      icon: <Users className="text-blue-400" size={22} />,
      color: "from-blue-500 to-cyan-400",
    },
    {
      title: "Active Plans",
      value: "32",
      icon: <CreditCard className="text-violet-400" size={22} />,
      color: "from-violet-500 to-indigo-400",
    },
    {
      title: "Community Challenges",
      value: "7",
      icon: <Trophy className="text-yellow-400" size={22} />,
      color: "from-yellow-400 to-orange-400",
    },
  ];

  return (
    <div className="text-white">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold mb-6"
      >
        Admin Dashboard
      </motion.h1>
      <p className="text-white/80 mb-10">
        Manage users, subscriptions, and community challenges efficiently.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-6 rounded-2xl bg-gradient-to-br ${item.color} shadow-lg`}
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-semibold">{item.title}</h2>
              {item.icon}
            </div>
            <p className="text-3xl font-bold">{item.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
        <h2 className="text-2xl font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <button className="bg-violet-600 hover:bg-violet-700 px-5 py-2 rounded-lg font-medium">
            View Users
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-lg font-medium">
            Manage Plans
          </button>
          <button className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-lg font-medium">
            Challenges
          </button>
        </div>
      </div>
    </div>
  );
}
