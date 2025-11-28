import "./globals.css";

export const metadata = {
  title: "Food Delivery Landing Page",
  description: "Get your food delivered fast & fresh",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  );
}
