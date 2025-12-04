"use client";

import { Facebook, Github, Instagram, Linkedin, Mail, Twitter } from "lucide-react";
// Replaced next/link with <a> to prevent build errors in preview
// import Link from "next/link"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// Replaced next/image with <img> to prevent build errors in preview
// import Image from "next/image"; 

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-10 overflow-hidden transition-colors duration-300 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white border-t border-gray-200 dark:border-gray-800">
      
      {/* 🌟 Gradient Top Border (Visible mostly in dark mode or as a subtle accent) */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          {/* 1. Brand & Description */}
          <div className="col-span-1 lg:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
               {/* Using standard img tag for safety */}
               <img width={40} height={40} alt="logo" src="/logo.png" className="object-contain"/>
               <span className="font-bold text-xl">StudyXP</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Empowering students to achieve academic excellence through smart
              planning, focus tools, and community motivation.
            </p>
            <div className="flex gap-4 pt-2">
              <SocialLink href="#" icon={<Twitter size={18} />} />
              <SocialLink href="#" icon={<Github size={18} />} />
              <SocialLink href="#" icon={<Instagram size={18} />} />
              <SocialLink href="#" icon={<Linkedin size={18} />} />
            </div>
          </div>

          {/* 2. Product Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-gray-200 mb-4">
              Product
            </h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="/features" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="/plan" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="/integrations" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Integrations
                </a>
              </li>
              <li>
                <a href="/changelog" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Changelog
                </a>
              </li>
            </ul>
          </div>

          {/* 3. Company Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-gray-200 mb-4">
              Company
            </h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="/about" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/careers" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* 4. Newsletter */}
          <div className="col-span-1">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-gray-200 mb-4">
              Stay Updated
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Subscribe to our newsletter for the latest study tips and updates.
            </p>
            <div className="flex flex-col gap-2">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-800 text-gray-900 dark:text-gray-200 focus-visible:ring-violet-600 placeholder:text-gray-500"
              />
              <Button className="bg-violet-600 hover:bg-violet-700 text-white w-full">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} StudyXP. All rights reserved.
          </p>
          <div className="flex items-center">
            <span className="text-gray-500 text-sm mr-2">Made with ❤️ by</span>
            <span className="font-semibold text-violet-600 dark:text-violet-500 text-sm">Anshul Shakya</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="/privacy" className="hover:text-gray-900 dark:hover:text-gray-300 transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-gray-900 dark:hover:text-gray-300 transition-colors">
              Terms of Service
            </a>
            <a href="/cookies" className="hover:text-gray-900 dark:hover:text-gray-300 transition-colors">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Helper Component for Social Icons
function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-violet-600 hover:text-white dark:hover:bg-violet-600 dark:hover:text-white transition-all duration-300"
    >
      {icon}
    </a>
  );
}