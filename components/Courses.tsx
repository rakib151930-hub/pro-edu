import { useState } from "react";
import { courses, moreCourses, images } from "../app/data";

export default function Courses() {
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? [...courses, ...moreCourses] : courses;

  return (
    <section id="courses" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Discover Our Popular Courses
        </h2>
        <p className="mt-3 text-sm text-gray-500">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {list.map((c, idx) => (
          <div key={c.title} className="flex gap-4 border border-gray-100">
            <img
              src={images.courses[idx % images.courses.length]}
              alt={c.title}
              className="h-28 w-28 shrink-0 object-cover sm:h-36 sm:w-40"
            />
            <div className="py-3 pr-3">
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-xs text-gray-500">
                Some quick example text to build on the card title and make up
                the bulk of the card.
              </p>
              <p className="mt-3 text-sm font-medium text-brand">
                Price : {c.price}$
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="rounded bg-brand px-6 py-2 text-sm font-medium text-white hover:bg-brand-dark"
        >
          {showAll ? "Show Less" : "See More Courses"}
        </button>
      </div>
    </section>
  );
}