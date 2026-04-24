/** @type {import('next').NextConfig} */

// GitHub Pages 배포 시 저장소 이름이 URL prefix 가 됩니다.
// 저장소: ssgdon/-_-  → URL: https://ssgdon.github.io/-_-/
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? "/-_-" : "";

const nextConfig = {
  output: "export",
  basePath,
  // basePath 가 적용되어도 클라이언트 라우팅에서 자산 경로가 깨지지 않도록 명시
  assetPrefix: basePath || undefined,
  // GitHub Pages 는 디렉토리 인덱스 방식으로 정적 파일을 서빙하므로 trailingSlash 권장
  trailingSlash: true,
  // 정적 export 모드에서는 next/image 의 최적화 서버가 없으므로 비활성화
  images: { unoptimized: true },
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
