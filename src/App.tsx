import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Schedule from './pages/Schedule';
import Knockout from './pages/Knockout';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import MyTeam from './pages/MyTeam';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/knockout" element={<Knockout />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/my-team" element={<MyTeam />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;