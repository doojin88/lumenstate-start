import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import { AppShell } from './components/navigation/AppShell';
import { LandingPage } from './pages';
import theme from './styles/themes/theme';
import darkTheme from './styles/themes/darkTheme';
import { NightModeProvider } from './hooks/useNightMode';

/**
 * 낮↔밤 전환 트랜지션 (카드 이미지 전환과 동일한 easing)
 */
const NIGHT_TRANSITION = 'background-color 0.6s cubic-bezier(0.37, 0, 0.63, 1), color 0.6s cubic-bezier(0.37, 0, 0.63, 1), border-color 0.6s cubic-bezier(0.37, 0, 0.63, 1)';

/**
 * 메인 앱 레이아웃
 *
 * AppShell로 감싸진 기본 라우팅 구조.
 */
function AppLayout() {
  return (
    <AppShell brandName="Lumenstate">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </AppShell>
  );
}

/**
 * App 컴포넌트
 *
 * 동작 방식:
 * 1. NightModeProvider로 낮/밤 상태 공유
 * 2. ThemeProvider로 light/dark 테마 전환
 * 3. ProductCard hover 시 페이지 전체가 dark 모드로 부드럽게 전환
 * 4. 배경, 텍스트, 보더 색상이 0.6s easeInOutSine으로 애니메이션
 */
function App() {
  const [isNight, setIsNight] = useState(false);
  const activeTheme = isNight ? darkTheme : theme;

  return (
    <NightModeProvider value={{ isNight, setIsNight }}>
      <ThemeProvider theme={activeTheme}>
        <CssBaseline />
        <Box
          sx={{
            bgcolor: 'background.default',
            color: 'text.primary',
            minHeight: '100vh',
            transition: NIGHT_TRANSITION,
            '& header': { transition: NIGHT_TRANSITION },
            '& main': { transition: NIGHT_TRANSITION },
            '& section': { transition: NIGHT_TRANSITION },
          }}
        >
          <BrowserRouter>
            <Routes>
              <Route path="/*" element={<AppLayout />} />
            </Routes>
          </BrowserRouter>
        </Box>
      </ThemeProvider>
    </NightModeProvider>
  );
}

export default App;
