export const metadata = {
  title: 'Maple',
  description: 'Maple - built with Next.js, Supabase, and Vercel',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>{children}</body>
    </html>
  );
}
