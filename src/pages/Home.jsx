
import { Link } from "react-router-dom";
import logoblack from "../assets/logoblack.png";
import { motion } from "motion/react";
// import AnimatedXMark from "../components/AnimatedXMark";
// import CtrlXIntro from "./xintro";

const products = [
  {
    number: "01",
    name: "EduManage",
    category: "Education Technology",
    description:
      "A school management platform designed to simplify school administration, academic management and communication.",
    status: "Our Product",
    path: "/products",
  },
  {
    number: "02",
    name: "Business X",
    category: "Business Technology",
    description:
      "A Ctrl X product initiative focused on creating smarter digital solutions for business operations.",
    status: "Explore",
    path: "/products",
  },
  {
    number: "03",
    name: "X Chat",
    category: "Communication Technology",
    description:
      "An initiative exploring better ways for people to connect, communicate and interact digitally.",
    status: "Explore",
    path: "/products",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Product Development",
    description:
      "We turn ideas into functional digital products, taking them from initial concepts through design, development and continuous improvement.",
  },
  {
    number: "02",
    title: "Problem Solving",
    description:
      "We identify real-world challenges and explore how technology can create practical, meaningful and sustainable solutions.",
  },
  {
    number: "03",
    title: "Technology Innovation",
    description:
      "We explore new possibilities, experiment with technology and develop better ways to solve existing problems.",
  },
  {
    number: "04",
    title: "Product Improvement",
    description:
      "We believe products should evolve. We continuously look for opportunities to improve functionality, usability and performance.",
  },
];

