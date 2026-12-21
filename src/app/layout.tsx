import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://baibhav-portfolio-two.vercel.app"),
  title: "Baibhav Kumar — Software Engineer, Creator & Developer",
  description:
    "Baibhav Kumar — CSE ’29 at NMIT Bengaluru. Full-stack web platforms, autonomous robotics & computer vision, applied AI, and interactive 3D software.",
  keywords: [
    "Baibhav Kumar",
    "Software Engineer",
    "NMIT Bengaluru",
    "Full-Stack Developer",
    "Robotics",
    "Computer Vision",
    "Satark",
    "EcoLoop",
    "BhaiReco",
    "Resonator",
    "CampusBot",
  ],
  authors: [{ name: "Baibhav Kumar", url: "https://github.com/ibaibhav0" }],
  openGraph: {
    type: "website",
    title: "Baibhav Kumar — Software Engineer, Creator & Developer",
    description:
      "Full-stack systems, autonomous robotics, applied AI, and hackathon-winning 3D experiences.",
    siteName: "Baibhav Kumar",
    images: [
      {
        url: "/linkedin-showcase.png",
        width: 1200,
        height: 627,
        alt: "Baibhav Kumar interactive portfolio showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baibhav Kumar — Software Engineer, Creator & Developer",
    description:
      "Full-stack systems, autonomous robotics, applied AI, and hackathon-winning 3D experiences.",
    images: ["/linkedin-showcase.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
