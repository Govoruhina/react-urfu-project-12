import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'
import { Flex } from '@mantine/core'

import ChatPage from './pages/ChatPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

import PrivateRoute from './components/PrivateRoute.jsx'
import Header from './components/Header.jsx'
import NetworkStatus from './components/NetworkStatus.jsx'

const App = () => {
  return (
    <BrowserRouter>
      <NetworkStatus />

      <Flex direction="column" h="100vh">
        <Header />

        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute>
                <ChatPage />
              </PrivateRoute>
            }
          />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Flex>
    </BrowserRouter>
  )
}

export default App