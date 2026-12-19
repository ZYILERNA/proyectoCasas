const remotePatterns = [];
try {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    remotePatterns.push({
      protocol: "https",
      hostname: new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname,
      pathname: "/storage/v1/object/public/**",
    });
  }
} catch {
  // Local builds without a valid Supabase URL still support all local assets.
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    // The Vercel image optimization quota is exhausted (HTTP 402
    // OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED), which broke every uncached
    // image. Assets are already pre-optimized WebP, so serve them directly.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    remotePatterns,
  },
  async rewrites() {
    // Preserve legacy URLs after checking for PNG assets that are still present.
    return [
      {
        source: "/images/PUERTAS/:path*\\.png",
        destination: "/images/PUERTAS/:path*.optimized.webp",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
