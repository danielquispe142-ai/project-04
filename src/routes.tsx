import { createBrowserRouter } from 'react-router';
import { About } from './pages/About';
import { Contact } from "./pages/Contact";
import { Resources } from "./pages/Resources";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Services } from "./pages/Services";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'servicios', element: <Services /> },
      { path: 'sobre-nosotros', element: <About /> },
      { path: 'recursos', element: <Resources /> },
      { path: 'contacto', element: <Contact /> },
    ],
  },
]);
