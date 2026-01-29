import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { SectionContainer } from '../components/container/SectionContainer';
import { ProductCard } from '../components/card/ProductCard';
import LineGrid from '../components/layout/LineGrid';
import { products } from '../data/products';
import { content } from '../data/content';

/**
 * ProductShowcaseSection 컴포넌트
 *
 * 제품 그리드 섹션. 15개 제품을 3열 그리드로 표시.
 * LineGrid로 셀 사이에 라인 구분.
 *
 * 동작 방식:
 * 1. 섹션 타이틀 "Products" 표시
 * 2. LineGrid container로 3열(Desktop) / 1열(Mobile) 그리드
 * 3. 각 셀에 ProductCard 렌더링 (hover 시 낮→밤 전환)
 *
 * Example usage:
 * <ProductShowcaseSection />
 */
function ProductShowcaseSection() {
  return (
    <SectionContainer>
      {/* 섹션 타이틀 */}
      <Typography
        variant="h3"
        sx={{ color: 'text.primary' }}
      >
        {content.products.sectionTitle}
      </Typography>

      {/* 제품 그리드 */}
      <LineGrid container gap={32}>
        {products.map((product) => (
          <Grid key={product.id} size={{ xs: 12, md: 4 }}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </LineGrid>
    </SectionContainer>
  );
}

export { ProductShowcaseSection };
export default ProductShowcaseSection;
