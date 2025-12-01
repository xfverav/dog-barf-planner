// components/DogPlanner.tsx

"use client";

import { useState } from "react";
import type { DogProfile, PlanResult, Goal, ActivityLevel } from "@/lib/planner";
import { generatePlan } from "@/lib/planner";

const defaultProfile: DogProfile = {
  name: "",
  ageYears: 3,
  weightKg: 10,
  breed: "",
  activityLevel: "medium",
  hasAllergies: false,
  allergies: "",
  goal: "maintain",
};

// Progress bar component for macros
function MacroProgressBar({ 
  label, 
  percent, 
  color 
}: { 
  label: string; 
  percent: number; 
  color: string; 
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-baseline">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        <span className="text-lg font-bold text-slate-900">{percent}%</span>
      </div>
      <div className="h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
        <div
          className={`h-full rounded-full progress-bar ${color} shadow-sm`}
          style={{ 
            '--progress-width': `${percent}%`,
            width: `${percent}%`
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
}

export default function DogPlanner() {
  const [profile, setProfile] = useState<DogProfile>(defaultProfile);
  const [plan, setPlan] = useState<PlanResult | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  function handleInputChange(
    field: keyof DogProfile,
    value: string | number | boolean
  ) {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = generatePlan(profile);
    setPlan(result);
    setHasSubmitted(true);
  }

  function handleReset() {
    setProfile(defaultProfile);
    setPlan(null);
    setHasSubmitted(false);
  }

  return (
    <section className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-orange-100/50 border border-orange-100/50">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          Tell us about your dog
        </h2>
        <p className="text-slate-600">
          We&apos;ll create a personalized nutrition plan based on their unique needs
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-orange-600 uppercase tracking-wide">
            Basic Information
          </h3>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Dog&apos;s name
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                placeholder="e.g. Max, Bella, Charlie"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Age (years)
              </label>
              <input
                type="number"
                min={0}
                step={0.1}
                value={profile.ageYears}
                onChange={(e) =>
                  handleInputChange("ageYears", parseFloat(e.target.value) || 0)
                }
                className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Weight (kg)
              </label>
              <input
                type="number"
                min={1}
                step={0.1}
                value={profile.weightKg}
                onChange={(e) =>
                  handleInputChange("weightKg", parseFloat(e.target.value) || 0)
                }
                className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                placeholder="10"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Breed
              </label>
              <input
                type="text"
                value={profile.breed}
                onChange={(e) => handleInputChange("breed", e.target.value)}
                className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                placeholder="e.g. Labrador, Mixed breed"
              />
            </div>
          </div>
        </div>

        {/* Activity & Goals Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-orange-600 uppercase tracking-wide">
            Activity & Goals
          </h3>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Activity level
              </label>
              <select
                value={profile.activityLevel}
                onChange={(e) =>
                  handleInputChange("activityLevel", e.target.value as ActivityLevel)
                }
                className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100 cursor-pointer"
              >
                <option value="low">🛋️ Low activity</option>
                <option value="medium">🚶 Medium activity</option>
                <option value="high">🏃 High activity</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Health goal
              </label>
              <select
                value={profile.goal}
                onChange={(e) =>
                  handleInputChange("goal", e.target.value as Goal)
                }
                className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100 cursor-pointer"
              >
                <option value="lose_weight">📉 Lose weight</option>
                <option value="maintain">⚖️ Maintain weight</option>
                <option value="gain_weight">📈 Gain weight</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                Has allergies?
              </label>
              <button
                type="button"
                onClick={() =>
                  handleInputChange("hasAllergies", !profile.hasAllergies)
                }
                className={`w-full px-4 py-3 rounded-xl border-2 font-medium transition text-sm ${
                  profile.hasAllergies
                    ? "border-orange-400 bg-orange-50 text-orange-700"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                {profile.hasAllergies ? "✓ Yes, has allergies" : "No allergies"}
              </button>
            </div>
          </div>
        </div>

        {/* Conditional Allergies Input */}
        {profile.hasAllergies && (
          <div className="space-y-2 bg-orange-50/50 rounded-2xl p-5 border border-orange-100">
            <label className="block text-sm font-semibold text-slate-700">
              Allergy details
            </label>
            <input
              type="text"
              value={profile.allergies}
              onChange={(e) => handleInputChange("allergies", e.target.value)}
              className="w-full rounded-xl border-2 border-orange-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              placeholder="e.g. chicken, beef, grains"
            />
            <p className="text-xs text-slate-500 mt-1">
              List any known food allergies or sensitivities
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-4">
          <button
            type="submit"
            className="flex-1 md:flex-none inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-200 transition hover:shadow-xl hover:scale-105 active:scale-95"
          >
            🎯 Generate Meal Plan
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-6 py-4 text-sm font-medium text-slate-500 hover:text-slate-700 transition rounded-xl hover:bg-slate-100"
          >
            Reset
          </button>
        </div>
      </form>

      {/* Results Section */}
      {hasSubmitted && plan && (
        <div className="mt-10 pt-10 border-t-2 border-slate-100">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              {profile.name ? `${profile.name}'s` : "Your dog's"} personalized plan
            </h2>
            <p className="text-slate-600">
              Based on the information provided, here&apos;s their daily nutrition breakdown
            </p>
          </div>

          {/* Daily Intake Cards */}
          <div className="grid gap-5 md:grid-cols-2 mb-6">
            <div className="card-lift rounded-2xl border-2 border-slate-100 bg-gradient-to-br from-orange-50 to-amber-50 p-6 shadow-md">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-orange-600 uppercase tracking-wide mb-1">
                    Daily Calories
                  </h3>
                  <p className="text-4xl font-black text-slate-900">
                    {plan.dailyCalories}
                  </p>
                  <p className="text-sm text-slate-600 mt-1">kcal per day</p>
                </div>
                <div className="text-4xl">🍖</div>
              </div>
            </div>

            <div className="card-lift rounded-2xl border-2 border-slate-100 bg-gradient-to-br from-emerald-50 to-teal-50 p-6 shadow-md">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-emerald-600 uppercase tracking-wide mb-1">
                    Daily Food Amount
                  </h3>
                  <p className="text-4xl font-black text-slate-900">
                    ~{plan.dailyFoodGrams}g
                  </p>
                  <p className="text-sm text-slate-600 mt-1">total food per day</p>
                </div>
                <div className="text-4xl">⚖️</div>
              </div>
            </div>
          </div>

          {/* BARF Composition with Progress Bars */}
          <div className="rounded-2xl border-2 border-slate-100 bg-white p-6 md:p-8 shadow-md mb-6">
            <h3 className="text-xl font-bold text-slate-900 mb-6">
              🥗 BARF Diet Composition
            </h3>
            <div className="space-y-5">
              <MacroProgressBar 
                label="Protein (meat, meaty bones)" 
                percent={plan.proteinPercent} 
                color="bg-gradient-to-r from-red-400 to-orange-400"
              />
              <MacroProgressBar 
                label="Fat (healthy fats)" 
                percent={plan.fatPercent} 
                color="bg-gradient-to-r from-amber-400 to-yellow-400"
              />
              <MacroProgressBar 
                label="Veggies & other nutrients" 
                percent={plan.veggiePercent} 
                color="bg-gradient-to-r from-emerald-400 to-green-400"
              />
            </div>
            <div className="mt-6 p-4 bg-slate-50 rounded-xl">
              <p className="text-xs text-slate-600">
                💡 <strong>Tip:</strong> You can break this down into specific grams of each food type 
                and explore our product recommendations below.
              </p>
            </div>
          </div>

          {/* Notes Section */}
          <div className="rounded-2xl border-2 border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 shadow-md mb-6">
            <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
              <span className="text-xl">📋</span>
              Important Notes
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">{plan.notes}</p>
          </div>

          {/* Product Recommendations Placeholder */}
          <div className="rounded-2xl border-2 border-dashed border-emerald-300 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 p-8 text-center">
            <div className="text-5xl mb-3">🛍️</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              Product Recommendations Coming Soon
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              We&apos;re working on personalized BARF product recommendations 
              filtered by your dog&apos;s size, goals, and allergies.
            </p>
          </div>
        </div>
      )}

      {hasSubmitted && !plan && (
        <div className="mt-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl">
          <p className="text-sm text-red-700 text-center">
            ⚠️ Something went wrong generating the plan. Please try again.
          </p>
        </div>
      )}
    </section>
  );
}
