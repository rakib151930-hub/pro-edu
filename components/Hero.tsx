import { useState } from "react";
import { images } from "../app/data";

const slides = [
  { title: "Get Started Digital Learning", img: images.hero },
  { title: "Learn From Expert Mentors", img: images.hero },
  { title: "Build Your Career Today", img: images.hero },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const prev = () => setI((i - 1 + slides.length) % slides.length);
  const next = () => setI((i + 1) % slides.length);

  return (
    <section id="home" className="mx-auto max-w-[1320px] px-4 sm:px-6">
      <div className="relative overflow-hidden rounded bg-gray-700">
        <img
          src={slides[i].img}
          alt=""
          className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[540px]"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
          <h1 className="max-w-xl text-3xl font-semibold sm:text-4xl lg:text-5xl">
            {slides[i].title}
          </h1>
          <p className="mt-4 max-w-md text-xs sm:text-sm">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout.
          </p>
          <a
            href="#courses"
            className="mt-6 rounded bg-brand px-6 py-2 text-sm font-medium hover:bg-brand-dark"
          >
            Get Started
          </a>
        </div>

        <button onClick={prev} aria-label="Previous" className="absolute left-3 top-1/2 -translate-y-1/2 text-3xl text-white">‹</button>
        <button onClick={next} aria-label="Next" className="absolute right-3 top-1/2 -translate-y-1/2 text-3xl text-white">›</button>
      </div>
    </section>
  );
}