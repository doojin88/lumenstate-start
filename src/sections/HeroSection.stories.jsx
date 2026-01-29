import { HeroSection } from './HeroSection';

export default {
  title: 'Section/HeroSection',
  component: HeroSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## HeroSection

랜딩페이지 첫 화면. 뷰포트를 꽉 채우는 볼드 세리프 타이포그래피.
안티 패턴 스태거드 레이아웃으로 시각적 긴장감을 생성.

### 구성
- "Lumenstate," 좌측 정렬 (h1, serif, 11vw)
- "Light defines the space." 우측 들여쓰기 (h1, serif, 7.5vw)
- 최소 100vh 높이, 화이트스페이스 강조
        `,
      },
    },
  },
};

/** 기본 HeroSection */
export const Default = {
  render: () => <HeroSection />,
};
