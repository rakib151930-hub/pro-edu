import { images } from "../app/data";

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#111] px-4 py-14 text-center text-white">
      <h3 className="text-2xl font-semibold">Pro Edu</h3>
      <p className="mx-auto mt-4 max-w-xs text-xs text-gray-300">
        Office 41, Zawaya Buildin, Ghala Muscat, Sultanate of Oman
      </p>
      <p className="mt-3 text-xs text-gray-300">
        Privacy Policy | Terms of use
      </p>

      <div className="mt-5 flex justify-center gap-3">
        {images.socials.map((s) => (
          <a key={s.name} href="#" aria-label={s.name}>
            <img src={s.img} alt={s.name} className="h-8 w-8 rounded-full" />
          </a>
        ))}
      </div>
    </footer>
  );
}