
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Contact from './pages/Contact';
import { User, Course } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('lms_active_user');
    if (savedUser) setUser(JSON.parse(savedUser));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleNavigate = (page: string, params?: any) => {
    if (params?.course) setSelectedCourse(params.course);
    setCurrentPage(page);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('lms_active_user', JSON.stringify(userData));
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('lms_active_user');
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onNavigate={handleNavigate} />;
      case 'courses': return <Courses onNavigate={handleNavigate} />;
      case 'details': return selectedCourse ? <CourseDetails course={selectedCourse} onNavigate={handleNavigate} user={user} /> : null;
      case 'dashboard': return user ? <Dashboard user={user} onNavigate={handleNavigate} /> : <Login onLogin={handleLogin} />;
      case 'login': return <Login onLogin={handleLogin} />;
      case 'contact': return <Contact />;
      default: return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} user={user} onLogout={handleLogout} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
