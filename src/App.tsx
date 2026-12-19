import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import AdminPage from './pages/admin/AdminPage'
import AuthPage from './pages/auth/AuthPage'
import PublicBotPage from './pages/public/PublicBotPage'
import WidgetBotPage from './pages/public/WidgetBotPage'
import { hasSession } from './services/authService'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<AuthPage title="Iniciar sesión" />} />
        <Route path="/register" element={<AuthPage title="Registro" />} />
        <Route path="/verify-email" element={<AuthPage title="Verificar correo" />} />
        <Route
          path="/admin/*"
          element={hasSession() ? <AdminPage /> : <Navigate to="/login" replace />}
        />
        <Route path="/z/:slug" element={<PublicBotPage />} />
        <Route path="/widget/:widgetKey" element={<WidgetBotPage />} />
      </Routes>
    </BrowserRouter>
  )
}
