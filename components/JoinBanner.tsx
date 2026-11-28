import { useState } from "react";
import { courses } from "../app/data";

export default function JoinBanner() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  const close = () => {
    setOpen(false);
    setDone(false);
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Ekhane pore server-e pathanor code boshbe
    setDone(true);
  };

  return (
    <section id="register" className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-6 rounded bg-brand p-8 text-white sm:p-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-md">
          <h2 className="text-3xl font-semibold">Ready to join?</h2>
          <p className="mt-3 text-xs sm:text-sm">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout.
          </p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="w-fit rounded bg-white px-8 py-3 text-sm font-medium text-brand hover:bg-gray-100"
        >
          Register Now
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={close}
        >
          <div
            className="w-full max-w-md rounded bg-white p-6 text-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Register</h3>
              <button onClick={close} aria-label="Close" className="text-xl">✕</button>
            </div>

            {done ? (
              <div className="py-8 text-center">
                <p className="text-lg font-semibold text-brand">Thank you!</p>
                <p className="mt-2 text-sm text-gray-500">
                  Your registration has been received.
                </p>
                <button
                  onClick={close}
                  className="mt-6 rounded bg-brand px-6 py-2 text-sm text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-5 space-y-4">
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand"
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  className="w-full rounded border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand"
                />
                <select
                  required
                  defaultValue=""
                  className="w-full rounded border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand"
                >
                  <option value="" disabled>Choose a course</option>
                  {courses.map((c) => (
                    <option key={c.title}>{c.title}</option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="w-full rounded bg-brand py-2 text-sm font-medium text-white hover:bg-brand-dark"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}