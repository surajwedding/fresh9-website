import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fresh9.co.in"),
  title: "Fresh 9 | Healthy Breakfast Delivery in Guwahati",
  description:
    "Fresh juices, fruit bowls & healthy breakfasts delivered before 9 AM in Guwahati. No refined sugar, prepared fresh every morning, Sunday off.",
  keywords: [
    "healthy breakfast delivery Guwahati",
    "fresh juice delivery Guwahati",
    "fruit bowl delivery Guwahati",
    "breakfast subscription Guwahati",
    "Fresh 9",
  ],
  alternates: {
    canonical: "https://fresh9.co.in",
  },
  openGraph: {
    title: "Fresh 9 | Healthy Breakfast Delivery in Guwahati",
    description:
      "Fresh juices, fruit bowls & healthy breakfasts delivered before 9 AM in Guwahati.",
    url: "https://fresh9.co.in",
    siteName: "Fresh 9",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fresh 9 — Healthy Breakfast Delivery in Guwahati",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fresh 9 | Healthy Breakfast Delivery in Guwahati",
    description:
      "Fresh juices, fruit bowls & healthy breakfasts delivered before 9 AM in Guwahati.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FoodEstablishment",
      "name": "Fresh 9",
      "url": "https://fresh9.co.in",
      "description": "Healthy bowls and fresh juices delivered before 9 AM in Guwahati. No refined sugar, prepared fresh every morning, Sunday off.",
      "priceRange": "₹₹",
      "servesCuisine": "Healthy breakfast",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Hatigaon, Guwahati",
        "addressRegion": "Assam",
        "addressCountry": "IN"
      },
      "areaServed": [
        {
          "@type": "Place",
          "name": "Hatigaon, Guwahati"
        },
        {
          "@type": "Place",
          "name": "Ganeshguri, Guwahati"
        },
        {
          "@type": "Place",
          "name": "Rukminigaon, Guwahati"
        },
        {
          "@type": "Place",
          "name": "Beltola, Guwahati"
        },
        {
          "@type": "Place",
          "name": "Dispur, Guwahati"
        },
        {
          "@type": "Place",
          "name": "Christian Basti, Guwahati"
        }
      ],
      "sameAs": [
        "https://www.instagram.com/fresh9.co.in/"
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "When do you launch, and where do you deliver?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We launch on 1 March 2027 within 5 km of Ganeshguri — Hatigaon, Ganeshguri, Rukminigaon, Beltola, Dispur and Christian Basti. Use the location checker above to confirm your home."
          }
        },
        {
          "@type": "Question",
          "name": "What will I get every day?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "One 300g healthy bowl and one 200ml fresh juice or drink. The menu changes daily, Monday to Saturday. Sundays are off."
          }
        },
        {
          "@type": "Question",
          "name": "What time will my breakfast arrive?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Between 7 and 9 AM."
          }
        },
        {
          "@type": "Question",
          "name": "Is delivery charged extra?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Delivery is included in the trial and plan prices."
          }
        },
        {
          "@type": "Question",
          "name": "How do I pay?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "For the ₹99 trial, pay only after delivery by UPI or cash. Subscription plans are paid in advance by UPI."
          }
        },
        {
          "@type": "Question",
          "name": "Can I pause my plan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, anytime. Tell us on WhatsApp by 8 PM and the next delivery moves forward — your money is not wasted. New orders also close at 8 PM for the next morning."
          }
        },
        {
          "@type": "Question",
          "name": "What if I want to stop midway?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can pause and use your remaining deliveries later. If we ever fail to deliver, we refund the remaining deliveries."
          }
        },
        {
          "@type": "Question",
          "name": "Can I order for just one day without a plan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "At launch we offer only the one-day ₹99 trial (once per person) and subscription plans. Single orders are not available yet."
          }
        },
        {
          "@type": "Question",
          "name": "Do you use refined sugar?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No refined sugar. Sweetness comes from fruit, dates, honey or jaggery in small amounts."
          }
        },
        {
          "@type": "Question",
          "name": "I have a peanut or milk allergy. What should I do?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tell us on WhatsApp before joining. Some bowls contain peanut, milk or curd, and we will tell you honestly if we can adjust."
          }
        }
      ]
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
