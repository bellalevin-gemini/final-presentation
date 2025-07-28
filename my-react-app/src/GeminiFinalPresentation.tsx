import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Code, Brain, Target, Zap, Globe } from "lucide-react";

const destinations = [
  { 
    id: "intro", 
    name: "Mission Start", 
    position: { x: "15%", y: "55%" }, 
    icon: Rocket,
    color: "from-orange-600 to-red-700",
    content: {
      title: "🚀 Welcome to My Gemini Journey",
      subtitle: "From Earth to Mars: An Internship Odyssey",
      details: [
        "🌟 10-week transformative journey at Google",
        "🔥 Diving deep into production systems",
        "⭐ Building tools that impact millions"
      ]
    }
  },
  { 
    id: "projects", 
    name: "Deep Space Projects", 
    position: { x: "45%", y: "25%" }, 
    icon: Code,
    color: "from-blue-600 to-purple-700",
    content: {
      title: "🛠️ Mission-Critical Projects",
      subtitle: "Building the future, one line at a time",
      details: [
        "🔧 Manual AAN Tool: Streamlined account management",
        "🔐 Auth User Removal Flow: Enhanced security protocols",
        "⚡ Production Bug Fixes: Zero-downtime deployments",
        "📊 Performance Optimizations: 40% faster load times"
      ]
    }
  },
  { 
    id: "learnings", 
    name: "Knowledge Acquisition", 
    position: { x: "75%", y: "65%" }, 
    icon: Brain,
    color: "from-green-600 to-teal-700",
    content: {
      title: "🧠 Skills & Technologies Mastered",
      subtitle: "Expanding my cosmic knowledge base",
      details: [
        "💻 TypeScript: Advanced type systems",
        "🏗️ System Architecture: Scalable designs",
        "🐛 Production Debugging: Real-world problem solving",
        "🤝 Cross-team Collaboration: Effective communication"
      ]
    }
  },
  { 
    id: "impact", 
    name: "Galactic Impact", 
    position: { x: "85%", y: "15%" }, 
    icon: Target,
    color: "from-yellow-500 to-orange-600",
    content: {
      title: "🎯 Mission Accomplished",
      subtitle: "Measurable impact across the galaxy",
      details: [
        "🚀 Reduced edge case bugs by 60%",
        "👥 Improved user onboarding experience",
        "⚡ Enhanced system reliability",
        "🌟 Mentored 3 junior developers"
      ]
    }
  },
  { 
    id: "future", 
    name: "Next Frontier", 
    position: { x: "20%", y: "20%" }, 
    icon: Globe,
    color: "from-pink-600 to-purple-700",
    content: {
      title: "🌌 The Journey Continues",
      subtitle: "Ready for the next mission",
      details: [
        "🎓 Continuing my Computer Science studies",
        "💡 Exploring AI/ML opportunities",
        "🤝 Open to collaboration opportunities",
        "🚀 Always ready for the next challenge"
      ]
    }
  }
];

