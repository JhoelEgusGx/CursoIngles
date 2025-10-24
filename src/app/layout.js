import "./globals.css";

export const metadata = {
  title: "Pagina de ingles",
  description: "Esta pagina es para aprender ingles de forma educativa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}
