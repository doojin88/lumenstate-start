import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { ProductCard } from '../components/card/ProductCard';
import LineGrid from '../components/layout/LineGrid';
import { products } from '../data/products';
import { useNightMode } from '../hooks/useNightMode';

/**
 * ProductShowcaseSection 컴포넌트
 *
 * 풀블리드 제품 그리드 섹션. 15개 제품을 화면 전체 너비로 꽉 채운다.
 * 좌우 마진 없이 edge-to-edge 레이아웃.
 *
 * 동작 방식:
 * 1. 풀블리드: 좌우 패딩 없이 화면 전체 너비 사용
 * 2. LineGrid container로 3열(Desktop) / 1열(Mobile) 그리드 + 라인 구분
 * 3. 각 셀에 ProductCard 렌더링 (hover 시 낮→밤 전환)
 * 4. ProductCard hover 시 페이지 전체가 dark 모드로 전환 (useNightMode)
 *
 * Example usage:
 * <ProductShowcaseSection />
 */
function ProductShowcaseSection() {
  const { setIsNight } = useNightMode();

  return (
    <Box
      component="section"
      sx={{ width: '100%' }}
    >
      {/* 풀블리드 제품 그리드 */}
      <LineGrid container gap={0}>
        {products.map((product) => (
          <Grid key={product.id} size={{ xs: 6, md: 4 }}>
            <ProductCard
              product={product}
              onMouseEnter={() => setIsNight(true)}
              onMouseLeave={() => setIsNight(false)}
            />
          </Grid>
        ))}
      </LineGrid>
    </Box>
  );
}

export { ProductShowcaseSection };
export default ProductShowcaseSection;
