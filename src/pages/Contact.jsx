
import { Link } from "react-router-dom";
import contHero from "../assets/cont-hero.png"
import conttwo from "../assets/cont-two.png"

const Contact = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-black px-6 pb-24 pt-40 text-white">
      <div className="mx-auto max-w-7xl">

        {/* INTRODUCTION */}
        <section className="pb-20">
          <p className="mb-8 text-xs uppercase tracking-[0.3em] text-neutral-500">
            / Contact Ctrl X
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight md:text-8xl">
            Every solution
            <br />
            starts with a
            <span className="text-neutral-500"> conversation.</span>
          </h1>

          <p className="mt-10 max-w-2xl text-lg leading-9 text-neutral-400">
            Whether you want to explore our products, share feedback
            or tell us about a problem that deserves a solution,
            we would like to hear from you.
          </p>
        </section>

        {/* CONTACT HERO IMAGE */}
        <section className="mb-28">
          <div
            role="img"
            aria-label="Contact Ctrl X hero image placeholder"
            className="relative aspect-[16/7] overflow-hidden rounded-2xl bg-[#191919] md:aspect-[21/8]"
            style={{ backgroundImage: `url(${contHero})`, backgroundSize: "cover", backgroundPosition: "center" }}
          >
            <span className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.25em] text-white/30 md:bottom-10 md:left-10">
              Ctrl X / Let's Connect
            </span>
          </div>
        </section>

        {/* REASONS TO CONNECT */}
        <section className="grid gap-6 border-y border-white/10 py-16 md:grid-cols-3">

          <div>
            <span className="text-xs text-neutral-600">
              01 / PRODUCTS
            </span>

            <h2 className="mt-7 text-2xl font-semibold">
              Interested in our products?
            </h2>

            <p className="mt-5 text-sm leading-7 text-neutral-400">
              Learn more about what we build and how our products
              can help address your needs.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-block text-sm transition hover:text-neutral-400"
            >
              Explore products ↗
            </Link>
          </div>

          <div>
            <span className="text-xs text-neutral-600">
              02 / IDEAS
            </span>

            <h2 className="mt-7 text-2xl font-semibold">
              Have a problem to share?
            </h2>

            <p className="mt-5 text-sm leading-7 text-neutral-400">
              Tell us about a real-world challenge you believe
              could benefit from a digital solution.
            </p>

            <Link
              to="/services"
              className="mt-7 inline-block text-sm transition hover:text-neutral-400"
            >
              What we do ↗
            </Link>
          </div>

          <div>
            <span className="text-xs text-neutral-600">
              03 / FEEDBACK
            </span>

            <h2 className="mt-7 text-2xl font-semibold">
              Have feedback?
            </h2>

            <p className="mt-5 text-sm leading-7 text-neutral-400">
              Your experiences and suggestions can help us
              understand how to improve our products.
            </p>

            <Link
              to="/about"
              className="mt-7 inline-block text-sm transition hover:text-neutral-400"
            >
              About Ctrl X ↗
            </Link>
          </div>

        </section>

        {/* GET IN TOUCH */}
        <section className="grid gap-12 py-24 md:grid-cols-2 md:items-center">

          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-neutral-500">
              / Get in Touch
            </p>

            <h2 className="text-4xl font-semibold leading-tight md:text-6xl">
              Let's start a conversation.
            </h2>

            <p className="mt-8 max-w-lg leading-8 text-neutral-400">
              We believe meaningful solutions begin with
              understanding. Reach out to Ctrl X and tell us
              what you have in mind.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10">
            {/* CONTACT IMAGE SPACE */}
            <div
              role="img"
              aria-label="Contact information image placeholder"
              className="aspect-[16/9] bg-[#191919]"
              style={{ backgroundImage: `url(${conttwo})`, backgroundSize: "cover", backgroundPosition: "center" }}
            />

            <div className="p-8 md:p-10">
              <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
                Connect with us
              </p>

              <h3 className="mt-8 text-2xl font-semibold">
                Ctrl X
              </h3>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Independent Technology Company
                <br />
                Turning ideas into products.
              </p>

              <div className="mt-10 border-t border-white/10 pt-8">
                <p className="mb-5 text-sm text-neutral-500">
                  Reach out to us through our official email.
                </p>

                <a
                  href="mailto:ctrlxofficial@gmail.com"
                  className="text-sm text-blue-200 underline underline-offset-4 transition hover:text-white"
                >
                  ctrlxofficial@gmail.com ↗
                </a>
              </div>
            </div>
          </div>

        </section>

        {/* FINAL CTA */}
        <section className="bg-white px-8 py-16 text-black md:px-16 md:py-24">
          <h2 className="max-w-4xl text-4xl font-semibold md:text-6xl">
            Something worth solving?
          </h2>

          <p className="mt-7 max-w-xl leading-8 text-neutral-600">
            We are interested in ideas, challenges and opportunities
            that could lead to meaningful digital products.
          </p>

          <Link
            to="/products"
            className="mt-9 inline-flex rounded-full bg-black px-8 py-4 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            Discover Ctrl X ↗
          </Link>
        </section>

      </div>
    </main>
  );
};

export default Contact;
