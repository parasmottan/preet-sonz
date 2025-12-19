import Image from "next/image";
import { Gilda_Display } from "next/font/google";

const gilda = Gilda_Display({
  subsets: ["latin"],
  weight: "400",
});

export default function Home() {
  return (
    <main className="w-full h-screen bg-gradient-to-br from-[#2B1B12] via-[#3A2418] to-[#1F140E] text-[#F5F1EC] flex flex-col items-center justify-center px-6">
      
      {/* Logo */}
      <div className="mb-10 rounded-full overflow-hidden">
        <Image
          src="/preetandsonz.png"
          alt="Preet and Sonz Logo"
          width={220}
          height={220}
          priority
          className="object-contain"
        />
      </div>

      {/* Brand Line */}
      <h1
        className={`text-3xl md:text-4xl text-center tracking-wide mb-4 ${gilda.className}`}
      >
        Premium Beds for Modern Homes
      </h1>

      {/* Divider */}
      <div className="w-24 h-[1px] bg-[#C9B8A6] opacity-70 mb-6"></div>

      {/* Description */}
      <p className="max-w-xl text-center text-sm md:text-base text-[#E6DED6] leading-relaxed mb-10">
        We are crafting a refined furniture experience focused on thoughtfully
        designed beds — blending comfort, durability, and timeless aesthetics
        for modern living spaces.
      </p>

      {/* Coming Soon Badge */}
      <div className="border border-[#C9B8A6] px-6 py-2 text-sm tracking-widest uppercase text-[#F5F1EC]">
        Coming Soon
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-xs text-[#B8AA9C] tracking-wide">
        © {new Date().getFullYear()} Preet & Sonz. All rights reserved.
      </footer>
    </main>
  );
}
