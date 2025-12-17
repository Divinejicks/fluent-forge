import { useTranslation } from "react-i18next";

export default function PricingSection() {
  const { t } = useTranslation();

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 bg-secondary/10 p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            {t("pricing.title")}
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Quality English learning should be accessible to everyone. Our
            pricing is designed to fit comfortably into your budget while
            delivering real results.
          </p>
        </div>

        {/* Value Statements */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-start gap-4">
            <span className="text-primary font-bold text-xl">01</span>
            <div>
              <h3 className="text-lg font-semibold text-dark mb-1">
                Affordable & Student-Friendly
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our lessons are priced with students and working individuals in
                mind. You get professional guidance without financial pressure.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-start gap-4">
            <span className="text-primary font-bold text-xl">02</span>
            <div>
              <h3 className="text-lg font-semibold text-dark mb-1">
                Pay Only for What You Need
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Choose a learning pace that matches your availability. Whether
                you want intensive sessions or steady progress, we adapt to you.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-start gap-4">
            <span className="text-primary font-bold text-xl">03</span>
            <div>
              <h3 className="text-lg font-semibold text-dark mb-1">
                Transparent & Honest Pricing
              </h3>
              <p className="text-gray-600 leading-relaxed">
                No hidden fees, no complicated packages. Everything is explained
                clearly before you start learning.
              </p>
            </div>
          </div>
        </div>

        {/* Included Benefits */}
        <div className="mt-16 border-t pt-10">
          <h3 className="text-xl font-semibold text-dark mb-6 text-center">
            What’s Included in Your Learning Experience
          </h3>

          <div className="grid sm:grid-cols-2 gap-y-4 gap-x-10 max-w-3xl mx-auto text-gray-700">
            <p>✔ Personalized lesson plans</p>
            <p>✔ Experienced English instructors</p>
            <p>✔ Real-life speaking practice</p>
            <p>✔ Flexible lesson scheduling</p>
            <p>✔ Continuous feedback & progress tracking</p>
            <p>✔ Support beyond lesson hours</p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <p className="text-gray-600 mb-5">
            Ready to start learning? Let’s discuss a plan that fits your goals
            and your budget.
          </p>
          <a
            href="/contact"
            className="inline-block bg-primary text-white px-10 py-3 rounded-lg font-semibold hover:bg-primary/90 transition"
          >
            Talk to Us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
