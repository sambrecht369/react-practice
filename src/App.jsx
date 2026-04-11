import './App.css';
import{ BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import Contact from './Pages/Contact.jsx';
import Users from './Pages/Users.jsx';
import Nav from './components/nav.jsx';

function App() {
  
  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users/:username" element={<Users />} />
      </Routes>
    </Router>
  );
}

export default App;
