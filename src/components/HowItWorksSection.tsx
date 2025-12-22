import { useTranslation } from "react-i18next";

export default function HowItWorksSection() {
  const { t } = useTranslation();

  const platforms = t("howItWorks.tech.platforms", {
    returnObjects: true
  }) as string[];

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            {t("howItWorks.title")}
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            {t("howItWorks.subtitle")}
          </p>
        </div>

        {/* Tech */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-dark mb-6">
            {t("howItWorks.tech.title")}
          </h3>

          <div className="space-y-6 text-gray-700 leading-relaxed max-w-4xl">
            <p>{t("howItWorks.tech.intro1")}</p>
            <p>{t("howItWorks.tech.intro2")}</p>

            <ul className="list-disc pl-6 space-y-2">
              {platforms.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <p>{t("howItWorks.tech.closing")}</p>
          </div>
        </div>

        {/* Learning Path */}
        <div>
          <h3 className="text-2xl font-semibold text-dark mb-10">
            {t("howItWorks.path.title")}
          </h3>

          <div className="relative border-l-2 border-primary pl-8 space-y-12 max-w-4xl">
            {(["a1", "a2", "b1", "b2", "c1"] as const).map(level => (
              <div key={level}>
                <span className="absolute -left-3 h-6 w-6 rounded-full bg-primary" />
                <h4 className="text-lg font-semibold text-primary">
                  {t(`howItWorks.path.levels.${level}.title`)}
                </h4>
                <p className="text-gray-700 mt-2">
                  {t(`howItWorks.path.levels.${level}.text`)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-gray-600 max-w-3xl">
            <p>{t("howItWorks.path.closing")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
