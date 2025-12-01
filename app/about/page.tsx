export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-slate-900 mb-4">
          About BARF Planner
        </h1>
        <p className="text-xl text-slate-600">
          Learn more about our mission and approach
        </p>
      </div>

      <div className="prose prose-lg mx-auto">
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-orange-100 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">What is BARF?</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            BARF stands for <strong>Biologically Appropriate Raw Food</strong>. It&apos;s a 
            philosophy of feeding dogs based on what their bodies are naturally designed to eat 
            - raw, whole foods including meat, bones, organs, and vegetables.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Unlike processed kibble, a BARF diet provides dogs with natural enzymes, nutrients, 
            and beneficial bacteria that promote optimal health, digestion, and longevity.
          </p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-8 shadow-lg border border-orange-100 mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Mission</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We believe every dog deserves species-appropriate nutrition. Our mission is to make 
            it easy for pet parents to understand their dog&apos;s unique nutritional needs and 
            create personalized meal plans that promote health and vitality.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Our calculator takes into account your dog&apos;s age, weight, activity level, and 
            health goals to provide tailored recommendations that work for your specific situation.
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 shadow-lg border border-emerald-100">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Disclaimer</h2>
          <p className="text-slate-600 leading-relaxed">
            This tool provides general nutritional guidance and is for educational purposes only. 
            Every dog is unique, and we strongly recommend consulting with your veterinarian or 
            a certified pet nutritionist before making significant dietary changes, especially if 
            your dog has existing health conditions or special needs.
          </p>
        </div>
      </div>
    </main>
  );
}

