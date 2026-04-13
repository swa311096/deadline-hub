import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { HubDataProvider } from './context/HubDataProvider'
import { AppShell } from './components/layout/AppShell'
import { CoursePage } from './pages/CoursePage'
import { DashboardPage } from './pages/DashboardPage'
import { WeeklyPlannerPage } from './pages/WeeklyPlannerPage'

export default function App() {
  return (
    <HubDataProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="planner" element={<WeeklyPlannerPage />} />
            <Route path="course/:courseId" element={<CoursePage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </HubDataProvider>
  )
}
