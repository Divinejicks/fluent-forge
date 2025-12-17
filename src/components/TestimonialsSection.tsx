import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Blanche",
    text: "FluentForge completely changed the way I speak English. The lessons were simple, practical, and focused on real conversations. I gained confidence in just a few weeks.",
  },
  {
    name: "Stephanei",
    text: "I had tried learning English before, but this was different. The tutor was patient, supportive, and always adapted the lessons to my level. I finally feel comfortable speaking.",
  },
  {
    name: "Ivy M.",
    text: "What I loved most about FluentForge is the flexibility. I could learn at my own pace without pressure. The classes helped me improve my pronunciation and fluency.",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-dark mb-12">
          What Our Students Say
        </h2>

        {/* Testimonial */}
        <div className="relative min-h-[240px]">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className={`transition-opacity duration-700 ${
                index === activeIndex
                  ? "opacity-100"
                  : "opacity-0 absolute inset-0"
              }`}
            >
              <div className="flex flex-col items-center">
                {/* Neutral Avatar */}
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <span className="text-primary text-2xl font-semibold">
                    {item.name.charAt(0)}
                  </span>
                </div>

                {/* Testimony */}
                <p className="text-gray-700 text-lg leading-relaxed max-w-2xl">
                  “{item.text}”
                </p>

                {/* Name */}
                <p className="mt-6 font-semibold text-primary">
                  — {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, index) => (
            <button
              key={index}
              aria-label={`Go to testimonial ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`h-3 w-3 rounded-full transition ${
                index === activeIndex
                  ? "bg-primary"
                  : "bg-primary/30 hover:bg-primary/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