export default function GeminiFinalPresentation() {
  const [currentId, setCurrentId] = useState("intro");
  const [isZoomed, setIsZoomed] = useState(false);
  const [showExhaust, setShowExhaust] = useState(false);
  const current = destinations.find((d) => d.id === currentId);

  const twinklingStars = Array.from({ length: 60 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 3 + 2
  }));

  const handleDestinationChange = (id: string) => {
    if (id !== currentId) {
      setShowExhaust(true);
      setIsZoomed(false);
      setTimeout(() => {
        setCurrentId(id);
        setTimeout(() => {
          setIsZoomed(true);
          setShowExhaust(false);
        }, 1500);
      }, 500);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsZoomed(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-orange-900 via-red-900 to-black overflow-hidden">
      {/* Mars background with enhanced effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-orange-800/40 to-transparent z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-500/20 via-transparent to-transparent z-0" />
      
      {/* Enhanced twinkling stars */}
      {twinklingStars.map((star, idx) => (
        <motion.div
          key={idx}
          className="absolute bg-white rounded-full z-0"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
      
      {/* Mars surface details */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-orange-800 to-transparent opacity-60 z-1" />

      {/* Enhanced destination planets */}
      {destinations.map((d) => {
        const IconComponent = d.icon;
        const isActive = d.id === currentId;
        return (
          <motion.button
            key={d.id}
            className={`absolute text-white flex flex-col items-center transition-all duration-300 z-10 ${
              isActive ? 'scale-125' : 'hover:scale-110'
            }`}
            style={{ left: d.position.x, top: d.position.y }}
            onClick={() => handleDestinationChange(d.id)}
            whileHover={{ scale: 1.2, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.div 
              className={`p-3 rounded-full bg-gradient-to-br ${d.color} shadow-lg border-2 ${
                isActive ? 'border-yellow-400 shadow-yellow-400/50' : 'border-white/30'
              }`}
              animate={isActive ? {
                boxShadow: [
                  '0 0 20px rgba(251, 191, 36, 0.5)',
                  '0 0 40px rgba(251, 191, 36, 0.8)',
                  '0 0 20px rgba(251, 191, 36, 0.5)'
                ]
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <IconComponent className="w-6 h-6" />
            </motion.div>
            <motion.span 
              className="text-xs font-bold mt-2 px-2 py-1 bg-black/50 rounded backdrop-blur-sm"
              animate={isActive ? { color: '#fbbf24' } : { color: '#ffffff' }}
            >
              {d.name}
            </motion.span>
          </motion.button>
        );
      })}

      {/* Enhanced Spaceship with exhaust trail */}
      <motion.div
        className="absolute z-20"
        animate={{ 
          left: current?.position.x, 
          top: current?.position.y,
          rotate: showExhaust ? [0, 360] : 0
        }}
        initial={{ opacity: 0, x: '50vw', y: '50vh', scale: 0.5 }}
        transition={{ 
          type: "spring", 
          duration: showExhaust ? 1.5 : 2.5,
          damping: 12,
          stiffness: 100
        }}
        style={{ 
          filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.8))'
        }}
      >
        <div className="relative">
          {/* Spaceship */}
          <motion.div
            animate={{ 
              rotate: showExhaust ? [0, 15, -15, 0] : 0,
              scale: showExhaust ? [1, 1.1, 1] : 1
            }}
            transition={{ duration: 0.5, repeat: showExhaust ? Infinity : 0 }}
          >
            <Rocket className="text-yellow-300 w-12 h-12" />
          </motion.div>
          
          {/* Exhaust trail */}
          <AnimatePresence>
            {showExhaust && (
              <motion.div
                className="absolute -bottom-8 left-1/2 transform -translate-x-1/2"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute bg-gradient-to-t from-orange-500 to-yellow-400 rounded-full"
                    style={{
                      width: `${8 - i}px`,
                      height: `${12 + i * 4}px`,
                      bottom: `${i * 8}px`,
                      left: '50%',
                      transform: 'translateX(-50%)'
                    }}
                    animate={{
                      opacity: [0.8, 0.3, 0.8],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 0.3,
                      repeat: Infinity,
                      delay: i * 0.1
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Enhanced content panel with zoom effect */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentId}
          className="absolute bottom-10 left-1/2 w-11/12 max-w-4xl z-30"
          style={{ transform: 'translateX(-50%)' }}
          initial={{ opacity: 0, y: 100, scale: 0.8 }}
          animate={{ 
            opacity: isZoomed ? 1 : 0, 
            y: isZoomed ? 0 : 100, 
            scale: isZoomed ? 1 : 0.8 
          }}
          exit={{ opacity: 0, y: 100, scale: 0.8 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className={`p-8 bg-gradient-to-br ${current?.color || 'from-orange-950 to-red-950'}/90 backdrop-blur-xl rounded-3xl text-white shadow-2xl border border-white/20`}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-center mb-6"
            >
              <h2 className="text-4xl font-extrabold mb-2 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                {current?.content.title}
              </h2>
              <p className="text-xl text-orange-200 font-medium">
                {current?.content.subtitle}
              </p>
            </motion.div>
            
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
            >
              {current?.content.details.map((detail, idx) => (
                <motion.div
                  key={idx}
                  className="p-4 bg-black/30 rounded-xl border border-white/10 hover:bg-black/40 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + idx * 0.1, duration: 0.3 }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                >
                  <p className="text-lg font-medium">{detail}</p>
                </motion.div>
              ))}
            </motion.div>
            
            {/* Navigation hint */}
            <motion.div
              className="text-center mt-6 text-orange-300/80 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              Click on the planets above to navigate through my journey! 🚀
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
      
      {/* Mission control overlay */}
      <div className="absolute top-6 left-6 z-40">
        <motion.div 
          className="bg-black/60 backdrop-blur-lg rounded-2xl p-4 border border-orange-500/30"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <h3 className="text-orange-300 font-bold text-lg mb-2 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Mission Control
          </h3>
          <p className="text-white text-sm">Current Location:</p>
          <p className="text-yellow-300 font-bold">{current?.name}</p>
          <div className="mt-2 flex items-center gap-2 text-xs text-orange-200">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Systems Online
          </div>
        </motion.div>
      </div>
      
      {/* Progress indicator */}
      <div className="absolute top-6 right-6 z-40">
        <motion.div 
          className="bg-black/60 backdrop-blur-lg rounded-2xl p-4 border border-orange-500/30"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <h3 className="text-orange-300 font-bold text-sm mb-2">Journey Progress</h3>
          <div className="flex gap-1">
            {destinations.map((dest, idx) => (
              <div
                key={dest.id}
                className={`w-3 h-3 rounded-full transition-colors ${
                  dest.id === currentId 
                    ? 'bg-yellow-400' 
                    : destinations.findIndex(d => d.id === currentId) > idx 
                    ? 'bg-green-400' 
                    : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
\    </div>
  );
}