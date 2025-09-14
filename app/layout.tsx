'use client';

import './globals.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Auth0Provider } from '@auth0/nextjs-auth0';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient();

  return (
    <html lang="en">
      <body>
        <Auth0Provider>
          <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
        </Auth0Provider>
      </body>
    </html>
  );
}
