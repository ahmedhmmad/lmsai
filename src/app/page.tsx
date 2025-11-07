import Link from "next/link";
import { BookOpen, GraduationCap, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            AI-Powered Learning Management System
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Transform educational content into interactive AI-powered learning experiences
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <GraduationCap className="h-16 w-16 text-blue-600" />
            </div>
            <h2 className="text-2xl font-semibold mb-4 text-center">For Students</h2>
            <p className="text-gray-600 text-center mb-6">
              Learn through interactive conversations with AI tutors
            </p>
            <Link
              href="/auth/login?role=student"
              className="block w-full text-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Student Login
            </Link>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <BookOpen className="h-16 w-16 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold mb-4 text-center">For Teachers</h2>
            <p className="text-gray-600 text-center mb-6">
              Upload content and create AI-powered learning modules
            </p>
            <Link
              href="/auth/login?role=teacher"
              className="block w-full text-center bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Teacher Login
            </Link>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex justify-center mb-4">
              <Users className="h-16 w-16 text-purple-600" />
            </div>
            <h2 className="text-2xl font-semibold mb-4 text-center">For Admins</h2>
            <p className="text-gray-600 text-center mb-6">
              Manage users, view analytics, and oversee the platform
            </p>
            <Link
              href="/auth/login?role=admin"
              className="block w-full text-center bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Admin Login
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-semibold mb-2">Upload Content</h3>
              <p className="text-gray-600 text-sm">Teachers upload PDF documents</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="font-semibold mb-2">AI Processing</h3>
              <p className="text-gray-600 text-sm">AI extracts and structures learning content</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="font-semibold mb-2">Interactive Learning</h3>
              <p className="text-gray-600 text-sm">Students engage with AI characters</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="font-semibold mb-2">Smart Feedback</h3>
              <p className="text-gray-600 text-sm">AI analyzes and provides personalized insights</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
