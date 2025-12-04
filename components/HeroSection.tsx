"use client";

import { motion } from "framer-motion";
import { AvatarCircles } from "./ui/avatar-circles";

export function HeroSection() {
  return (
    <div className="relative mx-auto my-10 flex max-w-7xl flex-col items-center justify-center">
      <div className="absolute inset-y-0 left-0 h-full w-px bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-violet-500 to-transparent" />
      </div>
      <div className="absolute inset-y-0 right-0 h-full w-px bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute h-40 w-px bg-gradient-to-b from-transparent via-violet-500 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px w-full bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute mx-auto h-px w-40 bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
      </div>
      <div className="px-4 py-10 md:py-20">
        <div className="flex mx-auto bg-violet-300/10 border-2 border-violet-400 rounded-full py-2 w-[26%] justify-center">
          <AvatarCircles
            className=""
            numPeople={999}
            avatarUrls={[
              {
                imageUrl: "https://avatars.githubusercontent.com/u/16860528",
                profileUrl: "https://github.com/dillionverma",
              },
              {
                imageUrl: "https://avatars.githubusercontent.com/u/16860527",
                profileUrl: "https://github.com/dillionverma",
              },
              {
                imageUrl: "https://avatars.githubusercontent.com/u/16860526",
                profileUrl: "https://github.com/dillionverma",
              },
            ]}
          />
          <div className="flex flex-col ml-4 text-sm font-medium text-slate-700 dark:text-slate-300">
            <h3>Students</h3>
            <h3>Choice</h3>
          </div>
        </div>
        <h1 className="relative z-10 mx-auto max-w-4xl text-center text-2xl font-bold text-slate-700 md:text-4xl lg:text-7xl dark:text-slate-300">
          {"Master Your Study Goals with Smart Progress Tracking"
            .split(" ")
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.1,
                  ease: "easeInOut",
                }}
                className="mr-2 inline-block"
              >
                {word}
              </motion.span>
            ))}
        </h1>
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 0.8,
          }}
          className="relative z-10 mx-auto max-w-xl py-4 text-center text-lg font-normal text-neutral-600 dark:text-neutral-400"
        >
          StudyXP helps you stay organized, track daily progress, join community
          challenges, and unlock premium insights to boost your learning
          efficiency and achieve academic excellence with personalized
          productivity tools.
        </motion.p>
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 1,
          }}
          className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button className="w-60 transform rounded-lg bg-black px-6 py-2 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200">
            Explore Now
          </button>
          <button className="w-60 transform rounded-lg border border-gray-300 bg-white px-6 py-2 font-medium text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 dark:border-gray-700 dark:bg-black dark:text-white dark:hover:bg-gray-900">
            Contact Support
          </button>
        </motion.div>
      </div>
    </div>
  );
}
