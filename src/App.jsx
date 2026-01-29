import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/navigation/AppShell';
import { LandingPage } from './pages';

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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<AppLayout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
