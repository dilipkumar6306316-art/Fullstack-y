import { BrowserRouter } from 'react-router-dom';
import './App.css'
import Navbar from './components/navbar';
import Allroutes from './routes/routes'

function App() {

  return (
    <>
    <BrowserRouter>

    <Navbar />
    <Allroutes />
    </BrowserRouter>
    </>
  )
}

export default App;
