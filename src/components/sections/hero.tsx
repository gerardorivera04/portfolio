import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";

export function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-[90vh] flex-col items-center justify-center px-6 py-24 text-center"
    >
      <p className="mb-6 text-sm font-medium tracking-widest text-zinc-500 uppercase">
        Computer Science · Georgia State University · Class of 2026
      </p>
      <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
        <AnimatedGradientText>Gerardo Rivera</AnimatedGradientText>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-zinc-400 sm:text-xl">
        Building software that's worth shipping — one project at a time.
      </p>
      <div className="mt-10 flex items-center gap-4">
        <a
          href="#projects"
          className="rounded-full bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-400"
        >
          See my work
        </a>
        <a
          href="#contact"
          className="rounded-full border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
        >
          Get in touch
        </a>
      </div>
    </section>
  );
}
