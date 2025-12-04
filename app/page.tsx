"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { GraduationCap, Rocket, Users } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { Android } from "@/components/ui/android";
import { Iphone } from "@/components/ui/iphone";
import { Ripple } from "@/components/ui/ripple";
import { DotPattern } from "@/components/ui/dot-pattern";
import { cn } from "@/lib/utils";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-b from-violet-100 to-white dark:from-gray-950 dark:to-gray-900 flex flex-col">
      {/* 🌟 Hero Section */}
      <HeroSection />

      {/* 🚀 Dashbaord Section  */}
      <section className="py-16 bg-gradient-to-b from-white to-violet-50 dark:from-gray-900 dark:to-gray-950 text-center">
        {/* Added: container, mx-auto, px-4 (for edge spacing), flex-col (vertical), items-center */}
        <div className="container mx-auto px-4 flex flex-col items-center gap-12">
          {/* Text Container */}
          <div className="flex flex-col items-center max-w-4xl gap-6">
            <h2 className="text-4xl md:text-6xl font-bold text-violet-500">
              Experience StudyXP in Action
            </h2>
            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300">
              Get a glimpse of the StudyXP app in motion — a beautifully
              designed interface that helps you focus, plan smarter, and stay
              consistent with your daily study goals effortlessly.
            </p>
          </div>

          {/* Image Container */}
          <div className="relative bg-background flex justify-center overflow-hidden">
            <DotPattern
              className={cn(
                "[mask-image:radial-gradient(300px_circle_at_center,white,transparent)]"
              )}
            />
            <Iphone className="size-150" src="/phone.png" />
          </div>
          <div>
            <Button
              size="lg"
              className="bg-violet-600 hover:bg-violet-700 text-white"
              
            >
              <Link href={"https://app.com"}>Download App</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 📞 Footer */}
      <Footer />
    </main>
  );
}
