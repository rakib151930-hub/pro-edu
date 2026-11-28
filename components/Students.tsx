import { useState } from "react";
import { images, students, moreStudents } from "../app/data";

export default function Students() {
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? [...students, ...moreStudents] : students;

  return (
    <section id="success" className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
      <div className="max-w-md">
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Meet Our Successfull Students
        </h2>
        <p className="mt-3 text-sm text-gray-500">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((s, idx) => (
          <div key={s.name} className="border border-gray-100">
            <img
              src={images.students[idx % images.students.length]}
              alt={s.name}
              className="h-72 w-full object-cover object-top"
            />
            <div className="p-4">
              <p className="text-sm font-semibold">{s.name}</p>
              <p className="mt-1 text-xs text-gray-400">{s.role}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="rounded bg-brand px-6 py-2 text-sm font-medium text-white hover:bg-brand-dark"
        >
          {showAll ? "Show Less" : "View All"}
        </button>
      </div>
    </section>
  );
}