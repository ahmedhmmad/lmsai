/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'models.readyplayer.me',
      'api.readyplayer.me',
      'supabase.co',
      'your-supabase-project.supabase.co'
    ],
  },
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
    };
    return config;
  },
};

module.exports = nextConfig;
