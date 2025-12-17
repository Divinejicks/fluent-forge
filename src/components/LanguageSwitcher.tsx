import i18n from "i18next";

export default function LanguageSwitcher() {
  return (
    <button
      onClick={() => i18n.changeLanguage(i18n.language === "en" ? "fr" : "en")}
      className="bg-secondary text-dark px-3 py-1 rounded font-semibold cursor-pointer"
    >
      {i18n.language === "en" ? "FR" : "EN"}
    </button>
  );
}
