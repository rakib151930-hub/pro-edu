import { images } from "../app/data";

export default function Companies() {
  return (
    <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6">
      <h2 className="text-center text-3xl font-semibold sm:text-4xl">
        Trusted by over 800+ companies
      </h2>

      {/* Mobile-e logo strip boro-ta rakhlam, ar side-e swipe kora jabe */}
      <div className="mt-10 overflow-x-auto">
        <img
          src={images.logosStrip}
          alt="Partner companies"
          className="mx-auto min-w-[700px] w-full"
        />
      </div>
    </section>
  );
}