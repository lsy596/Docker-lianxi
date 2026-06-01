import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@nutui/nutui-react/dist/style.css' 
import './index.css'
import App from './App.jsx'
import { store } from '../src/utils/index.js'
import { Provider } from 'react-redux'

import AppRouter from './router/index.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <AppRouter />
    </Provider>
  </StrictMode>,
)