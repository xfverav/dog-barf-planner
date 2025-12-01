import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-orange-50/40 to-amber-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 text-sm font-semibold rounded-full mb-6 shadow-sm">
              <span className="text-lg">🥩</span>
              Science-Backed Nutrition
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 mb-6 leading-tight">
              Fresh, Natural Food
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-500">
                Your Dog Will Love
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed max-w-3xl mx-auto">
              Personalized BARF diet plans tailored to your dog&apos;s unique needs. 
              Get started in minutes and give your pup the nutrition they deserve.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/calculator"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition"
              >
                🎯 Create Your Plan
              </Link>
              <Link
                href="/about"
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 text-lg font-semibold rounded-full border-2 border-slate-200 hover:border-orange-300 hover:bg-orange-50 transition"
              >
                Learn More
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <span className="text-yellow-500 text-lg">⭐⭐⭐⭐⭐</span>
                <span className="font-medium">5,000+ Happy Dogs</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-slate-300" />
              <div className="font-medium">100% Natural Ingredients</div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 text-6xl opacity-20 animate-bounce">🦴</div>
        <div className="absolute bottom-20 right-10 text-6xl opacity-20 animate-bounce" style={{ animationDelay: "0.5s" }}>🥕</div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Why Choose BARF?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Biologically Appropriate Raw Food - the natural way to feed your dog
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition border border-orange-100">
              <div className="text-5xl mb-4">💪</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Better Health
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Improved digestion, shinier coat, healthier skin, and stronger immune system 
                with natural, whole-food ingredients.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition border border-emerald-100">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Personalized Plans
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Custom meal plans based on your dog&apos;s age, weight, breed, activity level, 
                and health goals - not one-size-fits-all.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition border border-blue-100">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Natural Ingredients
              </h3>
              <p className="text-slate-600 leading-relaxed">
                No fillers, no preservatives, no artificial additives. Just real, 
                nutritious food that dogs are designed to eat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-slate-600">
              Get your personalized plan in 3 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 text-white text-3xl font-bold rounded-full shadow-lg mb-6">
                1
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Tell Us About Your Dog
              </h3>
              <p className="text-slate-600">
                Share basic info like age, weight, breed, activity level, and health goals
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 text-white text-3xl font-bold rounded-full shadow-lg mb-6">
                2
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Get Your Custom Plan
              </h3>
              <p className="text-slate-600">
                Receive a detailed breakdown of daily calories and macro composition
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 text-white text-3xl font-bold rounded-full shadow-lg mb-6">
                3
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Start Feeding Better
              </h3>
              <p className="text-slate-600">
                Follow your plan and watch your dog thrive with optimal nutrition
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <Link
              href="/calculator"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-lg font-bold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition"
            >
              Get Started Now
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Loved by Dogs & Their Humans
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-gradient-to-br from-white to-orange-50/50 rounded-2xl p-8 shadow-lg border border-orange-100">
              <div className="text-yellow-500 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-slate-700 mb-6 leading-relaxed">
                "My dog&apos;s coat has never looked better! The personalized plan 
                made switching to BARF so easy."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  S
                </div>
                <div>
                  <div className="font-bold text-slate-900">Sarah M.</div>
                  <div className="text-sm text-slate-500">Golden Retriever owner</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-gradient-to-br from-white to-emerald-50/50 rounded-2xl p-8 shadow-lg border border-emerald-100">
              <div className="text-yellow-500 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-slate-700 mb-6 leading-relaxed">
                "Finally, a calculator that takes into account my dog&apos;s specific 
                needs. Highly recommend!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  M
                </div>
                <div>
                  <div className="font-bold text-slate-900">Mike R.</div>
                  <div className="text-sm text-slate-500">German Shepherd owner</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-gradient-to-br from-white to-blue-50/50 rounded-2xl p-8 shadow-lg border border-blue-100">
              <div className="text-yellow-500 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-slate-700 mb-6 leading-relaxed">
                "The allergy considerations saved us so much time. My pup is 
                healthier and happier than ever!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  J
                </div>
                <div>
                  <div className="font-bold text-slate-900">Jessica T.</div>
                  <div className="text-sm text-slate-500">Beagle owner</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Dog&apos;s Health?
          </h2>
          <p className="text-xl mb-10 text-orange-100">
            Join thousands of happy pet parents feeding their dogs the natural way
          </p>
          <Link
            href="/calculator"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-orange-600 text-lg font-bold rounded-full shadow-2xl hover:scale-105 transition"
          >
            Create Your Free Plan
            <span>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
