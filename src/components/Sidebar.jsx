import { LayoutDashboard, Factory, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  return (
   <aside className="w-64 bg-slate-800 text-white h-screen left-0 top-0 p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-10">
        <Factory size={32} />
        <h1 className="text-xl font-bold">Smart Factory</h1> 
      </div>
      
      <nav className="flex flex-col gap-4 flex-1">
        <a href="#" className="flex items-center gap-2 p-2 bg-slate-700 rounded hover:bg-slate-600 transition-all">
          <LayoutDashboard size={20} /> Dashboard
        </a>
        <a href="#" className="flex items-center gap-2 p-2 rounded hover:bg-slate-700 transition-all">
          <Settings size={20} /> Settings
        </a>
      </nav>

      <a href="#" className="flex items-center gap-2 p-2 rounded hover:bg-slate-700 transition-all text-red-400">
        <LogOut size={20} /> Logout
      </a>
    </aside>
  );
};

export default Sidebar;