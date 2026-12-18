import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLauncherPage from './modules/launcher/AppLauncherPage';
import AppShell from './components/AppShell';
import { APPS } from './config/modules';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLauncherPage />} />
        {APPS.map((app) => {
          const Component = app.component;
          return (
            <Route
              key={app.key}
              path={app.path}
              element={
                <AppShell title={app.name}>
                  <Component />
                </AppShell>
              }
            />
          );
        })}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
