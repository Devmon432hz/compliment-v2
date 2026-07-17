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
        className={`${outfit.className} antialiased select-none`}
        style={{
          background: 'linear-gradient(135deg, #fce7f3 0%, #f3e8ff 50%, #e0e7ff 100%)',
          minHeight: '100vh'
        }}
      >
        {children}
      </body>
    </html>
  );
}
