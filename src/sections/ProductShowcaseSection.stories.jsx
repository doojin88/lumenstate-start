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

풀블리드 제품 그리드 섹션. 15개 제품을 화면 전체 너비로 꽉 채운다.

### 구성
- 풀블리드: 좌우 패딩 없이 화면 전체 너비 사용
- LineGrid 3열(Desktop) / 2열(Mobile) 그리드
- 각 셀에 ProductCard (hover 시 낮→밤 이미지 전환)

### 사용 컴포넌트
- \`LineGrid\` (container, gap=0)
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
