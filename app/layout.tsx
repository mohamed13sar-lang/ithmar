import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ithmar Capital — Site en maintenance',
  description: 'Le site d’Ithmar Capital est actuellement en maintenance.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
