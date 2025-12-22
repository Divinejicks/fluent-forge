import { useTranslation } from "react-i18next";
import servicesImage from "../assets/services.jpeg";

export default function ServicesSection() {
  const { t } = useTranslation();

  const services = [
    {
      title: t("services.items.0"),
      description: t("services.customeDesc"),
    },
    {
      title: t("services.items.1"),
      description: t("services.learnDesc"),
    },
    {
      title: t("services.items.2"),
      description: t("services.improveDesc"),
    },
    {
      title: t("services.items.3"),
      description: t("services.prepareDesc")
    },
    {
      title: t("services.items.4"),
      description: t("services.chooseDesc")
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
            {t("services.everything")}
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
