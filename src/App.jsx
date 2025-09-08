import Home from "./components/Home"
import Vida from "./components/Vida"
import Nav from "./components/Nav"
import BookingPage from "./components/BookingPage"
import Spare from "./components/Spare"
import FooterPage from "./components/FooterPage"
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom'
import './App.css'

function App() {

  return (
  <Router>
    <Routes>
      <Route path="/"element={<Home/>}/>
      <Route path="/nav" element={<Nav/>}/>
      <Route path="/bookingPage"element={<BookingPage/>}/>
      <Route path="/vida" element={<Vida/>}/>
      <Route path="/spare" element={<Spare/>}/>
      <Route path="/footer" element={<FooterPage/>}/>
    </Routes>
 </Router>
  )
}

export default App
