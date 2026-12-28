
import { Link } from "react-router-dom";
import prodA from "../assets/prod-a.png"
import busX from "../assets/bus-x.png"
import edum from "../assets/edum.png"
import xch from "../assets/xch-h.png"

const products = [
  {
    number: "01",
    img : edum,
    name: "EduManage",
    category: "Education Technology",
    description:
      "An offline-first school management platform designed to make school administration easier. EduManage brings together academic records, student management, attendance, results, fees and school communication in one system.",
    features: [
      "School administration",
      "Academic and result management",
      "Attendance tracking",
      "Fees and payments management",
      "Parent and teacher access",
    ],
    status: "Education",
    link: 'www.edumanage.online',
  },
  {
    number: "02",
    img: busX,
    name: "Business X",
    category: "Business Technology",
    description:
      "A Ctrl X product initiative focused on developing digital solutions that address practical business needs and improve everyday business operations.",
    features: [
      "Business-focused technology",
      "Practical digital solutions",
      "Simplified business experiences",
    ],
    status: "Business",
    link: "",
  },
  {
    number: "03",
    img: xch,
    name: "X Chat",
    category: "Communication Technology",
    description:
      "A Ctrl X product initiative exploring digital communication and better ways for people to connect and interact.",
    features: [
      "Digital communication",
      "Connected experiences",
      "Communication-focused technology",
    ],
    status: "Communication",
    link: "",
  },
];

function Products() {
  return (
    <main className="overflow-hidden bg-black px-6 pb-24 pt-40 text-white">
      <div className="mx-auto max-w-7xl">

        {/* HERO */}
        <section className="pb-20">
          <p className="mb-8 text-xs uppercase tracking-[0.3em] text-neutral-500">
            / The Ctrl X Ecosystem
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-tight md:text-8xl">
            Different problems.
            <br />
            Different products.
            <br />
            <span className="text-neutral-500">One purpose.</span>
          </h1>

          <p className="mt-10 max-w-2xl text-lg leading-9 text-neutral-400">
            We build digital products around real-world needs.
            Each product represents an opportunity to solve a
            problem, improve an experience and create value.
          </p>
        </section>

        {/* PRODUCTS HERO IMAGE */}
        <section className="mb-28">
          <div
            role="img"
            aria-label="Ctrl X products hero image placeholder"
            className="relative aspect-[16/7] overflow-hidden rounded-2xl bg-[#191919] md:aspect-[21/8]"
            style={{ backgroundImage: `url(${prodA})`, backgroundSize: "cover", backgroundPosition: "center" }}
          >

            <span className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.25em] text-white/30 md:bottom-10 md:left-10">
              Ctrl X / Our Products
            </span>
          </div>
        </section>

        {/* INDIVIDUAL PRODUCTS */}
        <section className="border-t border-white/10">
          {products.map((product) => (
            <article
              key={product.number}
              className="border-b border-white/10 py-16 md:py-24"
            >
              <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs uppercase tracking-[0.25em] text-neutral-600">
                  {product.number} / {product.category}
                </p>

                <span className="text-xs uppercase tracking-[0.2em] text-neutral-600">
                  {product.status}
                </span>
              </div>

              <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">

                {/* UNIQUE PRODUCT IMAGE SPACE */}
                <div
                  role="img"
                  aria-label={`${product.name} product image placeholder`}
                  className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-[#191919]"
                  style={{ backgroundImage: `url(${product.img})`, backgroundSize: "cover", backgroundPosition: "center" }}
                >
                  <span className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.2em] text-white/30">
                    {product.name} / Product Visual
                  </span>
                </div>

                {/* PRODUCT INFORMATION */}
                <div>
                  <h2 className="text-5xl font-semibold tracking-tight md:text-7xl">
                    {product.name}
                  </h2>

                  <p className="mt-8 max-w-xl text-base leading-8 text-neutral-400">
                    {product.description}
                  </p>

                  <div className="mt-10">
                    <p className="mb-6 text-xs uppercase tracking-[0.25em] text-neutral-500">
                      Product Focus
                    </p>

                    <ul className="border-t border-white/10">
                      {product.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-4 border-b border-white/10 py-5 text-sm text-neutral-300"
                        >
                          <span className="text-neutral-600">↗</span>
                          {feature}
                        </li>
                      ))}
                      <li>
                        <a href='www.edumanage.online'>Visit Edumanage</a>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>
            </article>
          ))}
        </section>

        {/* CTA */}
        <section className="mt-28 bg-white px-8 py-16 text-black md:px-16 md:py-24">
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            / Have a Problem?
          </p>

          <h2 className="mt-8 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
            Tell us what needs solving.
          </h2>

          <p className="mt-7 max-w-xl leading-8 text-neutral-600">
            We are always interested in understanding problems
            that could inspire meaningful digital products.
          </p>

          <Link
            to="/contact"
            className="mt-9 inline-flex rounded-full bg-black px-8 py-4 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            Contact Ctrl X ↗
          </Link>
        </section>

      </div>
    </main>
  );
}

export default Products;
