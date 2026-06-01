import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import PrivateRoute from '../components/PrivateRoute.jsx'
// import App from '../App'
import { lazy, Suspense } from 'react'
const List = lazy(() => import('../pages/list.jsx'))
const First = lazy(() => import('../pages/first.jsx'))
const Find = lazy(() => import('../pages/find.jsx'))
const Sj = lazy(() => import('../pages/sj.jsx'))  
const Mine = lazy(() => import('../pages/mine.jsx'))
const Zy = lazy(() => import('../pages/zy.jsx'))
const Search = lazy(() => import('../pages/search.jsx'))
const Detail = lazy(() => import('../pages/detail.jsx'))
const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <List />
      </Suspense>
    ),
    children: [
      {
        index:true,
        element:<First/>
      },
      {
        path:'/find',
        element:<Find/>
      },
      {
        path:'/sj',
        element:<Sj/> 
      },
      {
        path:'/mine',
        element:<Mine/>
      },
      {
        path:'/zy',
        element:<Zy/>
      },
    ]
  },
  {
    path:'/search',
    element:<Search/>
  },
  {
    path:'/detail/:id',
    element:<Detail/>
  },
])
export default function AppRouter() {
  return (
    <RouterProvider router={router} />
  )
}
