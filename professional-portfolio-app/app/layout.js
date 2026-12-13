import "./globals.css";
import NavBar from "./components/nav-bar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Navigation bar */}
        <NavBar></NavBar>
        {/* Main content of the page */}
        <main>{children} </main>
      </body>
    </html>
  );
}
