import './globals.css';

export const metadata = {
  title: 'Blu Marina — Official Website by Madhav Constructions',
  description:
    'Blu Marina by Madhav Constructions — Where Life Sets Sail. A 6.5-acre township in Kalyan inspired by cruise-liner living.',
  keywords: [
    'Blu Marina',
    'Madhav Constructions',
    'Kalyan township',
    'waterfront living Kalyan',
    'cruise-liner living',
  ],
  openGraph: {
    title: 'Blu Marina — Official Website by Madhav Constructions',
    description:
      'Where Life Sets Sail. Discover a new perspective on township living across 6.5 acres in Kalyan.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="hide-scrollbar">{children}</body>
    </html>
  );
}
