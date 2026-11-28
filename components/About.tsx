import { useState } from "react";
import { images } from "../app/data";

const stats = [
  { value: "3.2K+", label: "Online Course" },
  { value: "600+", label: "Expert member" },
  { value: "1k+", label: "Rating & Review" },
];

export default function About() {
  const [more, setMore] = useState(false);

  return (
    <section id="about" className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6">
      <div className="grid overflow-hidden bg-soft md:grid-cols-2">
        <img
          src={images.about}
          alt="Learning"
          className="h-80 w-full object-cover md:h-full"
        />

        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Explore The elearning Institute
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-gray-500">
            There are many variations of passages of Lorem Ipsum available, but
            the majority have suffered alteration in some form, by injected
            humour, or randomised words which don't look even slightly
            believable. If you are going to use a passage of Lorem Ipsum, you
            need to be sure.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-gray-500">
            Anything embarrassing hidden in the middle of text. All the Lorem
            Ipsum generators on the Internet tend to repeat predefined.
          </p>

          {more && (
            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              Our instructors are industry experts who teach real projects, so
              you learn skills that employers actually look for. You can learn
              at your own pace, from any device, at any time.
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-semibold">{s.value}</p>
                <p className="mt-1 text-sm text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => setMore(!more)}
            className="mt-8 w-fit rounded bg-brand px-6 py-2 text-sm font-medium text-white hover:bg-brand-dark"
          >
            {more ? "Read Less" : "Read More"}
          </button>
        </div>
      </div>
    </section>
  );
}