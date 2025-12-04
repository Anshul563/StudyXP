"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { saveAs } from "file-saver";

export default function AdminSettingsPage() {
  const [backupMessage, setBackupMessage] = useState("");

  const handleBackup = () => {
    // Dummy backup simulation
    const data = { message: "This is a simulated backup." };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    saveAs(blob, "backup.json");
    setBackupMessage("Backup file downloaded successfully!");
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-white">Admin Settings</h1>
      <div className="bg-white/10 p-6 rounded-xl border border-white/20 text-white backdrop-blur-md">
        <h2 className="text-xl font-semibold mb-4">System Controls</h2>
        <Button onClick={handleBackup} className="bg-indigo-600 hover:bg-indigo-700">
          Download Database Backup
        </Button>

        {backupMessage && <p className="mt-3 text-green-400">{backupMessage}</p>}
      </div>
    </div>
  );
}