function Home() {
  return (
    <main className="overflow-hidden bg-black text-white">
    {/* <CtrlXIntro/> */}

      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pb-24 pt-36">
        <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-white/[0.04] blur-[120px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-white/[0.03] blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">

          <div className="max-w-4xl">
            <p className="mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-neutral-500">
              <span className="h-px w-10 bg-white" />
              Independent Technology Company
            </p>

            <motion.h1
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: {},
                    visible: {
                    transition: {
                        staggerChildren: 0.17,
                        delayChildren: 0.2,
                    },
                    },
                }}
                className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-7xl lg:text-8xl"
                >
                {["Ideas are", "nothing without", "execution."].map(
                    (line, index) => (
                    <motion.span
                        key={line}
                        className={`block ${
                        index === 2 ? "text-neutral-500" : ""
                        }`}
                        variants={{
                        hidden: {
                            opacity: 0,
                            y: 45,
                            filter: "blur(8px)",
                        },
                        visible: {
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                            transition: {
                            duration: 0.85,
                            ease: [0.22, 1, 0.36, 1],
                            },
                        },
                        }}
                    >
                        {line}
                    </motion.span>
                    )
                )}
            </motion.h1>

             <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.65 }}
                className="mt-9 max-w-xl text-base leading-8 text-neutral-400 md:text-lg"
                >
                We build digital products that solve real-world problems.
                Through technology, creativity and thoughtful execution,
                we transform ideas into solutions that make a difference.
            </motion.p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition hover:bg-neutral-300"
              >
                Explore our products <span className="ml-2">↗</span>
              </Link>

              <Link
                to="/about"
                className="rounded-full border border-white/20 px-8 py-4 text-sm font-medium text-white transition hover:border-white"
              >
                Discover Ctrl X
              </Link>
            </div>
          </div>

        <div className="relative mx-auto flex w-full max-w-[420px] flex-col items-center">
            {/* <motion.div
                initial={{
                opacity: 0,
                scale: 0.65,
                rotate: -15,
                }}
                animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
                }}
                transition={{
                duration: 1.1,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full max-w-[270px] text-white"
            >
                {/* <AnimatedXMark className="h-auto w-full" /> */}
            {/* </motion.div> */} 

            <motion.img
                src={logoblack}
                alt="Ctrl X logo"
                className="mt-8 w-40  md:w-60 md:mb-20 object-contain"
                initial={{
                opacity: 0,
                y: 20,
                scale: 0.9,
                }}
                animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                }}
                transition={{
                duration: 0.8,
                delay: 1.2,
                }}
            />

            </div>
        </div>

        <div className="absolute bottom-8 left-6 right-6 mx-auto flex max-w-7xl items-center justify-between border-t border-white/10 pt-6">
          <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-600 sm:text-xs">
            CTRL X — Turning ideas into products.
          </p>
          <p className="text-xs text-neutral-600">Scroll to explore ↓</p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-t border-white/10 px-6 py-28 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">

          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-500">
              / Who We Are
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Technology should do more than just exist.
              <span className="text-neutral-500">
                {" "}It should solve something.
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-base leading-8 text-neutral-400 md:text-lg">
              Ctrl X is an independent technology company focused on
              building digital products that address real-world needs.
              We believe that meaningful innovation begins with
              understanding problems and creating solutions that
              genuinely improve the way people live and work.
            </p>

            <p className="mt-6 text-base leading-8 text-neutral-400 md:text-lg">
              Rather than building technology for its own sake, we
              concentrate on products with purpose, functionality
              and the potential to make a lasting impact.
            </p>

            <Link
              to="/about"
              className="mt-9 inline-flex items-center gap-3 text-sm font-medium text-white transition hover:text-neutral-400"
            >
              More about Ctrl X <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="bg-[#090909] px-6 py-28 md:py-36">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.3em] text-neutral-500">
                / What We're Building
              </p>

              <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
                Products with
                <br />
                <span className="text-neutral-500">a purpose.</span>
              </h2>
            </div>

            <div className="max-w-md">
              <p className="leading-7 text-neutral-400">
                Our products are built around real needs, practical
                challenges and the belief that technology can make
                everyday experiences better.
              </p>

              <Link
                to="/products"
                className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-white hover:text-neutral-400"
              >
                View all products <span>↗</span>
              </Link>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {products.map((product) => (
              <Link
                to={product.path}
                key={product.number}
                className="group flex min-h-[370px] flex-col justify-between border border-white/10 bg-white/[0.02] p-7 transition duration-300 hover:border-white/40 hover:bg-white/[0.04] md:p-9"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-neutral-600">
                      {product.number} / PRODUCT
                    </span>
                    <span className="text-xs text-neutral-500">
                      {product.status}
                    </span>
                  </div>

                  <h3 className="mt-16 text-3xl font-semibold tracking-tight">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-xs uppercase tracking-[0.2em] text-neutral-500">
                    {product.category}
                  </p>

                  <p className="mt-7 text-sm leading-7 text-neutral-400">
                    {product.description}
                  </p>
                </div>

                <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">
                  <span className="text-xs text-neutral-500">
                    Discover product
                  </span>
                  <span className="transition group-hover:translate-x-2">↗</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="px-6 py-28 md:py-36">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-neutral-500">
              / What We Do
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              We don't just imagine possibilities.
              <span className="text-neutral-500">
                {" "}We build them.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl leading-8 text-neutral-400">
              Our work revolves around identifying problems, developing
              ideas and creating digital products that provide practical
              solutions. Every product begins with a purpose.
            </p>
          </div>

          <div className="mt-20 border-t border-white/10">
            {capabilities.map((item) => (
              <div
                key={item.number}
                className="grid gap-5 border-b border-white/10 py-9 transition hover:bg-white/[0.02] md:grid-cols-[100px_1fr_1fr] md:items-center md:gap-10"
              >
                <span className="text-sm text-neutral-600">
                  {item.number}
                </span>

                <h3 className="text-2xl font-medium tracking-tight">
                  {item.title}
                </h3>

                <p className="max-w-lg text-sm leading-7 text-neutral-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <Link
            to="/services"
            className="mt-10 inline-flex items-center gap-3 text-sm font-medium hover:text-neutral-400"
          >
            Explore what we do <span>↗</span>
          </Link>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="border-y border-white/10 bg-[#080808] px-6 py-28 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">

          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-500">
              / Our Philosophy
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Every great solution starts with a problem.
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-9 text-neutral-400">
              We believe technology is most valuable when it addresses
              something meaningful. The best products are not simply
              products that look impressive. They are products that
              people can depend on, understand and use to accomplish
              something important.
            </p>

            <p className="mt-7 text-lg leading-9 text-neutral-400">
              That belief shapes how we think, what we build and the
              direction in which we want to take Ctrl X.
            </p>
          </div>
        </div>
      </section>

      {/* CUSTOMER FEEDBACK */}
      <section className="px-6 py-28 md:py-36">
        <div className="mx-auto max-w-7xl">

          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-neutral-500">
            / Experiences & Feedback
          </p>

          <div className="grid gap-12 md:grid-cols-2 md:items-end">
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              The impact of what we build matters.
            </h2>

            <div>
              <p className="leading-8 text-neutral-400">
                We value the experiences, opinions and feedback of the
                people who interact with our products. Their experiences
                help us understand what works, what needs improvement
                and where we can do better.
              </p>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-3 text-sm font-medium hover:text-neutral-400"
              >
                Share your experience <span>↗</span>
              </Link>
            </div>
          </div>

          <div className="mt-16 border border-white/10 bg-white/[0.02] p-8 md:p-12">
            <p className="text-2xl font-medium leading-relaxed tracking-tight text-neutral-300 md:text-4xl">
              "Great products are built through listening, learning
              and continuously improving."
            </p>
            <p className="mt-8 text-xs uppercase tracking-[0.2em] text-neutral-600">
              The Ctrl X philosophy
            </p>
          </div>

          <p className="mt-6 text-xs text-neutral-600">
            Customer testimonials will be added as verified feedback
            becomes available.
          </p>
        </div>
      </section>

      {/* VISION */}
      <section className="bg-white px-6 py-28 text-black md:py-36">
        <div className="mx-auto max-w-7xl">

          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-500">
            / Looking Ahead
          </p>

          <h2 className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Building products today.
            <br />
            Creating possibilities for tomorrow.
          </h2>

          <div className="mt-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-8 text-neutral-600">
              Our ambition is to build a technology company whose
              products make meaningful contributions to everyday life.
              We want to keep exploring, creating and improving,
              one solution at a time.
            </p>

            <Link
              to="/about"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-black px-8 py-4 text-sm font-medium text-white transition hover:bg-neutral-800"
            >
              Our vision and story <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-6 py-28 md:py-40">
        <div className="mx-auto max-w-7xl">

          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-500">
            / Let's Connect
          </p>

          <h2 className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight md:text-8xl">
            Have a problem?
            <br />
            <span className="text-neutral-500">
              Let's find a solution.
            </span>
          </h2>

          <div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/10 pt-8 md:flex-row md:items-center">
            <p className="max-w-md leading-7 text-neutral-400">
              Are you interested in our products, have an idea worth
              exploring or know a problem that technology could solve?
              We'd like to hear from you.
            </p>

            <Link
              to="/contact"
              className="inline-flex w-fit items-center gap-4 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition hover:bg-neutral-300"
            >
              Get in touch <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;
