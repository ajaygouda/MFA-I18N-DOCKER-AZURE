import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/navbar/Navbar'
import AppRoutes from './routes/routes';

function App() {

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
