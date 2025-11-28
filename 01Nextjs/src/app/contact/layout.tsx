
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` antialiased`}>
        <h2>inner layout</h2>
        {children}
      </body>
    </html>
  );
}