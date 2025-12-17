import { useTranslation } from "react-i18next";
import servicesImage from "../assets/services.jpeg";

export default function ServicesSection() {
  const { t } = useTranslation();

  const services = [
    {
      title: t("services.items.0"),
      description:
        "Customized lessons designed around your level, goals, and learning pace to help you progress faster.",
    },
    {
      title: t("services.items.1"),
      description:
        "Learn at times that fit your schedule — mornings, evenings, or weekends, all online.",
    },
    {
      title: t("services.items.2"),
      description:
        "Improve your confidence through real-life conversations and guided speaking practice.",
    },
    {
      title: t("services.items.3"),
      description:
        "Prepare effectively for exams, interviews, or professional communication with expert guidance.",
    },
    {
      title: t("services.items.4"),
      description:
        "Choose between private one-on-one sessions or small group classes for better interaction.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            {t("services.title")}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600">
            Everything you need to speak English confidently — structured,
            flexible, and results-driven.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <img
              src={servicesImage}
              alt="FluentForge services"
              className="rounded-xl shadow-lg w-full max-w-md"
            />
          </div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <h3 className="text-lg font-semibold text-primary mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
