function HomeHero() {
  return (
    <section
      id="home"
      className="relative isolate scroll-mt-17 overflow-hidden py-20 md:py-28"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/food-poster.jpg"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      >
        <source src="/food-background.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/55" />

      <div className="mx-auto grid w-[min(1100px,92%)] items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        {/* Hero Text */}
        <div>
          <h1 className="text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Good food should be eaten, not thrown away.
          </h1>

          <p className="mt-5 max-w-[30em] text-lg text-white/85">
            ShareBite connects shops, homes and events that have extra food with
            people and charities who need it. Fast, free and close to you.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#how"
              className="inline-block rounded-full bg-tomato px-6.5 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-tomato-dark"
            >
              See how it works
            </a>

            <a
              href="/available-food#food-search"
              className="inline-block rounded-full border-2 border-white px-6.5 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-brand"
            >
              Find Food Near You
            </a>
          </div>
        </div>

        {/* Floating Food Card */}
        <div className="relative flex justify-center p-5" aria-hidden="true">
          <div className="relative z-10 w-full max-w-85 animate-float rounded-[20px] border border-white/30 bg-white/95 p-6.5 shadow-2xl">
            <div className="flex items-center gap-2 text-sm font-bold text-brand">
              <span className="size-2.5 rounded-full bg-emerald-500" />
              Available now
            </div>

            <h2 className="mt-3.5 text-[1.6rem] leading-tight font-bold text-ink">
              20 fresh buns
            </h2>

            <p className="mt-1 text-muted">City Bakery, Main Street</p>

            <div className="mt-4.5 flex items-center justify-between text-sm text-muted">
              <span>Pick up before 8:00 PM</span>
              <span className="rounded-full bg-amber-100 px-3 py-0.5 font-bold text-amber-800">
                Free
              </span>
            </div>

            <div className="mt-5 rounded-full bg-brand p-3 text-center font-bold text-white">
              Claim this food
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
