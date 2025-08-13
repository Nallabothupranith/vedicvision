import React from "react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col">
      {/* Navbar */}

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center flex-1 text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold mt-20 mb-6">
          Your Health,<span className="text-green-600"> Your Journey</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl">
          Take control of your wellness with our comprehensive health tracking
          platform. <br />
          Calculate BMI, plan your diet, and track your fitness progress all in
          one place.
        </p>
        <div className="flex gap-4 mb-16">
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition">
            Get Started
          </button>
          <button className="border border-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Explore Plans
          </button>
        </div>
        <div className="flex justify-center gap-16 mt-12">
          <div className="flex flex-col items-center">
            <div className="bg-green-100 rounded-full p-4 mb-2">
              <span className="text-green-600 text-3xl">&#10084;&#65039;</span>
            </div>
            <span className="font-bold text-xl">3+</span>
            <span className="text-gray-600">Health Metrics</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-green-100 rounded-full p-4 mb-2">
              <span className="text-green-600 text-3xl">&#127919;</span>
            </div>
            <span className="font-bold text-xl">Smart</span>
            <span className="text-gray-600">Goal Tracking</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-green-100 rounded-full p-4 mb-2">
              <span className="text-green-600 text-3xl">&#128200;</span>
            </div>
            <span className="font-bold text-xl">Real-time</span>
            <span className="text-gray-600">Progress</span>
          </div>
        </div>
      </section>
    </div>
  );
}
