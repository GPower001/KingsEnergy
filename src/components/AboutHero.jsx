export default function AboutHero() {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        height: "280px",
        width: "100vw",
        position: "relative",
        left: "50%",
        marginLeft: "-50vw",
      }}
    >
      <img
        src="/src/assets/Image_fx (16).png"
        alt="About background"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.35)" }} />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1
          className="text-white font-bold text-2xl md:text-4xl mb-2 md:mb-3 tracking-wide drop-shadow-lg"
          style={{ fontFamily: "'Segoe UI', sans-serif" }}
        >
          About Kings Energy
        </h1>
        <p
          className="text-white text-sm md:text-base font-light tracking-wide drop-shadow"
          style={{ fontFamily: "'Segoe UI', sans-serif" }}
        >
          The Global Pioneering Energy Storage Solutions Innovator.
        </p>
      </div>

      <div className="absolute bottom-4 left-4 md:bottom-5 md:left-8 flex items-center gap-1 md:gap-2 text-white text-xs md:text-sm font-medium flex-wrap">
        <a href="/" className="hover:underline opacity-90">Home</a>
        <span className="opacity-70">›</span>
        <a href="/about" className="hover:underline opacity-90">About</a>
        <span className="opacity-70">›</span>
        <span className="font-bold">Company Profile</span>
      </div>
    </div>
  );
}