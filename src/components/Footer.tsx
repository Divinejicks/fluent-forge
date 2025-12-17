export default function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-6 mt-auto">
      <p>© {new Date().getFullYear()} FluentForge. All rights reserved.</p>
      <p className="text-sm mt-2">
        WhatsApp · Email · Online English Learning
      </p>
    </footer>
  );
}
