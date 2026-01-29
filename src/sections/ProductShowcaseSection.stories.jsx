import { ProductShowcaseSection } from './ProductShowcaseSection';

export default {
  title: 'Section/ProductShowcaseSection',
  component: ProductShowcaseSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## ProductShowcaseSection

제품 그리드 섹션. 15개 제품을 3열 그리드로 표시.

### 구성
- 섹션 타이틀 "Product Showcase"
- LineGrid 3열(Desktop) / 1열(Mobile) 그리드
- 각 셀에 ProductCard (hover 시 낮→밤 이미지 전환)

### 사용 컴포넌트
- \`SectionContainer\` + \`LineGrid\` (container)
- \`ProductCard\` (낮/밤 hover 전환)
        `,
      },
    },
  },
};

/** 기본 ProductShowcaseSection */
export const Default = {
  render: () => <ProductShowcaseSection />,
};
