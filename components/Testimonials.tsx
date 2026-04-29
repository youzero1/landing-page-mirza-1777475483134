const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CTO at TechFlow',
    avatar: 'SJ',
    avatarColor: 'bg-pink-500',
    quote: 'Launchify cut our development time in half. We went from idea to production in just two weeks. The analytics alone are worth the price.',
    stars: 5,
  },
  {
    name: 'Marcus Chen',
    role: 'Founder at NovaSaaS',
    avatar: 'MC',
    avatarColor: 'bg-blue-500',
    quote: 'The drag-and-drop builder is incredible. My non-technical co-founder can now prototype features without waiting for me. Game changer.',
    stars: 5,
  },
  {
    name: 'Priya Patel',
    role: 'Head of Product at Growlio',
    avatar: 'PP',
    avatarColor: 'bg-purple-500',
    quote: 'Security was our biggest concern migrating from our custom stack. Launchify passed our security audit with flying colors on the first try.',
    stars: 5,
  },
  {
    name: 'Tom Williams',
    role: 'Engineer at Stackbase',
    avatar: 'TW',
    avatarColor: 'bg-green-500',
    quote: 'The API-first approach means we can integrate with literally everything. It fits perfectly into our existing infrastructure with zero friction.',
    stars: 5,
  },
  {
    name: 'Olivia Marks',
    role: 'CEO at Launchpad',
    avatar: 'OM',
    avatarColor: 'bg-orange-500',
    quote: 'I tried 5 platforms before this. Nothing comes close. The real-time collaboration features mean my global team can work without timezone issues.',
    stars: 5,
  },
  {
    name: 'David Lee',
    role: 'Lead Dev at Pixelcraft',
    avatar: 'DL',
    avatarColor: 'bg-red-500',
    quote: 'We scaled from 100 to 50,000 users in 3 months and Launchify handled it flawlessly. Never had a downtime incident. Absolutely rock solid.',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">Loved by builders worldwide</h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
            Do not just take our word for it. Here is what our customers have to say.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 text-sm leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.avatarColor} flex items-center justify-center text-white text-sm font-bold`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
