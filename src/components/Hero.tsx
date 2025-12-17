import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="bg-primary py-5 md:py-10 text-center">
      <h1 className="text-xl md:text-4xl font-bold text-white">{t("hero.title")}</h1>
      <p className="mt-4 text-sm md:text-lg text-secondary">{t("hero.subtitle")}</p>
    </section>
  );
}
