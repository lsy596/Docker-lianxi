import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import PrivateRoute from '../components/PrivateRoute.jsx'
// import App from '../App'
import { lazy, Suspense } from 'react'
const List = lazy(() => import('../pages/list.jsx'))

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <List />
      </Suspense>
    ),
    // children: [
    //   {
    //     index:true,
    //     element:<Home/>
    //   },
    // ]
  }
])
export default function AppRouter() {
  return (
    <RouterProvider router={router} />
  )
}
