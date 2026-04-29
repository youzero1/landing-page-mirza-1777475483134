const steps = [
  {
    number: '01',
    title: 'Create your workspace',
    description: 'Sign up in seconds. Set up your workspace and invite your team — no credit card required to get started.',
    color: 'bg-primary-500',
  },
  {
    number: '02',
    title: 'Build with our tools',
    description: 'Use our drag-and-drop builder, pre-built templates, and powerful APIs to build exactly what you envision.',
    color: 'bg-purple-500',
  },
  {
    number: '03',
    title: 'Launch & grow',
    description: 'Deploy with one click, monitor with real-time analytics, and scale as your user base grows without limits.',
    color: 'bg-green-500',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">Up and running in minutes</h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Three simple steps to go from idea to live product.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-gradient-to-r from-primary-200 via-purple-200 to-green-200" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative flex flex-col items-center text-center">
                {/* Number circle */}
                <div className={`relative z-10 w-16 h-16 ${step.color} rounded-full flex items-center justify-center text-white text-xl font-extrabold shadow-lg mb-6`}>
                  {step.number}
                </div>

                {/* Arrow on mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mb-6">
                    <svg className="w-6 h-6 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                )}

                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed max-w-xs">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
