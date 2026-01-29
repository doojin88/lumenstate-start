import Grid from '@mui/material/Grid';
import { SectionContainer } from '../components/container/SectionContainer';
import { BrandValueCard } from '../components/card/BrandValueCard';
import LineGrid from '../components/layout/LineGrid';
import { content } from '../data/content';

/**
 * BrandValueSection 컴포넌트
 *
 * 브랜드의 3가지 핵심 가치(Immanence, Continuity, Flexibility)를
 * LineGrid 3열 그리드로 표시한다.
 *
 * 동작 방식:
 * 1. SectionContainer로 반응형 패딩 적용
 * 2. LineGrid container로 3열 그리드 + 라인 구분
 * 3. 각 셀에 BrandValueCard 렌더링
 *
 * Example usage:
 * <BrandValueSection />
 */
function BrandValueSection() {
  const { features } = content.brandValue;

  return (
    <SectionContainer>
      <LineGrid container gap={32}>
        {features.map((feature) => (
          <Grid key={feature.id} size={{ xs: 12, md: 4 }}>
            <BrandValueCard
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              detailedDescription={feature.detailedDescription}
            />
          </Grid>
        ))}
      </LineGrid>
    </SectionContainer>
  );
}

export { BrandValueSection };
export default BrandValueSection;
