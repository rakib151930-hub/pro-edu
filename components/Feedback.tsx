import { useState } from "react";
import { images } from "../app/data";

const text =
  "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum.";

// 2 ta pic ache, tai 4 ta feedback-e ghuriye use korlam
const feedbacks = [
  { name: "Awlad Hossain", role: "UI Designer", img: images.avatars[0] },
  { name: "Shanta Akter", role: "Graphic Designer", img: images.avatars[1] },
  { name: "Awlad Hossain", role: "UI Designer", img: images.avatars[0] },
  { name: "Shanta Akter", role: "Graphic Designer", img: images.avatars[1] },
];

function Card({ f }: { f: (typeof feedbacks)[number] }) {
  return (
    <div className="border border-gray-100 p-6">
      <div className="flex items-start justify-between">
        <span className="text-6xl leading-none text-gray-300">“</span>
        <span className="text-sm tracking-widest text-orange-400">★★★★★</span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-gray-500 sm:text-sm">{text}</p>
      <div className="mt-5 flex items-center gap-3">
        <img src={f.img} alt={f.name} className="h-9 w-9 rounded-full object-cover" />
        <div>
          <p className="text-sm font-semibold">{f.name}</p>
          <p className="text-xs text-gray-400">{f.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Feedback() {
  const [i, setI] = useState(0);
  const n = feedbacks.length;
  const prev = () => setI((i - 1 + n) % n);
  const next = () => setI((i + 1) % n);

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">Some Students Feedback</h2>
        <p className="mt-3 text-sm text-gray-500">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout.
        </p>
      </div>

      <div className="relative mt-10">
        {/* Mobile: 1 ta card. Tablet+: 2 ta card */}
        <div className="grid gap-5 md:grid-cols-2">
          <Card f={feedbacks[i]} />
          <div className="hidden md:block">
            <Card f={feedbacks[(i + 1) % n]} />
          </div>
        </div>

        {/* Arrow button: mobile-e niche, desktop-e duposhe */}
        <div className="mt-6 flex justify-center gap-3 lg:mt-0 lg:block">
          <button
            onClick={prev}
            aria-label="Previous"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-brand lg:absolute lg:-left-5 lg:top-1/2 lg:-translate-y-1/2"
          >
            ‹
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white lg:absolute lg:-right-5 lg:top-1/2 lg:-translate-y-1/2"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}