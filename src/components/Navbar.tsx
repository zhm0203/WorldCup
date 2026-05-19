import { Link, useLocation } from 'react-router-dom';
import { Trophy, Calendar, Newspaper, Heart, Home } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '首页', icon: Home },
    { path: '/schedule', label: '赛程', icon: Calendar },
    { path: '/knockout', label: '对阵图', icon: Trophy },
    { path: '/news', label: '新闻', icon: Newspaper },
    { path: '/my-team', label: '我的主队', icon: Heart },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-emerald-200/10 bg-[linear-gradient(90deg,rgba(7,19,13,0.96),rgba(13,44,27,0.92),rgba(7,19,13,0.96))] backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <Trophy className="h-8 w-8 text-lime-200 transition-transform duration-300 group-hover:scale-110" />
            <span className="bg-[linear-gradient(90deg,#f3ffd1,#bef264,#6ee7b7)] bg-clip-text text-xl font-black text-transparent">
              世界杯 2026
            </span>
          </Link>
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group relative flex items-center space-x-2 rounded-xl px-5 py-2.5 transition ${
                    isActive
                      ? 'bg-lime-300 text-[#0b1b10]'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  <div className="relative z-10 flex items-center space-x-2">
                    <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                    <span className="font-semibold">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
