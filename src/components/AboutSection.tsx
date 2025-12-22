import { useTranslation } from "react-i18next";

export default function AboutSection() {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            {t("about.title")}
          </h2>
        </div>

        <div className="space-y-10 text-gray-700 leading-relaxed">
          {/* Vision */}
          <div>
            <h3 className="text-lg font-semibold text-primary mb-2">
              {t("about.vision.title")}
            </h3>
            <p>{t("about.vision.text")}</p>
          </div>

          {/* Story */}
          <div>
            <h3 className="text-lg font-semibold text-primary mb-2">
              {t("about.story.title")}
            </h3>
            <p>{t("about.story.text")}</p>
          </div>

          {/* What Sets Us Apart */}
          <div>
            <h3 className="text-lg font-semibold text-primary mb-2">
              {t("about.difference.title")}
            </h3>
            <p>{t("about.difference.text")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
