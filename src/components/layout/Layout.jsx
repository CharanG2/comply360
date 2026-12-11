import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import ParticleField from '../3d/ParticleField';
import CursorGlow from '../3d/CursorGlow';

export default function Layout() {
  const location = useLocation();
  return (
    <div className="flex min-h-screen relative">
      <ParticleField />
      <CursorGlow />

      <div className="blob w-[500px] h-[500px] bg-brand-600/20 -top-40 -left-40 animate-float-slow" />
      <div className="blob w-[500px] h-[500px] bg-purple-600/20 top-1/2 -right-40 animate-float-slow" style={{ animationDelay: '2s' }} />

      <Sidebar />
      <div className="flex-1 flex flex-col relative z-10">
        <Topbar />
        <main className="flex-1 p-6 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
              transition={{ duration: 0.4 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}