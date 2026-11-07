import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "../styles/globals.css"
import PageLoader from "@/components/PageLoader"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://surya-portfolio.vercel.app"),
  title: {
    default: "Surya | Portfolio",
    template: "%s | Surya Portfolio",
  },
  description: "Personal portfolio of Surya Jagad Sasena. Business Administration student focused on data, management information systems, and web.",
  keywords: ["Surya Jagad Sasena", "Portfolio", "Business Administration", "Data Analysis", "Management Information Systems"],
  authors: [{ name: "Surya" }],
  creator: "Surya",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    title: "Surya | Portfolio",
    description: "Personal portfolio of Surya Jagad Sasena. Business Administration student focused on data, management information systems, and web.",
    siteName: "Surya Portfolio",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Surya Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Surya | Portfolio",
    description: "Personal portfolio of Surya Jagad Sasena. Business Administration student focused on data, management information systems, and web.",
    images: ["/images/hero.jpg"],
    creator: "@jssenaa",
  },
  icons: {
    icon: "/images/hero.jpg",
    shortcut: "/images/hero.jpg",
    apple: "/images/hero.jpg",
  },
  alternates: {
    canonical: "/",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased`}>
        <PageLoader />
        {children}
      </body>
    </html>
  )
}

