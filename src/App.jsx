import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import News from './pages/News';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import NewsDetails from './pages/NewsDetails';
import footerImage from '../assets/5d5eb55d-beb9-4952-b4f2-f33144550b33.jpg';
import logo from '../assets/logo.jpg';

function App() {
  return (
    <Router>
      <div className="App" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/news/:id" element={<NewsDetails />} />
          </Routes>
        </main>
        
        <footer className="main-footer" style={{ 
          backgroundImage: `linear-gradient(120deg, rgba(17,24,39,0.95), rgba(30,27,75,0.92)), url(${footerImage})`
        }}>
          <div className="premium-container">
            <div className="footer-grid">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '16px', overflow: 'hidden', border: '3px solid rgba(251,186,0,0.45)' }}>
                    <img src={logo} alt="World Youth Festival Libya" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <h2 style={{ color: 'var(--primary)', margin: 0, fontSize: '1.4rem', fontWeight: 900 }}>World Youth Festival Libya</h2>
                </div>
                <p style={{ opacity: 0.75, lineHeight: '1.8', fontSize: '1rem' }}>
                  الجهة الرسمية المعتمدة لتمثيل وتنظيم مشاركة الشباب الليبي في أكبر تظاهرة شبابية عالمية.
                </p>
              </div>
              
              <div>
                <h3 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '1.2rem' }}>روابط سريعة</h3>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem', opacity: 0.8 }}>
                  <li><Link to="/" style={{ color: 'white' }}>الرئيسية</Link></li>
                  <li><Link to="/about" style={{ color: 'white' }}>من نحن</Link></li>
                  <li><Link to="/news" style={{ color: 'white' }}>آخر الأخبار</Link></li>
                  <li><Link to="/contact" style={{ color: 'white' }}>اتصل بنا</Link></li>
                </ul>
              </div>

              <div>
                <h3 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '1.2rem' }}>تواصل معنا</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', opacity: 0.8 }}>
                  <p>بنغازي - ليبيا</p>
                  <p dir="ltr" style={{ textAlign: 'right' }}>+218 94-0011511</p>
                  <p>Info@wyf.org.ly</p>
                </div>
              </div>
            </div>
            
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2.5rem', textAlign: 'center', fontSize: '0.9rem', opacity: 0.6 }}>
              &copy; {new Date().getFullYear()} اللجنة الوطنية الليبية للمهرجان العالمي للشباب. جميع الحقوق محفوظة.
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
