import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  createPageMetadata,
  getVerificationMetadata,
  homeDescription,
  homeTitle,
  publicAssetUrl,
  seoConfig,
} from "@/config/seo";
import "./globals.css";

const defaultMetadata = createPageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
  profile: true,
});

export const metadata: Metadata = {
  ...defaultMetadata,
  metadataBase: new URL(seoConfig.canonicalSiteUrl),
  title: {
    default: homeTitle,
    template: "%s",
  },
  alternates: undefined,
  manifest: publicAssetUrl("/site.webmanifest"),
  icons: {
    icon: publicAssetUrl("/favicon.png"),
    shortcut: publicAssetUrl("/favicon.png"),
    apple: publicAssetUrl("/apple-touch-icon.png"),
  },
  verification: getVerificationMetadata(),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3F0E7",
};

function GoogleAnalytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
  if (!process.env.NEXT_PUBLIC_SITE_BASE_PATH || !/^G-[A-Z0-9]+$/.test(measurementId)) {
    return null;
  }

  // GA4 enhanced measurement handles Next.js history changes without manual page views.
  return (
    <>
      <Script id="ga4-init">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){window.dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${measurementId}', {
          allow_google_signals: false,
          allow_ad_personalization_signals: false
        });
        document.addEventListener('click', function (event) {
          const link = event.target.closest?.('a[download="Yunmoxiao-Tian-CV.pdf"]');
          if (link && !event.defaultPrevented) {
            gtag('event', 'cv_download', {
              link_position: link.closest('header') ? 'header' : 'footer'
            });
          }
        });
      `}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} />
    </>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
