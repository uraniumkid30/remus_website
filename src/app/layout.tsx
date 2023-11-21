import type { Metadata } from 'next'
import { Nunito, Nunito_Sans, Manrope } from 'next/font/google'
import { ToastContainer } from 'react-toastify';
import { Analytics } from '@vercel/analytics/react';

import 'react-toastify/dist/ReactToastify.css';
import './globals.css'
import Script from 'next/script';

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})

const nunito_sans = Nunito_Sans({
  subsets: ['latin'],
  variable: '--font-nunito-sans',
  display: 'swap',
})
const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Remus',
  description: 'The smartest way to pay',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${nunito.variable} ${manrope.variable} ${nunito_sans.variable}`}>
      {/* Google tag (gtag.js)  */}
      <body>
        {children}
        <Script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID}`}></Script>
        <Script id="google-analytics">
          {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID}');
          `}
        </Script>
        <Analytics />
        <ToastContainer className="text-center md:rounded-xl md:w-fit md:min-w-[100px]" />
      </body>
    </html>
  )
}
