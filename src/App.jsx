import { useState } from "react";
import { IMG, features, systems, crew, resonances } from "./data.js";

// Swap this for a real "Wishlist on Steam" link once the store page is live.
function SteamSoon({ small = false }) {
  return (
    <span className={"btn btn-primary cursor-default hover:translate-y-0 " + (small ? "min-h-11 px-4 text-sm" : "")}>
      Coming soon to Steam
    </span>
  );
}

const nav = [
  ["The Velum", "#game"],
  ["Star chart", "#veil"],
  ["Crew", "#crew"],
  ["Studio", "#studio"],
];

function Sigil({ size = 30 }) {
  // AetherForge mark: a hex forge with an Aether spark rising from it
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 2 28 9v14l-12 7L4 23V9z" fill="none" stroke="#6fe3ff" strokeWidth="1.6" />
      <path d="M9 21h14l-2 4H11z" fill="#ff8a3d" />
      <path d="M16 6c3 4 4 7 1 11 2-4-1-5-1-5s-1 3-3 4c0-4 3-6 3-10z" fill="#7b5cff" />
    </svg>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center gap-5 border-b border-line bg-space/80 px-[max(5vw,18px)] py-3 backdrop-blur-md">
      <a href="#top" className="mr-auto flex items-center gap-2.5 font-tech text-xl font-semibold no-underline">
        <Sigil /> AetherForge
      </a>
      <nav className="hidden flex-wrap gap-1 md:flex">
        {nav.map(([t, h]) => (
          <a key={h} href={h} className="rounded px-3 py-2.5 font-tech text-[15px] text-dim no-underline hover:bg-veil/15 hover:text-ink">
            {t}
          </a>
        ))}
      </nav>
      <SteamSoon small />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate grid min-h-[min(92vh,860px)] items-end overflow-hidden px-[max(5vw,18px)] pb-[clamp(40px,6vw,80px)]">
      <img src={IMG + "hero-chase.webp"} alt="The Kestrel approaching Boneyard Berth, in-engine"
        className="absolute inset-0 -z-20 h-full w-full animate-drift object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-space/15 via-space/35 to-space" />
      <div className="mx-auto w-full max-w-[1240px]">
        <p className="mb-4 inline-flex items-center gap-2 font-tech text-sm font-semibold text-hud [text-shadow:0_1px_6px_#000]">
          <i className="size-2 rounded-full bg-hud shadow-[0_0_10px_var(--color-hud)]" />
          AetherForge presents · In development for PC
        </p>
        <h1 className="text-[clamp(64px,12vw,156px)] [text-shadow:0_4px_40px_rgba(7,6,26,.8)]">The Velum</h1>
        <p className="mt-3.5 mb-7 max-w-[34ch] font-tech text-[clamp(18px,2.2vw,24px)] leading-snug [text-shadow:0_2px_12px_#000]">
          Fly the wreckage. Cross the Veil. Bring your crew home.
        </p>
        <div className="flex flex-wrap gap-3">
          <SteamSoon />
          <a href="#game" className="btn btn-ghost">Explore the game</a>
        </div>
      </div>
    </section>
  );
}

