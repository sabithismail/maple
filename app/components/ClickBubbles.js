import ClickBubbles from './components/ClickBubbles';

export const metadata = {
  title: 'Maple',
  description: 'Maple - built with Next.js, Supabase, and Vercel',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>
        <ClickBubbles />
        {children}
      </body>
    </html>
  );
}
