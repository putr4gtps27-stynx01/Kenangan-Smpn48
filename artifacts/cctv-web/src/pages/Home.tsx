import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Camera, ShieldAlert, Signal, TerminalSquare, Wifi } from "lucide-react";

export default function Home() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#020202] text-[#00ff41] p-4 sm:p-8 font-mono crt-flicker overflow-hidden">
      <div className="noise" />
      <div className="scanline" />
      
      {/* Header */}
      <header className="flex justify-between items-end border-b border-[#00ff41]/30 pb-4 mb-6 z-10 relative">
        <div className="flex items-center gap-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="bg-[#00ff41]/10 p-2 border border-[#00ff41]/50">
              <Camera className="w-6 h-6 text-[#00ff41]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-widest leading-none">CCTV LIVE</h1>
              <p className="text-xs text-[#00ff41]/70 tracking-widest mt-1">SYS.OP.CTRL.V1.4</p>
            </div>
          </motion.div>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <div className="hidden sm:flex items-center gap-2 text-[#00ff41]/80">
            <Signal className="w-4 h-4" />
            <span>SECURE LINK</span>
          </div>
          <div className="flex items-center gap-3 px-3 py-1 bg-red-500/10 border border-red-500/50 text-red-500">
            <motion.div 
              animate={{ opacity: [1, 0.2, 1] }} 
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"
            />
            <span className="font-bold tracking-wider">LIVE</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative w-full max-w-6xl aspect-video bg-black border border-[#00ff41]/20 group"
        >
          {/* Corner Brackets */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00ff41] -translate-x-1 -translate-y-1"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#00ff41] translate-x-1 -translate-y-1"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#00ff41] -translate-x-1 translate-y-1"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#00ff41] translate-x-1 translate-y-1"></div>

          {/* Reticle / Crosshair */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-20">
            <div className="w-[40%] h-[40%] border border-[#00ff41] rounded-full relative">
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#00ff41]"></div>
              <div className="absolute left-1/2 top-0 w-[1px] h-full bg-[#00ff41]"></div>
            </div>
          </div>
          
          <div className="absolute inset-0 pointer-events-none grid grid-cols-4 grid-rows-3 opacity-10">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="border border-[#00ff41]" />
            ))}
          </div>

          {/* Video Feed */}
          <div className="w-full h-full overflow-hidden bg-black relative">
            <img 
              src="http://192.168.0.100:8080/video" 
              alt="CCTV Feed" 
              className="w-full h-full object-cover filter contrast-125 saturate-150"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.classList.add('bg-[url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")]');
              }}
            />
            {/* Fallback text if image fails/loads */}
            <div className="absolute inset-0 flex items-center justify-center -z-10 text-[#00ff41]/50 text-sm tracking-widest">
              AWAITING SIGNAL...
            </div>
          </div>

          {/* Overlays */}
          <div className="absolute top-4 left-4 bg-black/60 px-3 py-1.5 border border-[#00ff41]/30 backdrop-blur-sm flex items-center gap-2">
            <span className="text-xs tracking-wider">CAM-01 / SEC-7G</span>
          </div>

          <div className="absolute top-4 right-4 bg-black/60 px-3 py-1.5 border border-[#00ff41]/30 backdrop-blur-sm text-right">
            <span className="text-xs tracking-wider block">{formatTime(time)}</span>
          </div>

          <div className="absolute bottom-4 left-4 flex flex-col gap-1 text-[10px] text-[#00ff41]/70">
            <div className="flex items-center gap-2">
              <Activity className="w-3 h-3" />
              <span>FRM: 30.0 FPS</span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi className="w-3 h-3" />
              <span>BIT: 4.2 MB/S</span>
            </div>
          </div>

          <div className="absolute bottom-4 right-4 text-xs">
            <motion.div 
              animate={{ opacity: [1, 0.5, 1] }} 
              transition={{ repeat: Infinity, duration: 2 }}
              className="px-3 py-1 bg-[#00ff41]/10 border border-[#00ff41]/50 tracking-widest"
            >
              REC
            </motion.div>
          </div>
        </motion.div>

        {/* Data Readouts */}
        <div className="w-full max-w-6xl mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div className="border border-[#00ff41]/20 p-3 bg-[#00ff41]/5">
            <div className="text-[#00ff41]/50 mb-1">LOCATION</div>
            <div className="tracking-widest">MAIN ENTRANCE</div>
          </div>
          <div className="border border-[#00ff41]/20 p-3 bg-[#00ff41]/5">
            <div className="text-[#00ff41]/50 mb-1">ENCRYPTION</div>
            <div className="tracking-widest">AES-256 ACTIVE</div>
          </div>
          <div className="border border-[#00ff41]/20 p-3 bg-[#00ff41]/5">
            <div className="text-[#00ff41]/50 mb-1">MOTION DETECT</div>
            <div className="tracking-widest text-red-500 flex items-center gap-2">
              <ShieldAlert className="w-3 h-3" /> ALERT ZN-3
            </div>
          </div>
          <div className="border border-[#00ff41]/20 p-3 bg-[#00ff41]/5">
            <div className="text-[#00ff41]/50 mb-1">SYSTEM STATUS</div>
            <div className="tracking-widest">NOMINAL</div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-8 pt-4 border-t border-[#00ff41]/30 flex justify-between items-center text-[10px] text-[#00ff41]/50 z-10 relative">
        <div className="flex items-center gap-2">
          <TerminalSquare className="w-4 h-4" />
          <span>TERMINAL // ROOT ACCESS</span>
        </div>
        <div className="tracking-widest uppercase">
          Developed by Stynx
        </div>
      </footer>
    </div>
  );
}
