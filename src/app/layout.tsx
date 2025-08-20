import { Inter, Space_Grotesk, Manrope } from "next/font/google";
import { StrictMode, type JSX } from "react";
import { clsx } from "clsx";
import type { Metadata } from "next";
import NextTopLoader from "nextjs-toploader";
import "../styles/globals.css";
import {
  AxiosProvider,
  QueryProvider,
  ReduxProvider,
  ToastProvider,
} from "../utilities/Providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Glexcoop",
  description:
    "Comprehensive Enterprise Resource Planning system for inventory management, sales tracking, customer management, and business operations. Features POS integration, real-time analytics, multi-branch support, and automated workflows.",
};

// export default function Layout({ children }: { children: React.ReactNode }) {
// -  return children
// +  return (
// +    <html>
// +      <body>
// +        {children}
// +      </body>
// +    </html>
// +  )
// }

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en">
      <body
        className={clsx(
          inter.variable,
          spaceGrotesk.variable,
          manrope.variable
        )}
      >
        <NextTopLoader height={4} showSpinner={false} />
        <ReduxProvider>
          <QueryProvider>
            <AxiosProvider>
              <StrictMode>
                {children}
                <ToastProvider />
              </StrictMode>
            </AxiosProvider>
          </QueryProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
