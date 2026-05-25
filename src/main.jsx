import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // 👈 ここがApp.jsxを読み込んでいる部分
import { ChakraProvider } from '@chakra-ui/react'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ChakraProvider>
      <App />
    </ChakraProvider>
  </React.StrictMode>,
)