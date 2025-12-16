import { createBrowserRouter } from 'react-router';

import { ConsoleLayout } from './layouts/ConsoleLayout';
import Home from './pages/Home';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <ConsoleLayout />,
    children: [{ path: '/', element: <Home /> }],
  },
]);
