import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { content } from '../data/content';

/**
 * HeroSection 컴포넌트
 *
 * 랜딩페이지 첫 화면. 브랜드명과 태그라인을 중앙 정렬로 표시.
 * 충분한 수직 여백으로 화이트스페이스를 강조한다.
 *
 * 동작 방식:
 * 1. 화면 중앙에 브랜드명 "Lumenstate" 표시 (serif, h1)
 * 2. 아래에 태그라인 "Light defines the space." 표시 (serif, h5)
 * 3. 최소 100vh 높이로 전체 화면 점유
 *
 * Example usage:
 * <HeroSection />
 */
function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        px: { xs: 2, md: 4 },
        textAlign: 'center',
      }}
    >
      {/* 브랜드명 */}
      <Typography
        variant="h1"
        sx={{
          color: 'text.primary',
        }}
      >
        {content.hero.title}
      </Typography>

      {/* 태그라인 */}
      <Typography
        variant="h5"
        sx={{
          color: 'text.secondary',
          mt: 2,
        }}
      >
        {content.hero.subtitle}
      </Typography>
    </Box>
  );
}

export { HeroSection };
export default HeroSection;
