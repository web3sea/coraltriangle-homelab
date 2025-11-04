import { Metadata } from 'next'
import { cn } from '@/utils/cn';

export { cn };

export function isSSR() {
  return typeof window === 'undefined'
}

export function constructMetadata({
  title = 'Coral Triangle - Internal Services Portal',
  description = 'Quick access to open-source stack for Coral Triangle',
  image = '/og-image.png',
  icons = '/favicon.ico',
  noIndex = false,
}: {
  title?: string
  description?: string
  image?: string
  icons?: string
  noIndex?: boolean
} = {}): Metadata {
  return {
    title,
    description,
    authors: [{ name: 'Coral Triangle' }],
    openGraph: {
      title,
      description,
      type: 'website',
      images: [
        {
          url: image,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    icons: [
      { rel: 'icon', url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { rel: 'icon', url: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'shortcut icon', url: '/favicon.ico' },
      { rel: 'apple-touch-icon', url: '/apple-touch-icon.png', sizes: '180x180' },
    ],
    manifest: '/site.webmanifest',
    metadataBase: new URL('https://coraltriangle.dev/'),
    appleWebApp: {
      capable: true,
      statusBarStyle: 'black-translucent',
      title: 'Coral Triangle',
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  }
}
