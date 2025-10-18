'use client';

import React from 'react';
import { Search, Home, ArrowLeft, BookOpen, Users } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  const suggestions = [
    { icon: Home, label: "Go to Homepage", href: "/" },
    { icon: BookOpen, label: "Browse Courses", href: "/courses" },
    { icon: Users, label: "Join Community", href: "/community" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200 rounded-full opacity-10 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-200 rounded-full opacity-10 animate-bounce" />
      </div>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        {/* 404 Animation */}
        <div className="relative mb-8">
          <h1 className="text-9xl md:text-[12rem] font-bold text-transparent bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text animate-pulse">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <Search className="h-16 w-16 text-gray-300 animate-spin" />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Page Not Found
          </h2>

          <p className="text-xl text-gray-600 leading-relaxed max-w-lg mx-auto">
            The page you&apos;re looking for doesn&apos;t exist. It might have been moved, deleted, or you entered the wrong URL.
          </p>

          {/* Quick Actions */}
          <div className="grid sm:grid-cols-3 gap-4 mt-12">
            {suggestions.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="group p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">{item.label}</h3>
              </Link>
            ))}
          </div>

          {/* Back Button */}
          <div className="mt-8">
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Go Back</span>
            </button>
          </div>

          {/* Search Suggestion */}
          <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Looking for something specific?</h3>
            <p className="text-gray-600 mb-4">Try searching for courses, topics, or community discussions.</p>
            <Link
              href="/"
              className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              <Search className="h-4 w-4" />
              <span>Search Gyanhut</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
