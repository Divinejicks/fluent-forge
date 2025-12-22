import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-semibold">FluentForge</h3>
            <p className="text-sm text-white/70 mt-2">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="font-semibold mb-1">
              {t("footer.contact")}
            </p>
            <p className="text-sm text-white/70">
              {t("footer.contactMethods")}
            </p>
            <p className="text-sm text-white/70 mt-1">
              {t("footer.location")}
            </p>
            <p className="text-sm text-white/70 mt-1">
              Email: fluentforge.io@gmail.com
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 mt-8 pt-4 text-center text-sm text-white/60">
          © {year} FluentForge. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}
