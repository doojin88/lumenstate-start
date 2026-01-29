import { PageContainer } from '../components/container/PageContainer';
import LineGrid from '../components/layout/LineGrid';
import { HeroSection } from '../sections/HeroSection';
import { BrandValueSection } from '../sections/BrandValueSection';
import { ProductShowcaseSection } from '../sections/ProductShowcaseSection';

/**
 * LandingPage 컴포넌트
 *
 * Lumenstate 랜딩페이지. 섹션들을 LineGrid(Stack 모드)로 조합.
 * 섹션 사이에 1px 라인으로 구분.
 *
 * 동작 방식:
 * 1. PageContainer로 전체 감싸기
 * 2. LineGrid (Stack 모드, borderStart + borderEnd)로 섹션 간 라인 구분
 * 3. 순서: HeroSection → BrandValueSection → ProductShowcaseSection
 *
 * Example usage:
 * <LandingPage />
 */
function LandingPage() {
  return (
    <PageContainer>
      <LineGrid borderStart borderEnd>
        <HeroSection />
        <BrandValueSection />
        <ProductShowcaseSection />
      </LineGrid>
    </PageContainer>
  );
}

export default LandingPage;
