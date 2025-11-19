export const metadata = {
  title: 'Kitten in the Rain - Cinematic Short',
  description: 'A touching cinematic video of a small kitten sheltering from rain with its mother',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
