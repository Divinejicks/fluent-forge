export default function HowItWorksSection() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            How FluentForge Works
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We make learning English simple, flexible, and structured — no
            complicated systems, no unnecessary pressure.
          </p>
        </div>

        {/* Tech Requirements */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-dark mb-6">
            Learning Made Easy — Your Preferred Technology
          </h3>

          <div className="space-y-6 text-gray-700 leading-relaxed max-w-4xl">
            <p>
              All our classes are held online using platforms that are familiar
              and easy to use. You don’t need advanced technical skills or
              expensive equipment to start learning.
            </p>

            <p>
              Depending on your preference and internet availability, lessons
              can be conducted through:
            </p>

            <ul className="list-disc pl-6 space-y-2">
              <li>Zoom</li>
              <li>Google Meet</li>
              <li>WhatsApp voice or video calls</li>
              <li>Any other suitable online platform you’re comfortable with</li>
            </ul>

            <p>
              All you need is a smartphone, tablet, or computer with an internet
              connection. We adapt to what works best for you.
            </p>
          </div>
        </div>

        {/* Learning Path */}
        <div>
          <h3 className="text-2xl font-semibold text-dark mb-10">
            Your English Learning Path
          </h3>

          <div className="relative border-l-2 border-primary pl-8 space-y-12 max-w-4xl">
            {/* A1 */}
            <div>
              <span className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-primary" />
              <h4 className="text-lg font-semibold text-primary">
                Beginner — A1
              </h4>
              <p className="text-gray-700 mt-2">
                Learn basic vocabulary, simple sentences, greetings, and
                everyday expressions. Perfect for students starting from
                scratch.
              </p>
            </div>

            {/* A2 */}
            <div>
              <span className="absolute -left-3 h-6 w-6 rounded-full bg-primary" />
              <h4 className="text-lg font-semibold text-primary">
                Elementary — A2
              </h4>
              <p className="text-gray-700 mt-2">
                Build simple conversations, understand common phrases, and talk
                about familiar topics such as work, family, and daily routines.
              </p>
            </div>

            {/* B1 */}
            <div>
              <span className="absolute -left-3 h-6 w-6 rounded-full bg-primary" />
              <h4 className="text-lg font-semibold text-primary">
                Intermediate — B1
              </h4>
              <p className="text-gray-700 mt-2">
                Communicate confidently in most everyday situations, express
                opinions, and understand the main points of clear standard
                English.
              </p>
            </div>

            {/* B2 */}
            <div>
              <span className="absolute -left-3 h-6 w-6 rounded-full bg-primary" />
              <h4 className="text-lg font-semibold text-primary">
                Upper Intermediate — B2
              </h4>
              <p className="text-gray-700 mt-2">
                Speak fluently with fewer mistakes, understand complex texts,
                and interact naturally with native speakers.
              </p>
            </div>

            {/* C1 */}
            <div>
              <span className="absolute -left-3 h-6 w-6 rounded-full bg-primary" />
              <h4 className="text-lg font-semibold text-primary">
                Advanced — C1
              </h4>
              <p className="text-gray-700 mt-2">
                Master advanced vocabulary, professional communication, and
                nuanced language use for academic, work, or international
                settings.
              </p>
            </div>
          </div>

          {/* Closing Note */}
          <div className="mt-14 text-gray-600 max-w-3xl">
            <p>
              Every student progresses at their own pace. We assess your current
              level and guide you step by step until you reach your personal
              English goals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
