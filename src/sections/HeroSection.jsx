import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

/**
 * HeroSection 컴포넌트
 *
 * 랜딩페이지 첫 화면. 뷰포트를 꽉 채우는 볼드 세리프 타이포그래피.
 * 안티 패턴 레이아웃: 첫 줄 좌측 정렬, 둘째 줄 우측 들여쓰기로 시각적 긴장감 생성.
 *
 * 동작 방식:
 * 1. "Lumenstate," 첫 줄 — 좌측 정렬, 화면 너비를 채우는 초대형 세리프
 * 2. "Light defines the space." 둘째 줄 — 우측 정렬, 들여쓰기된 스태거드 배치
 * 3. 최소 100vh 높이, 하단에 충분한 여백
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
        justifyContent: 'center',
        minHeight: '100vh',
        px: { xs: 2, sm: 3, md: 5 },
        py: { xs: 10, md: 14 },
      }}
    >
      {/* 첫 줄 — 좌측 정렬 (vw: 뷰포트 가득 채우는 레퍼런스 디자인 요구사항) */}
      <Typography
        variant="h1"
        sx={{
          color: 'text.primary',
          fontSize: { xs: '14vw', md: '11vw' },
          lineHeight: 1,
          letterSpacing: '-0.04em',
        }}
      >
        Lumenstate,
      </Typography>

      {/* 둘째 줄 — 우측 들여쓰기 (vw: 안티 패턴 스태거드, 레퍼런스 디자인 요구사항) */}
      <Typography
        variant="h1"
        sx={{
          color: 'text.primary',
          fontSize: { xs: '10vw', md: '7.5vw' },
          lineHeight: 1.1,
          letterSpacing: '-0.03em',
          textAlign: 'right',
          mt: { xs: 1, md: 2 },
        }}
      >
        Light defines the space.
      </Typography>
    </Box>
  );
}

export { HeroSection };
export default HeroSection;
