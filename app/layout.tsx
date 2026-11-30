import './globals.css'
import type { Metadata } from 'next'
import ChatWidget from '../components/ChatWidget'

export const metadata: Metadata = {
  title: 'CognivaX Labs | AI • Technology • Consulting',
  description:
    'CognivaX Labs builds intelligent systems, AI agents, automation and digital engineering solutions for modern enterprises.',
}

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('cognivax-theme');
    var theme = (stored === 'light' || stored === 'dark')
      ? stored
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    var root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        {children}
        <ChatWidget />
      </body>
    </html>
  )
}
