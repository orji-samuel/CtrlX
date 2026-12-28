
import { Link } from "react-router-dom";
import servHero from "../assets/serv-hero.png"
import servtwo from "../assets/serv-two.png"

const services = [
  {
    number: "01",
    title: "Identifying Problems",
    description:
      "We pay attention to everyday challenges, industry gaps and opportunities where technology can make a meaningful difference.",
    details: [
      "Understanding user challenges",
      "Researching existing problems",
      "Identifying opportunities",
    ],
  },
  {
    number: "02",
    title: "Product Research & Planning",
    description:
      "Before building, we explore the problem, understand the intended users and develop a clear direction for the solution.",
    details: [
      "Concept development",
      "Product planning",
      "Solution exploration",
    ],
  },
  {
    number: "03",
    title: "Software Development",
    description:
      "We transform product concepts into working digital experiences using appropriate technologies and thoughtful engineering.",
    details: [
      "Frontend development",
      "Backend development",
      "Application development",
    ],
  },
  {
    number: "04",
    title: "Product Evolution",
    description:
      "We continuously improve our products through feedback, testing, updates and the exploration of new possibilities.",
    details: [
      "Product improvements",
      "Performance and reliability",
      "Feature development",
    ],
  },
];

function Services() {
  return (
    <main className="overflow-hidden bg-black px-6 pb-24 pt-40 text-white">
      <div className="mx-auto max-w-7xl">

        {/* HERO */}
        <section className="pb-20">
          <p className="mb-8 text-xs uppercase tracking-[0.3em] text-neutral-500">
            / What We Do
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-tight md:text-8xl">
            We identify.
            <br />
            We develop.
            <br />
            <span className="text-neutral-500">We create.</span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-2xl text-lg leading-9 text-neutral-400">
              Ctrl X focuses on the research, development and
              continuous improvement of digital products.
              Our work is driven by problems worth solving and
              opportunities worth exploring.
            </p>
            <span className="text-xs uppercase tracking-widest text-neutral-600">
              Our process / 01—04
            </span>
          </div>
        </section>

        {/* MAIN HERO IMAGE PLACEHOLDER */}
        <section className="mb-28">
          <div
            role="img"
            aria-label="Services hero image placeholder"
            className="relative aspect-[16/7] overflow-hidden rounded-2xl bg-[#191919] md:aspect-[21/8]"
            style={{ backgroundImage: `url(${servHero})`, backgroundSize: "cover", backgroundPosition: "center" }}
          >
            <div className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.25em] text-white/30 md:bottom-10 md:left-10">
              Ctrl X / Our Approach
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="border-t border-white/10 py-20">
          <div className="mb-16 max-w-3xl">
            <h2 className="text-4xl font-semibold md:text-6xl">
              How we approach our work.
            </h2>
            <p className="mt-6 leading-8 text-neutral-400">
              Building useful products requires more than writing
              code. It requires understanding, planning, creativity,
              engineering and continuous improvement.
            </p>
          </div>

          <div className="border-t border-white/10">
            {services.map((service) => (
              <article
                key={service.number}
                className="grid gap-8 border-b border-white/10 py-12 md:grid-cols-[70px_1.2fr_0.8fr]"
              >
                <span className="text-sm text-neutral-600">
                  {service.number}
                </span>

                <div>
                  <h3 className="text-2xl font-semibold md:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-5 max-w-lg text-sm leading-8 text-neutral-400">
                    {service.description}
                  </p>
                </div>

                <div>
                  <p className="mb-5 text-xs uppercase tracking-[0.2em] text-neutral-600">
                    Areas of Focus
                  </p>

                  <ul className="space-y-4">
                    {service.details.map((detail) => (
                      <li key={detail} className="text-sm text-neutral-400">
                        <span className="mr-3 text-neutral-600">↗</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* OUR APPROACH */}
        <section className="grid items-center gap-12 border-y border-white/10 py-24 md:grid-cols-2">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-500">
              / Our Approach
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold leading-tight md:text-6xl">
              We build products, not just projects.
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-9 text-neutral-400">
              Ctrl X is focused on developing and growing its own
              technology products. We want to build solutions that
              continue to create value, evolve with their users and
              address meaningful challenges.
            </p>
          </div>

          <div
            role="img"
            aria-label="Technology approach image placeholder"
            className="aspect-[5/4] rounded-2xl bg-[#191919]"
            style={{ backgroundImage: `url(${servtwo})`, backgroundSize: "cover", backgroundPosition: "center" }}
          />
        </section>

        {/* CTA */}
        <section className="py-24">
          <h2 className="max-w-4xl text-4xl font-semibold md:text-6xl">
            Have a problem you think technology could solve?
          </h2>

          <p className="mt-7 max-w-xl leading-8 text-neutral-400">
            We would like to hear about it. Tell us what the
            challenge is and why you think it deserves a solution.
          </p>

          <Link
            to="/contact"
            className="mt-9 inline-flex rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition hover:bg-neutral-300"
          >
            Tell us about it ↗
          </Link>
        </section>

      </div>
    </main>
  );
}

export default Services;
