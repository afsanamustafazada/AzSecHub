import './globals.css';

export const metadata = {
  title: 'AzSecHub',
  description: 'Azərbaycan dilində cybersecurity community və learning platforması',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az">
      <body>{children}</body>
    </html>
  );
}
