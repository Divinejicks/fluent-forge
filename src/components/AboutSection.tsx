export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            About FluentForge
          </h2>
        </div>

        <div className="space-y-10 text-gray-700 leading-relaxed">
          {/* Vision */}
          <div>
            <h3 className="text-lg font-semibold text-primary mb-2">
              Our Vision
            </h3>
            <p>
              At FluentForge, our vision is simple — to make English learning
              accessible, practical, and confidence-building for everyone,
              regardless of background or location.
            </p>
          </div>

          {/* Story */}
          <div>
            <h3 className="text-lg font-semibold text-primary mb-2">
              Why FluentForge Was Created
            </h3>
            <p>
              FluentForge was created to solve a common problem: many learners
              study English for years but still struggle to speak confidently.
              We wanted a better way — focused on real communication, patience,
              and personalized support.
            </p>
          </div>

          {/* What Sets Us Apart */}
          <div>
            <h3 className="text-lg font-semibold text-primary mb-2">
              What Sets Us Apart
            </h3>
            <p>
              We adapt to each student’s level, pace, and preferred technology.
              Our lessons are practical, flexible, and designed to help students
              speak English naturally — not just pass exams.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
