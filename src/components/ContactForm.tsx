import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function ContactForm() {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    fullname: "",
    phone: "",
    email: "",
    purpose: "",
  });

  const handleSubmit = () => {
    const message = `
Full Name: ${form.fullname}
Phone: ${form.phone}
Email: ${form.email}
Purpose: ${form.purpose}
    `;
    const whatsappUrl = `https://wa.me/237654853693?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <input className="input" placeholder="Full Name"
        onChange={(e) => setForm({ ...form, fullname: e.target.value })} />
      <input className="input" placeholder="Phone Number"
        onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <input className="input" placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <textarea className="input" placeholder="Purpose"
        onChange={(e) => setForm({ ...form, purpose: e.target.value })} />
      <button
        onClick={handleSubmit}
        className="bg-green-500 text-white px-6 py-3 rounded w-full mt-4"
      >
        {t("contact.submit")}
      </button>
    </div>
  );
}
