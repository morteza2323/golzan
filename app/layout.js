// app/layout.js
'use client';
import { Provider } from "react-redux";
import Header from "./components/Header";
import "./styles/globals.scss";
import { store } from "./store";
import Footer from "./components/Footer";

// export const metadata = {
//   title: "شرکت صنعتی پارس تکنیک", // تست
//   description: "طراحی، ساخت و اتوماسیون خطوط تولید صنعتی",
// };

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Provider store={store}>
          <Header />
          {children}
          <Footer />
        </Provider>
      </body>
    </html>
  );
}
