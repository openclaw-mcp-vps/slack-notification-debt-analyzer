export default function Home() {
  const faqs = [
    {
      q: "How does the analyzer connect to Slack?",
      a: "We use Slack's official OAuth flow. You authorize read-only access to your workspace and we never store message content — only metadata like channel activity and notification counts."
    },
    {
      q: "What kind of insights will I get?",
      a: "You'll see which channels generate the most interruptions, which users are over-notifying, peak noise hours, and ready-to-apply Slack notification rules to cut fatigue immediately."
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. Cancel anytime from your billing portal with no questions asked. Your subscription ends at the current billing period."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Slack Productivity
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Find your team's{" "}
          <span className="text-[#58a6ff]">notification overload</span>{" "}
          sources
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-10">
          Connect your Slack workspace and instantly see which channels and users are causing notification fatigue — with actionable rules to fix it in minutes.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-4 rounded-lg transition-colors duration-150"
        >
          Start Analyzing — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for free trial · Cancel anytime</p>

        {/* Social proof bar */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-[#8b949e]">
          <div><span className="text-white font-semibold">2,400+</span> notifications silenced daily</div>
          <div><span className="text-white font-semibold">340+</span> teams analyzed</div>
          <div><span className="text-white font-semibold">4.9★</span> average rating</div>
        </div>
      </section>

      {/* Features strip */}
      <section className="bg-[#161b22] border-y border-[#30363d] py-12">
        <div className="max-w-4xl mx-auto px-6 grid sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-2xl mb-2">🔍</div>
            <h3 className="text-white font-semibold mb-1">Channel Audit</h3>
            <p className="text-sm text-[#8b949e]">Rank every channel by interruption score and message-to-reaction ratio.</p>
          </div>
          <div>
            <div className="text-2xl mb-2">👤</div>
            <h3 className="text-white font-semibold mb-1">User Patterns</h3>
            <p className="text-sm text-[#8b949e]">Spot who sends off-hours pings and triggers the most @here mentions.</p>
          </div>
          <div>
            <div className="text-2xl mb-2">⚡</div>
            <h3 className="text-white font-semibold mb-1">One-Click Rules</h3>
            <p className="text-sm text-[#8b949e]">Export ready-made Slack notification rules your whole team can apply instantly.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple, flat pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Everything included. No per-seat fees.</p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-4">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-8">per month · up to 50 team members</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Full workspace notification audit",
              "Channel & user fatigue scoring",
              "Weekly digest reports via email",
              "One-click Slack rule exports",
              "Unlimited historical analysis",
              "Priority email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-150"
          >
            Get Started
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">7-day free trial · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently asked questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Slack Notification Debt Analyzer · Built for productive teams
      </footer>
    </main>
  );
}
