import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Fontali — Photography & Graphic Design from Sri Lanka" },
      {
        name: "description",
        content:
          "Fontali — Sri Lankan photographer and graphic designer. Editorial type craft meets the spirit of the wild.",
      },
      { property: "og:title", content: "Fontali — Photography & Graphic Design" },
      {
        property: "og:description",
        content: "Where type meets the wild. A Colombo-based studio of photography and design.",
      },
    ],
  }),
});

function ElephantSilhouette({ className, opacity = 0.08 }: { className?: string; opacity?: number }) {
  return (
    <svg
      viewBox="0 0 200 140"
      className={className}
      style={{ opacity }}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M40 95c-8-2-14-10-14-22 0-18 14-32 36-36 8-2 18-2 28 0 12 2 22 8 30 16 6 0 12 2 16 6 8 8 8 22 2 30-2 4-6 6-10 6h-4l-2 8c-1 4-4 6-8 6h-4c-3 0-5-2-6-5l-2-7H64l-2 7c-1 3-3 5-6 5h-4c-4 0-7-2-8-6l-2-8h-2zm70-30c4-2 8-2 12 0 2-6-2-12-8-14-2 4-4 10-4 14zm-50 6c4 0 6-2 6-6 0-3-2-6-6-6s-6 3-6 6c0 4 2 6 6 6zm70 8c-2 4-6 6-10 4 0 4 2 8 6 10 2-4 4-8 4-14z" />
    </svg>
  );
}

