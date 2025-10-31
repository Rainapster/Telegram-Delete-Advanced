
import { Layout } from './layout/Layout'
import { BrowserRouter, Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import './App.css'
import Home from './pages/Home';
import Guide from './pages/Guide';

function App() {
  return (
    <>
 <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path='/guide' element={<Guide/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
