import DogPlanner from "@/components/DogPlanner";

export default function CalculatorPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      <header className="mb-12 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 bg-orange-100 text-orange-700 text-sm font-medium rounded-full">
          🐕 Personalized Nutrition
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-slate-900 leading-tight">
          BARF Meal Calculator
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Enter your dog&apos;s details to get a science-backed, personalized daily food plan 
          with complete macro breakdowns.
        </p>
      </header>

      <DogPlanner />

      <footer className="mt-16 text-center">
        <p className="text-sm text-slate-500 bg-white/60 backdrop-blur-sm rounded-full px-6 py-3 inline-block shadow-sm">
          ⚕️ This tool is for educational purposes only and does not replace advice from a veterinarian.
        </p>
      </footer>
    </main>
  );
}

