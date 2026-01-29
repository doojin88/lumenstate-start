import LandingPage from './LandingPage';

export default {
  title: 'Page/LandingPage',
  component: LandingPage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## LandingPage

Lumenstate 랜딩페이지. 모든 섹션을 LineGrid(Stack 모드)로 조합.

### 섹션 구성
1. **HeroSection** — 브랜드명 + 태그라인 (100vh)
2. **BrandValueSection** — 3가지 핵심 가치 (Immanence, Continuity, Flexibility)
3. **ProductShowcaseSection** — 15개 제품 그리드 (hover 시 낮→밤 전환)

### 레이아웃
- \`PageContainer\`로 전체 감싸기
- \`LineGrid\` (Stack 모드, borderStart + borderEnd)로 섹션 간 1px 라인 구분
        `,
      },
    },
  },
};

/** 전체 랜딩페이지 */
export const Default = {
  render: () => <LandingPage />,
};
