import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Summarizer from './Summarizer.jsx'
import Home from './Home.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Quiz from './Quiz.jsx';
import Layout from './Layout.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import PrivateRoute from './PrivateRoute.jsx';
import History from './History.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/summarizer',
        element: <Summarizer />,
      },
      {
        path: '/quiz',
        element: (
          <PrivateRoute>
            <Quiz />
          </PrivateRoute>
        ),
      },
         {
        path: '/login',
        element: <LoginPage />,
      },
         {
        path: '/register',
        element: <RegisterPage />,
      },
      {
        path: '/history',
        element: <History />,
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
