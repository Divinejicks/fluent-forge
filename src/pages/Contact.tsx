import ContactForm from "../components/ContactForm";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section className="py-16">
      <h1 className="text-3xl text-center font-bold mb-6">
        {t("contact.title")}
      </h1>
      <ContactForm />
    </section>
  );
}
