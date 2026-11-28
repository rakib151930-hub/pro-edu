import { useState } from "react";

const answer =
  "There are many variations of passages of available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the generators on the.";

const faqs = [
  "What other services are you compatible with?",
  "I have a technical i need resolved, who do i email?",
  "What other services are you compatible with?",
  "What other services are you compatible with?",
];

export default function Faq() {
  // kon ta khola ache (prothom ta shuru-te khola)
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Frequently Asked Questions
        </h2>
        <p className="mt-3 text-sm text-gray-500">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        {faqs.map((q, idx) => {
          const isOpen = open === idx;
          return (
            <div key={idx} className="border border-gray-100">
              <button
                onClick={() => setOpen(isOpen ? null : idx)}
                className={`flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium ${
                  isOpen ? "bg-soft" : "bg-white"
                }`}
              >
                {q}
                <span className="ml-3 text-gray-400">{isOpen ? "⌃" : "⌄"}</span>
              </button>
              {isOpen && (
                <p className="px-5 py-4 text-xs leading-relaxed text-gray-500">
                  {answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}