import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 블로그·설치사례·상품 사진 대부분이 네이버·imweb 외부 CDN에서 온 것들이라(수백 장), Vercel의
    // 무료 이미지 최적화 월 할당량(5,000장)을 금방 다 써서 이미지가 402 에러로 깨지는 문제가
    // 반복됐습니다. Next.js는 도메인별로는 끌 수 없어 전체를 끄는데, 로컬 자산(로고 등)은 몇 개뿐이라
    // 영향이 미미합니다 — 외부 CDN 사진들은 원래도 어느 정도 압축돼 오므로 체감 차이가 크지 않습니다.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "cdn.imweb.me" },
      { protocol: "https", hostname: "cdn-optimized.imweb.me" },
      { protocol: "https", hostname: "mblogthumb-phinf.pstatic.net" },
      { protocol: "https", hostname: "postfiles.pstatic.net" },
      { protocol: "https", hostname: "blogthumb.pstatic.net" },
      { protocol: "https", hostname: "blogthumb-phinf.pstatic.net" },
      { protocol: "https", hostname: "dthumb-phinf.pstatic.net" },
      { protocol: "https", hostname: "storep-phinf.pstatic.net" },
    ],
  },
};

export default nextConfig;
