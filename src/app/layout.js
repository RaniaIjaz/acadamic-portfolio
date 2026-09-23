import "./globals.css";
import { Inter, Newsreader } from "next/font/google";
import { ThemeProvider } from "./context/ThemeContext";

const inter = Inter({ subsets: ["latin"] });

const serif = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-serif",
  // Next 13.4 has no built-in metric overrides for Newsreader.
  fallback: ["Georgia", "serif"],
  adjustFontFallback: false,
});

const themeScript = `
  (function () {
    try {
      var savedTheme = localStorage.getItem('theme');
      var theme =
        savedTheme === 'light' || savedTheme === 'dark'
          ? savedTheme
          : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(theme);
      document.documentElement.style.colorScheme = theme;
    } catch (e) {}
  })();
`;

export const metadata = {
  metadataBase: new URL("https://raniaa-academic.vercel.app"),
  title: "Rania Ijaz — Academic Portfolio",
  description:
    "Academic portfolio of Rania Ijaz: machine learning and deep learning research in computer vision and NLP, with a focus on generalization under domain shift and robust evaluation.",
  openGraph: {
    title: "Rania Ijaz — Academic Portfolio",
    description:
      "Machine learning and deep learning research in computer vision and NLP. BS Computer Science (Gold Medalist), KFUEIT.",
    type: "profile",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${serif.variable}`}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
