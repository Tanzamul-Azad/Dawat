import type { NextConfig } from 'next';
import { assertEnvironment } from './src/features/production/environment';

assertEnvironment({
  environment: process.env.DAWAT_ENVIRONMENT,
  backend: process.env.NEXT_PUBLIC_SUPABASE_URL,
  origin: process.env.APP_ORIGIN,
  context: process.env.CONTEXT,
  surface: process.env.DAWAT_SURFACE,
});

const config: NextConfig = {
  // Keep the isolated local rehearsal usable alongside its Docker database.
  experimental:
    process.env.DAWAT_LOCAL_QA === '1'
      ? { cpus: 1, agentUpgrade: 'security' }
      : { agentUpgrade: 'security' },
  output: process.env.DAWAT_STANDALONE === '1' ? 'standalone' : undefined,
  distDir:
    process.env.DAWAT_RECOVERY_QA === '1'
      ? '.next-recovery'
      : process.env.DAWAT_LOCAL_QA === '1'
        ? '.next-local'
        : '.next',
  trailingSlash: true,
  images: { unoptimized: true },
  // Link-preview images read the Bengali font and template art from disk at request time.
  outputFileTracingIncludes: {
    '/og/*': [
      './assets/og/**/*',
      './public/brand/storefront-hero-match.webp',
      './public/artwork/noor-mahal-closed-640.webp',
      './public/artwork/rose-doors-closed-v2-640.webp',
      './public/artwork/scene-sage-640.webp',
      './public/artwork/midnight-peacock-closed-v2-640.webp',
      './public/artwork/ivory-lotus-closed-v2-640.webp',
      './public/artwork/holud-zardozi-closed-v2-640.webp',
    ],
    '/i/*/og.jpg': [
      './assets/og/**/*',
      './public/brand/storefront-hero-match.webp',
      './public/artwork/noor-mahal-closed-640.webp',
      './public/artwork/rose-doors-closed-v2-640.webp',
      './public/artwork/scene-sage-640.webp',
      './public/artwork/midnight-peacock-closed-v2-640.webp',
      './public/artwork/ivory-lotus-closed-v2-640.webp',
      './public/artwork/holud-zardozi-closed-v2-640.webp',
    ],
  },
  outputFileTracingExcludes: {
    '/og/*': ['./public/{audio,video,fonts,licenses}/**/*'],
    '/i/*/og.jpg': ['./public/{audio,video,fonts,licenses}/**/*'],
  },
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          {
            key: 'Content-Security-Policy',
            value: "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
          },
        ],
      },
      {
        source: '/demo',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Content-Security-Policy',
            value: "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'",
          },
        ],
      },
      {
        source: '/demo/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Content-Security-Policy',
            value: "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'",
          },
        ],
      },
    ];
  },
};

export default config;
