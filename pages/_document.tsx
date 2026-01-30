import Document, { Head, Html, Main, NextScript } from "next/document";

class AppDocument extends Document {
  render() {
    const locale = this.props.__NEXT_DATA__?.locale ?? "en";
    return (
      <Html lang={locale}>
        <Head />
        <body className="antialiased">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default AppDocument;
