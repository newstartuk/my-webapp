import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "my-webapp",
  description: "A web application built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
