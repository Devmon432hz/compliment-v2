import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "Happy Birthday! 🎉",
  description: "A special birthday celebration filled with wishes, surprises, and heartfelt messages just for you.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${outfit.className} bg-purple-50 antialiased select-none`}
      >
        {children}
      </body>
    </html>
  );
}
