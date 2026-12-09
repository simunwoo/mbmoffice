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
  // 최적화를 끄자 이미지를 브라우저가 직접(원본 주소로) 요청하게 됐는데, 네이버 이미지 CDN은
  // 외부 사이트 Referer가 찍히면 403으로 막습니다(예전에 blog_naver.json 본문 이미지에도 같은
  // 문제가 있어 referrerpolicy="no-referrer"를 붙였던 적이 있습니다 — scripts/repair-naver-image-referrer.ts).
  // <Image> 수십 곳을 일일이 고치는 대신, same-origin 외 모든 요청에서 Referer를 아예 안 보내도록
  // 사이트 전체에 적용합니다 — 네이버로 가는 이미지 요청도 포함됩니다.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "Referrer-Policy", value: "same-origin" }],
      },
    ];
  },
};

export default nextConfig;
