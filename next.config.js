/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    TAVILY_API_KEY: process.env.TAVILY_API_KEY,
    ALIYUN_BAILIAN_API_KEY: process.env.ALIYUN_BAILIAN_API_KEY,
    ALIYUN_BAILIAN_MODEL_ID: process.env.ALIYUN_BAILIAN_MODEL_ID,
  },
};

module.exports = nextConfig;