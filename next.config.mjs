/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    unoptimized: true, // إيقاف التحسين إذا كانت الصور محلية
    domains: [], // إذا كنت تستخدم صور من مواقع خارجية
  },
  // إضافة إعدادات أخرى مهمة
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
};

export default nextConfig;