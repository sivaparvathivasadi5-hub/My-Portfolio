import { createRoot } from 'react-dom/client';
import { Navbar } from './components/Navbar.jsx';
import HomePage from './pages/HomePage.jsx';
import './styles/index.css';

function App() {
  return <div className="app-shell"><Navbar /><HomePage /></div>;
}

createRoot(document.getElementById('root')).render(<App />);