function CustomCursor() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const ring = document.createElement("div");
    ring.className = "fontali-cursor";
    const dot = document.createElement("div");
    dot.className = "fontali-cursor-dot";
    document.body.appendChild(ring);
    document.body.appendChild(dot);

    let rx = -100, ry = -100, dx = -100, dy = -100, tx = -100, ty = -100;
    let raf = 0;
    const move = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY;
      dot.style.transform = `translate(${tx}px, ${ty}px) translate(-50%,-50%)`;
    };
    const loop = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const over = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.closest('a, button, [data-cursor="hover"]')) ring.classList.add("is-hover");
    };
    const out = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.closest('a, button, [data-cursor="hover"]')) ring.classList.remove("is-hover");
    };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      ring.remove();
      dot.remove();
    };
  }, []);
  return null;
}

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Photography", href: "#work" },
  { label: "Design", href: "#design" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Index() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <CustomCursor />
      {/* NAV */}
      <nav
        className={`fixed top-0 left-0 right-0 z-100 transition-all duration-300 ${
          scrolled
            ? "bg-[rgba(10,9,7,0.92)] border-b border-border-gold backdrop-blur-sm"
            : "bg-transparent"
        }`}
        style={{ padding: scrolled ? "1.25rem 4rem" : "2rem 4rem" }}
      >
        <div className="flex items-center justify-between max-w-[1400px] mx-auto">
          <a href="#" className="font-display text-[22px] font-normal tracking-tight">
            Fontali<span className="text-accent">.</span>
          </a>
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="font-mono-dm text-[10px] uppercase tracking-[0.15em] text-muted-foreground hover:text-accent transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen w-full grid grid-cols-1 lg:grid-cols-2">
        {/* Left */}
        <div className="flex flex-col justify-center px-8 lg:px-16 py-32 lg:py-20 relative z-10">
          <div className="stagger flex items-center gap-4 mb-10" style={{ animationDelay: "0s" }}>
            <span className="block w-8 h-px bg-accent" />
            <span className="label-mono">Colombo, Sri Lanka</span>
          </div>

          <h1
            className="stagger font-display font-light leading-[0.9] tracking-[-0.02em] mb-10"
            style={{ fontSize: "clamp(72px, 11vw, 120px)", animationDelay: "0.15s" }}
          >
            Fon<span className="italic-gold">t</span>
            <br />
            ali<span className="text-accent">.</span>
          </h1>

          <p
            className="stagger font-body font-light text-[13px] leading-[1.7] text-muted-foreground max-w-[320px] mb-12"
            style={{ animationDelay: "0.3s" }}
          >
            Photography & Graphic Design — where every typeface tells a story and every frame
            holds the spirit of the wild.
          </p>

          <div className="stagger flex flex-wrap items-center gap-4" style={{ animationDelay: "0.45s" }}>
            <a
              href="#work"
              className="inline-block bg-accent text-accent-foreground px-7 py-4 font-mono-dm text-[10px] uppercase tracking-[0.15em] hover:bg-accent-hover transition-colors"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="inline-block border border-muted-foreground/40 text-muted-foreground px-7 py-4 font-mono-dm text-[10px] uppercase tracking-[0.15em] hover:border-accent hover:text-accent transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Right */}
        <div className="relative bg-card overflow-hidden min-h-[60vh] lg:min-h-screen">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 70% 40%, rgba(196,136,42,0.07) 0%, transparent 60%)",
            }}
          />
          <div
            className="absolute inset-y-0 left-0 w-32 hidden lg:block"
            style={{
              background:
                "linear-gradient(to right, var(--background) 0%, transparent 100%)",
            }}
          />
          <ElephantSilhouette
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] text-foreground"
            opacity={0.08}
          />
          <div
            className="absolute bottom-8 right-10 font-display font-light"
            style={{ fontSize: "64px", color: "rgba(196,136,42,0.15)" }}
          >
            Ali
          </div>

          {/* Floating placeholders */}
          <div className="float-a absolute top-[12%] right-[10%] w-32 h-40 bg-card-2 border border-border-gold overflow-hidden hidden md:flex items-end p-3" data-cursor="hover">
            <div>
              <div className="font-mono-dm text-[8px] uppercase tracking-[0.2em] text-accent">Frame 01</div>
              <div className="font-display text-[13px] text-foreground/80">Minneriya</div>
            </div>
            <span className="absolute inset-0 flex items-center justify-center font-display font-light text-foreground/[0.06]" style={{ fontSize: "90px" }}>A</span>
          </div>
          <div className="float-b absolute bottom-[18%] left-[8%] w-36 h-24 bg-card-2 border border-border overflow-hidden hidden md:flex items-end p-3" data-cursor="hover">
            <div>
              <div className="font-mono-dm text-[8px] uppercase tracking-[0.2em] text-accent">Type Study</div>
              <div className="font-display italic text-[13px] text-foreground/80">Serif</div>
            </div>
          </div>
          <div className="float-c absolute top-[40%] left-[12%] w-20 h-20 rounded-full border border-border-gold bg-card-2/60 hidden md:flex items-center justify-center" data-cursor="hover">
            <span className="font-display italic text-accent text-[28px]">t</span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="block w-px h-10 bg-accent scroll-pulse" />
          <span className="font-mono-dm text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            Scroll
          </span>
        </div>
      </section>

      {/* MARQUEE */}
      <div
        className="border-y overflow-hidden whitespace-nowrap py-4"
        style={{ background: "rgba(42, 31, 10, 0.8)" }}
      >
        <div className="marquee-track inline-flex">
          {[0, 1].map((i) => (
            <div key={i} className="inline-flex items-center gap-8 pr-8">
              {[
                "Photography",
                "Graphic Design",
                "Sri Lanka",
                "Typography",
                "Visual Identity",
                "Elephants & Light",
              ].map((w) => (
                <span key={w} className="inline-flex items-center gap-8">
                  <span className="font-mono-dm text-[10px] uppercase tracking-[0.25em] text-accent">
                    {w}
                  </span>
                  <span className="text-accent/50">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="max-w-[1200px] mx-auto px-6 lg:px-16 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
          <div className="relative aspect-[3/4] bg-card border border-border overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono-dm text-[9px] uppercase tracking-[0.2em] text-foreground/30">
                Portrait
              </span>
            </div>
            <ElephantSilhouette
              className="absolute bottom-10 left-1/2 -translate-x-1/2 w-2/3 text-foreground"
              opacity={0.04}
            />
            <div className="absolute bottom-0 right-0 h-[3px] bg-accent" style={{ width: "60%" }} />
          </div>

          <div>
            <div className="flex items-center gap-4 mb-8">
              <span className="label-mono">About</span>
              <span className="block w-16 h-px bg-accent" />
            </div>
            <h2
              className="font-display font-light leading-[1.05] tracking-[-0.01em] mb-8"
              style={{ fontSize: "clamp(44px, 6vw, 72px)" }}
            >
              Where type meets <span className="italic-gold">the wild</span>.
            </h2>
            <p className="font-body font-light text-[15px] leading-[1.8] text-muted-foreground mb-5">
              Fontali is born from two devotions — <em className="italic-gold not-italic">FONT</em>,
              a quiet obsession with letterforms and the discipline of typography, and{" "}
              <em className="italic-gold not-italic">ALI</em>, the Sinhala word for elephant — a
              tribute to the spiritual presence of Sri Lanka's wildlife.
            </p>
            <p className="font-body font-light text-[15px] leading-[1.8] text-muted-foreground mb-12">
              The studio moves between wildlife photography and editorial design, building visual
              identities and frames that hold both precision and soul.
            </p>

            <div className="grid grid-cols-3 border-t border-border">
              {[
                { n: "8+", l: "Years" },
                { n: "240", l: "Projects" },
                { n: "60+", l: "Clients" },
              ].map((s, i) => (
                <div
                  key={s.l}
                  className={`py-6 ${i > 0 ? "border-l border-border" : ""} text-center`}
                >
                  <div className="font-display font-light text-accent text-[42px] leading-none mb-2">
                    {s.n}
                  </div>
                  <div className="font-mono-dm text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="work" className="bg-card py-28">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-16">
          <div className="flex items-center gap-4 mb-8">
            <span className="label-mono">Selected Work</span>
            <span className="block w-16 h-px bg-accent" />
          </div>
          <h2
            className="font-display font-light leading-[1.05] tracking-[-0.01em] mb-16"
            style={{ fontSize: "clamp(44px, 6vw, 72px)" }}
          >
            A window into <span className="italic-gold">the frame</span>.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-1 md:grid-rows-2 gap-[2px] min-h-[700px]">
            <PortfolioItem
              title="Minneriya Twilight"
              category="Wildlife Photography"
              className="md:row-span-2"
              big
            />
            <PortfolioItem title="Forma Identity" category="Brand Design" />
            <PortfolioItem title="Golden Hour" category="Landscape" />
            <PortfolioItem title="Celadon Type" category="Typography Poster" />
            <PortfolioItem title="Ella Drift" category="Portrait Series" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-16 py-28">
        <div className="flex items-center gap-4 mb-8">
          <span className="label-mono">Services</span>
          <span className="block w-16 h-px bg-accent" />
        </div>
        <h2
          className="font-display font-light leading-[1.05] tracking-[-0.01em] mb-16"
          style={{ fontSize: "clamp(44px, 6vw, 72px)" }}
        >
          Craft, with <span className="italic-gold">intent</span>.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-border">
          {[
            {
              n: "01",
              t: "Photography",
              d: "Wildlife, landscape, portrait and editorial work across the island of Sri Lanka.",
            },
            {
              n: "02",
              t: "Brand & Identity",
              d: "Visual identity systems built on typographic excellence and quiet confidence.",
            },
            {
              n: "03",
              t: "Type & Print",
              d: "Editorial layouts, typographic posters and considered print design.",
            },
          ].map((s) => (
            <div
              key={s.n}
              className="relative bg-background hover:bg-card transition-colors duration-300 px-8 py-12 group"
            >
              <span
                className="absolute top-6 right-6 font-display font-light text-accent/[0.08]"
                style={{ fontSize: "48px" }}
              >
                {s.n}
              </span>
              <svg
                className="w-10 h-10 text-accent mb-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <h3 className="font-display font-normal text-[24px] mb-4">{s.t}</h3>
              <p className="font-body font-light text-[13px] leading-[1.8] text-muted-foreground">
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-16">
        <div
          className="bg-card border-l-2 border-accent py-10 px-12 my-12"
        >
          <p className="font-display font-light italic text-foreground leading-[1.5]" style={{ fontSize: "26px" }}>
            "Fontali sees the things the rest of us miss — the quiet weight of a serif, the breath
            of a forest at dusk. Working with them changed how we think about our brand."
          </p>
          <p className="mt-6 font-mono-dm text-[10px] uppercase tracking-[0.2em] text-accent">
            — Studio Anuradha, Creative Director
          </p>
        </div>
      </section>

      {/* GRAPHIC DESIGN */}
      <section id="design" className="max-w-[1200px] mx-auto px-6 lg:px-16 py-28">
        <div className="flex items-center gap-4 mb-8">
          <span className="label-mono">Graphic Design</span>
          <span className="block w-16 h-px bg-accent" />
        </div>
        <h2
          className="font-display font-light leading-[1.05] tracking-[-0.01em] mb-16"
          style={{ fontSize: "clamp(44px, 6vw, 72px)" }}
        >
          Type as <span className="italic-gold">art</span>.
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[1px] bg-border">
          {[
            { glyph: "Aa", name: "Serif Study", cat: "Typography" },
            { glyph: "Fi", name: "Forma", cat: "Identity" },
            { glyph: "ශ්‍රී", name: "Sinhala Script", cat: "Lettering" },
            { glyph: "42°", name: "Latitude", cat: "Editorial" },
          ].map((g) => (
            <div
              key={g.name}
              className="relative aspect-[4/5] bg-card border border-border overflow-hidden flex items-end p-6"
            >
              <span
                className="absolute inset-0 flex items-center justify-center font-display font-light pointer-events-none"
                style={{
                  fontSize: "clamp(120px, 18vw, 220px)",
                  color: "rgba(240,234,224,0.06)",
                  lineHeight: 1,
                }}
              >
                {g.glyph}
              </span>
              <div className="relative z-10">
                <div className="font-display font-normal text-[16px]">{g.name}</div>
                <div className="font-mono-dm text-[9px] uppercase tracking-[0.2em] text-accent mt-1">
                  {g.cat}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-card py-28">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-16 text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="block w-8 h-px bg-accent" />
            <span className="label-mono">Contact</span>
            <span className="block w-8 h-px bg-accent" />
          </div>
          <h2
            className="font-display font-light leading-[1.05] tracking-[-0.01em] mb-8"
            style={{ fontSize: "clamp(44px, 6vw, 72px)" }}
          >
            Let's build <span className="italic-gold">something</span>.
          </h2>
          <p className="font-body font-light text-[15px] text-muted-foreground max-w-[520px] mx-auto mb-10">
            Open for commissions, collaborations, and conversations about typography, wildlife and
            the slow craft of a frame.
          </p>
          <a
            href="mailto:hello@fontali.lk"
            className="inline-block font-display font-light text-accent hover:text-accent-hover transition-colors mb-12"
            style={{ fontSize: "32px" }}
          >
            hello@fontali.lk
          </a>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:hello@fontali.lk"
              className="inline-block bg-accent text-accent-foreground px-7 py-4 font-mono-dm text-[10px] uppercase tracking-[0.15em] hover:bg-accent-hover transition-colors"
            >
              Start a Project
            </a>
            <a
              href="#"
              className="inline-block border border-muted-foreground/40 text-muted-foreground px-7 py-4 font-mono-dm text-[10px] uppercase tracking-[0.15em] hover:border-accent hover:text-accent transition-colors"
            >
              Download Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border px-6 lg:px-16 py-10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-mono-dm text-[9px] uppercase tracking-[0.2em] text-muted-foreground/40">
            © 2026 Fontali Studio
          </div>
          <div className="flex items-center gap-8">
            {["Behance", "Instagram", "Dribbble", "LinkedIn"].map((s) => (
              <a
                key={s}
                href="#"
                className="font-mono-dm text-[9px] uppercase tracking-[0.2em] text-muted-foreground hover:text-accent transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
          <div className="font-mono-dm text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            Colombo, Sri Lanka
          </div>
        </div>
      </footer>
    </div>
  );
}

function PortfolioItem({
  title,
  category,
  className = "",
  big = false,
}: {
  title: string;
  category: string;
  className?: string;
  big?: boolean;
}) {
  return (
    <div
      className={`relative bg-card-2 overflow-hidden cursor-pointer flex items-end hover-line group min-h-[260px] ${className}`}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 60%, rgba(196,136,42,0.08), transparent 70%)",
        }}
      />
      <ElephantSilhouette
        className={`absolute ${
          big ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4" : "right-[-20px] bottom-[-10px] w-1/2"
        } text-foreground transition-transform duration-700 group-hover:scale-105`}
        opacity={big ? 0.07 : 0.05}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(10,9,7,0.9), transparent)",
        }}
      />
      <div className="relative z-10 p-6">
        <div className="font-display font-normal text-[18px] mb-1">{title}</div>
        <div className="font-mono-dm text-[9px] uppercase tracking-[0.2em] text-accent">
          {category}
        </div>
      </div>
    </div>
  );
}
