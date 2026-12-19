
import { Link } from "react-router-dom";

const principles = [
  {
    number: "01",
    title: "Purpose before technology",
    description:
      "We believe technology should serve a purpose. We begin by understanding the problem before deciding how to solve it.",
  },
  {
    number: "02",
    title: "Execution matters",
    description:
      "Ideas create possibilities, but execution brings them to life. We value the process of turning concepts into functional products.",
  },
  {
    number: "03",
    title: "Continuous improvement",
    description:
      "We understand that great products are never finished. Learning, feedback and improvement are part of our process.",
  },
  {
    number: "04",
    title: "Long-term thinking",
    description:
      "We are interested in building products and solutions that can create lasting value, not just temporary excitement.",
  },
];

function About() {
  return (
    <main className="overflow-hidden bg-black px-6 pb-20 pt-40 text-white">

      <div className="mx-auto max-w-7xl">

        <section className="pb-32">
          <p className="mb-8 text-xs uppercase tracking-[0.3em] text-neutral-500">
            / About Ctrl X
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight md:text-8xl">
            We exist to turn
            <br />
            ideas into
            <span className="text-neutral-500"> solutions.</span>
          </h1>

          <p className="mt-10 max-w-2xl text-lg leading-9 text-neutral-400">
            Ctrl X is an independent technology company focused on
            developing digital products that address real-world
            challenges. We combine creativity, technology and
            execution to transform meaningful ideas into practical
            solutions.
          </p>
        </section>

        <section className="grid gap-12 border-t border-white/10 py-24 md:grid-cols-2">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-500">
              / Our Story
            </p>
            <h2 className="text-4xl font-semibold md:text-6xl">
              Built around a simple belief.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-neutral-400">
            <p>
              The world is full of problems waiting for better
              solutions. Many of these challenges can be addressed
              through thoughtful innovation and the effective use
              of technology.
            </p>
            <p>
              Ctrl X was established around this belief: that ideas
              should not remain ideas. They should be explored,
              developed and transformed into products that people
              can actually use.
            </p>
            <p>
              Our focus is on building products of our own,
              understanding the people who use them and continuously
              improving the solutions we create.
            </p>
          </div>
        </section>

        <section className="border-y border-white/10 py-24">
          <p className="mb-8 text-xs uppercase tracking-[0.3em] text-neutral-500">
            / Our Mission
          </p>
          <h2 className="max-w-5xl text-4xl font-semibold leading-tight md:text-6xl">
            To build meaningful digital products that solve
            problems, simplify experiences and create value.
          </h2>
        </section>

        <section className="py-24">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-500">
                / Our Vision
              </p>
              <h2 className="text-4xl font-semibold md:text-6xl">
                A future shaped by useful technology.
              </h2>
            </div>

            <p className="text-lg leading-9 text-neutral-400">
              We envision Ctrl X growing into a technology company
              known for building useful, reliable and impactful
              products. Our ambition is to develop solutions that
              reach beyond individual users and contribute to
              meaningful progress across different industries.
            </p>
          </div>
        </section>

        <section className="border-t border-white/10 py-24">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-neutral-500">
            / What Guides Us
          </p>
          <h2 className="mb-16 text-4xl font-semibold md:text-6xl">
            Our principles.
          </h2>

          <div className="border-t border-white/10">
            {principles.map((item) => (
              <div
                key={item.number}
                className="grid gap-5 border-b border-white/10 py-9 md:grid-cols-[100px_1fr_1fr]"
              >
                <span className="text-sm text-neutral-600">
                  {item.number}
                </span>

                <h3 className="text-2xl font-medium">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-neutral-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white px-8 py-16 text-black md:px-16 md:py-24">
          <h2 className="max-w-4xl text-4xl font-semibold md:text-6xl">
            We believe the next great solution could start with one idea.
          </h2>

          <Link
            to="/products"
            className="mt-10 inline-flex rounded-full bg-black px-8 py-4 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Explore our products ↗
          </Link>
        </section>

      </div>
    </main>
  );
}

export default About;
