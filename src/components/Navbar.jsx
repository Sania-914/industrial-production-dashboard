import { Sun, Moon, Bell } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav className={`
      h-16 flex items-center justify-between px-8 border-b
      ${isDarkMode ? 'bg-slate-900 text-white border-slate-700' : 'bg-white text-slate-900 border-gray-200'}
    `}>
      <div>
        <h2 className="text-xl font-semibold">Monitoring Dashboard</h2>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
        </button>
        
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors">
          {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
    
  );
};

export default Navbar;