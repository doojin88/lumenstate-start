import { BrandValueSection } from './BrandValueSection';

export default {
  title: 'Section/BrandValueSection',
  component: BrandValueSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## BrandValueSection

브랜드의 3가지 핵심 가치를 LineGrid 3열 그리드로 표시.

### 구성
- Immanence: 공간에 스며드는 빛
- Continuity: 자연스러운 낮→밤 전환
- Flexibility: 자동화와 수동 제어의 균형

### 사용 컴포넌트
- \`SectionContainer\` + \`LineGrid\` (container, 3열)
- \`BrandValueCard\` (lucide-react 아이콘 + 제목 + 설명)
        `,
      },
    },
  },
};

/** 기본 BrandValueSection */
export const Default = {
  render: () => <BrandValueSection />,
};
