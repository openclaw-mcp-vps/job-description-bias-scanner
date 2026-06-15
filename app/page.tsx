export default function Home() {
  const faqs = [
    {
      q: 'What kinds of bias does it detect?',
      a: 'Gender-coded language, age bias, ableist terms, cultural exclusions, and unnecessarily restrictive requirements that deter diverse candidates.'
    },
    {
      q: 'How does the diversity impact score work?',
      a: 'Our AI assigns a 0–100 inclusivity score based on language patterns, then shows exactly which phrases lower your score and how to fix them.'
    },
    {
      q: 'Can I use it for bulk job postings?',
      a: 'Yes. The $15/mo plan includes unlimited scans so you can audit your entire job board or run every new posting through before it goes live.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          AI-Powered Bias Detection
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Detect Hiring Bias in<br />Job Descriptions
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Paste any job posting and get instant bias scoring, flagged language, and inclusive alternatives — so you attract the best candidates from every background.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Scanning — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Unlimited scans · Cancel anytime</p>
      </section>

      {/* Feature highlights */}
      <section className="grid sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: '🔍', title: 'Real-Time Scanning', desc: 'Instant analysis as you paste or type your job description.' },
          { icon: '📊', title: 'Bias Score', desc: 'A 0–100 inclusivity score with per-phrase breakdowns.' },
          { icon: '✏️', title: 'Inclusive Rewrites', desc: 'AI-suggested alternatives for every flagged phrase.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited job description scans',
              'Full bias category breakdown',
              'Inclusive language suggestions',
              'Diversity impact score (0–100)',
              'Export reports as PDF',
              'Priority email support'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>{item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Job Description Bias Scanner. Built for HR teams &amp; DEI consultants.
      </footer>
    </main>
  )
}
