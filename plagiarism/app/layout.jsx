import "./globals.css";

export const metadata = {
  title: "Plagiarism Checker",
  description: "Turnitin-style plagiarism system",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}