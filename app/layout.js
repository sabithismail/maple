import './globals.css';
import ClickBubbles from './components/ClickBubbles';

export const metadata = {
  title: 'Maple',
  description: 'Eradicate dead code before it slows your build.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-body">
        <ClickBubbles />
        {children}
      </body>
    </html>
  );
}
