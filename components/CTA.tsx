export default function CTA() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="relative bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl px-8 py-16 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/10 rounded-full" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              Ready to build something great?
            </h2>
            <p className="text-primary-200 text-lg mb-8 max-w-xl mx-auto">
              Join over 12,000 teams already using Launchify to ship faster. Start free — no credit card needed.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 font-bold text-base px-8 py-4 rounded-xl hover:bg-primary-50 transition-colors shadow-lg">
                Start for Free
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white/40 text-white font-bold text-base px-8 py-4 rounded-xl hover:border-white/70 transition-colors">
                Schedule a Demo
              </button>
            </div>

            <p className="mt-6 text-primary-300 text-sm">14-day free trial &bull; No credit card required &bull; Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  );
}
