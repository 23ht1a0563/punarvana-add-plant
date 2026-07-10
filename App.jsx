import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import Register from './Pages/Register'
import Login from './Pages/Login'
import AddPlant from './Pages/AddPlant'
import PlantList from './Pages/PlantList'  

import { Routes, Route } from 'react-router-dom' // BrowserRouter as Router teesesam

function App() {
  return (
    <>  {/* Fragment use chesam, Router teesesam */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-plant" element={<AddPlant />} />
        <Route path="/plants" element={<PlantList />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App