'use client';

import React, { useState } from 'react';
import {
  Construction,
  ArrowLeft,
  Clock,
  Zap,
  Target,
  Users,
  Mail,
  Bell,
  CheckCircle,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

interface UnderConstructionPageProps {
  pageName?: string;
  description?: string;
  estimatedLaunch?: string;
  progress?: number;
  features?: Feature[];
}

const defaultFeatures: Feature[] = [
  {
    icon: Zap,
    title: "Enhanced Learning",
    description: "Interactive content and real-time feedback"
  },
  {
    icon: Target,
    title: "Personalized Experience",
    description: "Tailored learning paths just for you"
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Connect with fellow learners and experts"
  }
];

export const UnderConstructionPage: React.FC<UnderConstructionPageProps> = ({
  pageName = "This Page",
  description = "We're working hard to bring you an incredible learning experience. This page is currently under development and will be available soon!",
  estimatedLaunch = "Coming Soon",
  progress = 75,
  features = defaultFeatures
}) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNotifyMe = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xl">B</span>
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">BongMistry</span>
                <span className="text-xs text-gray-500 block">Learn with Excellence</span>
              </div>
            </Link>
            <Link
              href="/"
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Go Back</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Construction Icon */}
          <div className="relative mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl mb-6 animate-bounce">
              <Construction className="h-16 w-16 text-white" />
            </div>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
              <Sparkles className="h-8 w-8 text-yellow-400 animate-pulse" />
            </div>
          </div>

          {/* Main Message */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              {pageName} is
              <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent"> Coming Soon</span>
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed">
              {description}
            </p>

            {/* Progress Bar */}
            <div className="max-w-md mx-auto mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Development Progress</span>
                <span className="text-sm font-medium text-green-600">{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Features Preview */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Email Notification */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 shadow-xl max-w-md mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Bell className="h-6 w-6 text-green-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Get Notified</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Be the first to know when this page goes live!
            </p>

            {!isSubscribed ? (
              <div className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    onKeyPress={(e) => e.key === 'Enter' && handleNotifyMe(e)}
                  />
                </div>
                <button
                  onClick={handleNotifyMe}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  Notify Me When Ready
                </button>
              </div>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
                  <p className="text-green-600 font-semibold">Thank you! We&apos;ll notify you soon.</p>
              </div>
            )}
          </div>

          {/* Estimated Time */}
          <div className="mt-12 flex items-center justify-center space-x-2 text-gray-500">
            <Clock className="h-5 w-5" />
            <span>Estimated launch: {estimatedLaunch}</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600">
            © 2025 BongMistry. Building the future of education.
          </p>
        </div>
      </footer>
    </div>
  );
};
