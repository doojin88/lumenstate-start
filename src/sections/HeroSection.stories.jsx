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

랜딩페이지 첫 화면. 브랜드명과 태그라인을 중앙 정렬로 표시.

### 구성
- 브랜드명 "Lumenstate" (h1, serif)
- 태그라인 "Light defines the space." (h5, serif)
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