function Premise() {
  return (
    <section id="game" className="band">
      <div className="mx-auto grid max-w-[1240px] items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-[1fr_1.1fr]">
        <div>
          <span className="label">Salvage of the Periphery</span>
          <h2 className="h2 mb-6">The empire is dead. Its wreckage is yours.</h2>
          <p className="mb-4 max-w-[62ch]">
            When the Core collapsed, it left the Periphery behind: dead carriers, burned-out convoys, and star lanes
            that now run straight through rock. You're a salvager for the Salvage Union, working the wreck ring around
            Boneyard-99 from the flight deck of the Kestrel, a hand-me-down light freighter the foreman signed over to
            you along with a lecture about not dying.
          </p>
          <p className="max-w-[62ch] text-dim">
            Then one job goes wrong. You pull a humming Aether-capacitor out of a wreck, a Core transponder wakes up in
            the dark, and something the size of a station slides out from behind the hull.
          </p>
        </div>
        <figure className="hud order-first m-0 p-2.5 md:order-none">
          <img src={IMG + "kestrel.webp"} alt="Concept art of the Union Kestrel, a green salvage freighter" className="rounded" />
          <figcaption className="px-1 pt-2.5 font-tech text-[13px] text-dim">Union Kestrel, KEST-01. Your starter ship.</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="band bg-gradient-to-b from-space to-space-2">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 grid items-end gap-[clamp(24px,4vw,56px)] md:grid-cols-2">
          <div>
            <span className="label">A space sim with an RPG at its heart</span>
            <h2 className="h2">Hands on the stick, boots on the deck.</h2>
          </div>
          <img src={IMG + "cockpit.webp"} alt="In-engine cockpit view with live instrument screens"
            className="rounded-md border border-line" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <article key={f.title} className="hud p-6">
              <h3 className="mb-2.5 text-2xl">{f.title}</h3>
              <p className="m-0 text-base text-dim">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StarChart() {
  const [sel, setSel] = useState("boneyard");
  const home = systems.find((s) => s.home);
  const cur = systems.find((s) => s.id === sel);
  const Y = (y) => y * 0.75; // chart is 100 x 75
  return (
    <section id="veil" className="band bg-space-2 bg-[radial-gradient(ellipse_at_50%_40%,rgba(123,92,255,.28),transparent_60%)]">
      <div className="mx-auto max-w-[1240px]">
        <span className="label">Cross the Veil</span>
        <h2 className="h2 max-w-[18ch]">Tear through reality. Seven systems in Act I.</h2>
        <p className="mt-5 max-w-[62ch] text-dim">
          Faster-than-light travel means finding a Veil tear, a violet wound in space, spooling your Aether-drive and
          folding yourself across the dark. Pick a system on the chart.
        </p>
        <div className="mt-9 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="hud aspect-[4/3] overflow-hidden">
            <svg viewBox="0 0 100 75" className="block h-full w-full" role="group" aria-label="Star chart">
              <defs>
                <radialGradient id="glow"><stop offset="0" stopColor="#7b5cff" stopOpacity=".7" /><stop offset="1" stopColor="#7b5cff" stopOpacity="0" /></radialGradient>
              </defs>
              {Array.from({ length: 60 }, (_, i) => (
                <circle key={i} cx={(i * 37.3) % 100} cy={(i * 23.7) % 75} r={(i % 3) * 0.08 + 0.08} fill="#fff" opacity=".5" />
              ))}
              {systems.filter((s) => !s.home).map((s) => (
                <line key={s.id} x1={home.x} y1={Y(home.y)} x2={s.x} y2={Y(s.y)}
                  stroke={s.id === sel ? "#ff8a3d" : "#7b5cff"} strokeWidth={s.id === sel ? 0.5 : 0.3}
                  strokeDasharray="1.2 1" opacity=".8" />
              ))}
              {systems.map((s) => {
                const on = s.id === sel;
                return (
                  <g key={s.id} className="cursor-pointer focus:outline-none" tabIndex={0} role="button" aria-pressed={on}
                    aria-label={s.name} onClick={() => setSel(s.id)}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSel(s.id))}>
                    <circle cx={s.x} cy={Y(s.y)} r="7" fill="url(#glow)" opacity={on ? 1 : 0.45} />
                    <circle cx={s.x} cy={Y(s.y)} r={on ? 2.2 : 1.6} fill={on ? "#ff8a3d" : s.home ? "#6fe3ff" : "#ece9f7"} />
                    <circle cx={s.x} cy={Y(s.y)} r="3.4" fill="none" stroke={on ? "#ff8a3d" : "transparent"} strokeWidth=".3" />
                    <text x={s.x} y={Y(s.y) + (s.y > 80 ? -4.6 : 6)} textAnchor="middle"
                      className="fill-ink font-tech text-[3px] font-semibold">{s.name}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="hud p-7">
            <span className="label">{cur.home ? "Home port" : "Veil destination"}</span>
            <h3 className="mb-3 text-[34px]">{cur.name}</h3>
            <p className="min-h-[5lh]">{cur.body}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {systems.map((s) => (
                <button key={s.id} type="button" aria-pressed={s.id === sel} onClick={() => setSel(s.id)}
                  className="min-h-11 cursor-pointer rounded border border-line px-3.5 font-tech text-sm text-dim aria-pressed:border-veil aria-pressed:bg-veil/20 aria-pressed:text-ink">
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Crew() {
  const [sel, setSel] = useState(crew[0].id);
  const c = crew.find((m) => m.id === sel);
  return (
    <section id="crew" className="band">
      <div className="mx-auto max-w-[1240px]">
        <span className="label">Gather a crew of outcasts</span>
        <h2 className="h2 max-w-[20ch]">Every port has someone who doesn't belong anywhere else.</h2>
        <div className="mt-9 mb-5 flex flex-wrap gap-2.5">
          {crew.map((m) => (
            <button key={m.id} type="button" aria-pressed={m.id === sel} onClick={() => setSel(m.id)}
              className="min-h-12 cursor-pointer rounded border border-line bg-white/5 px-5 font-tech text-[15px] font-semibold text-dim transition hover:text-ink aria-pressed:border-ember aria-pressed:bg-ember/15 aria-pressed:text-ink">
              {m.name}
            </button>
          ))}
        </div>
        <div className="hud min-h-[220px] p-7 md:p-9" aria-live="polite">
          <div>
            <h3 className="text-[42px]">{c.name}</h3>
            <p className="mt-1.5 mb-3.5 font-tech text-[15px] font-semibold text-ember">{c.role}</p>
            <p className="max-w-[52ch] text-[19px]">{c.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Resonance() {
  const [sel, setSel] = useState(null);
  const r = resonances.find((x) => x.id === sel);
  return (
    <section className="band bg-space-2">
      <div className="mx-auto max-w-[1240px]">
        <span className="label">Who you are is how you answer</span>
        <h2 className="h2 max-w-[22ch]">Every choice carries a Resonance.</h2>
        <div className="mt-7 mb-5 flex flex-wrap gap-2.5">
          {resonances.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === sel} onClick={() => setSel(x.id)}
              style={{ "--c": x.colour }}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border border-line bg-white/5 pr-5 pl-3.5 font-tech text-[15px] font-semibold text-ink aria-pressed:border-[var(--c)] aria-pressed:bg-[color-mix(in_srgb,var(--c)_16%,transparent)]">
              <i className="size-3.5 rounded-full bg-[var(--c)] shadow-[0_0_12px_var(--c)]" />
              {x.name}
            </button>
          ))}
        </div>
        <p className="min-h-[2.8em] max-w-[40ch] font-serif text-[clamp(22px,2.6vw,30px)] leading-snug italic" aria-live="polite">
          {r
            ? `${r.name}. Talk your way past a standoff, threaten your way through it, or show mercy nobody asked for. Your Resonance shapes your reputation, and which doors open.`
            : "White, Blue, Black, Red or Green. Pick one."}
        </p>
      </div>
    </section>
  );
}

function Leviathan() {
  const [cold, setCold] = useState(false);
  const heat = cold ? 6 : 78;
  return (
    <section className={"band relative overflow-hidden transition-colors duration-1000 " + (cold ? "bg-[#020108]" : "bg-[#04030f]")}>
      <svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"
        className={"pointer-events-none absolute top-[8%] -left-[60%] h-[84%] w-[140%] transition-all duration-[9000ms] ease-[cubic-bezier(.3,.1,.3,1)] " + (cold ? "translate-x-[70%] opacity-90" : "opacity-0")}>
        <path d="M0 70 C60 30 140 20 230 34 C300 44 350 56 400 62 C350 70 300 84 230 92 C140 104 60 98 0 70Z" fill="#0d0a26" />
        <path d="M40 66 C110 46 200 42 300 56" stroke="#7b5cff" strokeOpacity=".35" strokeWidth="1.2" fill="none" />
        {[70, 120, 170, 220].map((x) => <circle key={x} cx={x} cy={64 + (x % 3)} r="1.6" fill="#6fe3ff" opacity=".5" />)}
      </svg>
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <span className="label">Void Leviathans</span>
          <h2 className="h2 max-w-[16ch]">Run cold. Drift quiet. Don't wake the Leviathan.</h2>
          <p className="mt-5 max-w-[56ch] text-dim">
            Space is not empty. It's listening. Cut your reactor, dump your heat sinks and vanish from sensors while
            something the size of a station slides past your canopy. Or pay for it.
          </p>
        </div>
        <div className="hud p-6">
          <div className="flex justify-between font-tech text-sm font-semibold text-dim">
            <span>Reactor heat</span><span className={cold ? "text-hud" : ""}>{cold ? "Running cold" : "Signature high"}</span>
          </div>
          <div className="my-2.5 h-3.5 overflow-hidden rounded-sm bg-white/10">
            <b className="block h-full bg-gradient-to-r from-hud to-ember transition-[width] duration-[2400ms] ease-out" style={{ width: heat + "%" }} />
          </div>
          <div className="flex justify-between font-tech text-sm text-dim"><span>{heat}%</span><span>IR</span></div>
          <button type="button" onClick={() => setCold(!cold)} className="btn btn-ghost mt-5 w-full">
            {cold ? "Bring the reactor back up" : "Go cold"}
          </button>
        </div>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="band bg-gradient-to-b from-space to-space-2">
      <div className="mx-auto grid max-w-[1240px] items-start gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
        <div>
          <span className="label">The studio</span>
          <h2 className="h2 mb-6 flex items-center gap-4"><Sigil size={44} /> AetherForge</h2>
          <p className="max-w-[60ch]">
            AetherForge is an independent studio making science-fantasy games with their hands on the controls: ships
            you fly by feel, decks you can walk, and crews worth bringing home. The Velum is our first game.
          </p>
          <p className="text-[13px] text-dim">Sample studio copy. Swap in your own in src/App.jsx.</p>
        </div>
        <div>
          <dl className="hud m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 p-6">
            <dt className="font-tech text-sm font-semibold text-hud">Game</dt><dd className="m-0">The Velum</dd>
            <dt className="font-tech text-sm font-semibold text-hud">Genre</dt><dd className="m-0">Space sim, tactical RPG</dd>
            <dt className="font-tech text-sm font-semibold text-hud">Platform</dt><dd className="m-0">PC (Windows)</dd>
            <dt className="font-tech text-sm font-semibold text-hud">Engine</dt><dd className="m-0">Godot 4</dd>
            <dt className="font-tech text-sm font-semibold text-hud">Status</dt><dd className="m-0">In development</dd>
            <dt className="font-tech text-sm font-semibold text-hud">Store</dt><dd className="m-0">Coming soon to Steam</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-line px-[max(5vw,18px)] py-8 font-tech text-sm text-dim">
      <span className="flex items-center gap-2"><Sigil size={22} /> © {new Date().getFullYear()} AetherForge</span>
      <span>The Velum is in development. Everything shown is work in progress.</span>
      <span className="ml-auto">Coming soon to Steam</span>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Premise />
        <Features />
        <StarChart />
        <Crew />
        <Resonance />
        <Leviathan />
        <Studio />
      </main>
      <Footer />
    </>
  );
}
