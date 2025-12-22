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
            {t("pricing.qualityEnglish")}
          </p>
        </div>

        {/* Value Statements */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-start gap-4">
            <span className="text-primary font-bold text-xl">01</span>
            <div>
              <h3 className="text-lg font-semibold text-dark mb-1">
                {t("pricing.affordable")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("pricing.ourLesson")}
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-start gap-4">
            <span className="text-primary font-bold text-xl">02</span>
            <div>
              <h3 className="text-lg font-semibold text-dark mb-1">
                {t("pricing.payOnly")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("pricing.chooseLearn")}
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-start gap-4">
            <span className="text-primary font-bold text-xl">03</span>
            <div>
              <h3 className="text-lg font-semibold text-dark mb-1">
                {t("pricing.transparent")}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t("pricing.noHiding")}
              </p>
            </div>
          </div>
        </div>

        {/* Included Benefits */}
        <div className="mt-16 border-t pt-10">
          <h3 className="text-xl font-semibold text-dark mb-6 text-center">
            {t("pricing.whatIncluded")}
          </h3>

          <div className="grid sm:grid-cols-2 gap-y-4 gap-x-10 max-w-3xl mx-auto text-gray-700">
            <p>✔ {t("pricing.personalized")}</p>
            <p>✔ {t("pricing.experienced")}</p>
            <p>✔ {t("pricing.realLife")}</p>
            <p>✔ {t("pricing.flexible")}</p>
            <p>✔ {t("pricing.feedback")}</p>
            <p>✔ {t("pricing.support")}</p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <p className="text-gray-600 mb-5">
            {t("pricing.readyStart")}
          </p>
          <a
            href="/contact"
            className="inline-block bg-primary text-white px-10 py-3 rounded-lg font-semibold hover:bg-primary/90 transition"
          >
            {t("pricing.contactUs")}
          </a>
        </div>
      </div>
    </section>
  );
}
