import "./globals.css";
import ChatbotWidget from "../components/ChatbotWidget";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>
        {children}
        <ChatbotWidget />
      </body>
    </html>
  );
}
