import "./globals.css";

export const metadata = {
  title: "Product Management System",
  description: "A simple product management application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <h2>Product Manager</h2>

          <div>
            <a href="/">Home</a>
            <a href="/products">Products</a>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}
