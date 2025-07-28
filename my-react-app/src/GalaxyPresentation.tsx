import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Code2, Brain, Target, Globe, Zap, ChevronDown, User } from "lucide-react";
import astronautImage from "./images/astronaut.png";

interface Planet {
  id: string;
  name: string;
  position: { x: number; y: number };
  icon: any;
  color: string;
  size: string;
  ringStyle: string;
  content: {
    title: string;
    subtitle: string;
    details: string[];
  };
}

const planets: Planet[] = [
  {
    id: "launch",
    name: "Launch Pad Alpha",
    position: { x: 20, y: 30 },
    icon: Rocket,
    color: "from-red-800 to-red-600",
    size: "large",
    ringStyle: "double",
    content: {
      title: "🚀 Mission Launch: Welcome to Gemini!",
      subtitle: "First Steps into the Crypto Universe",
      details: [
        "🌟 Joined the legendary Gemini crew as a software engineering intern",
        "📚 Dove into the intern onboarding Confluence page - making it even better for future astronauts",
        "🎯 Got oriented in the vast Gemini galaxy with all its moving parts",
        "⭐ Ready to explore the crypto cosmos and make my mark!"
      ]
    }
  },
  {
    id: "codebase",
    name: "Planet TypeScript",
    position: { x: 42, y: 20 },
    icon: Code2,
    color: "from-red-400 to-pink-500",
    size: "medium",
    ringStyle: "thin",
    content: {
      title: "💻 Coding Adventures in Deep Space",
      subtitle: "Where Frontend Magic Meets Crypto Reality",
      details: [
        "🔧 Built the frontend for manual AAN tooling - making user experiences silky smooth",
        "📱 Mastered mobile smoke tests and learned the art of UI testing",
        "🎨 Fell in love with frontend/mobile UI coding - it's like painting with pixels!",
        "🛠️ Learned TypeScript from scratch and made interfaces so user-friendly they practically read minds"
      ]
    }
  },
  {
    id: "bugfixes",
    name: "Debug Station Beta",
    position: { x: 10, y: 65 },
    icon: Brain,
    color: "from-orange-600 to-orange-400",
    size: "small",
    ringStyle: "thick",
    content: {
      title: "🐛 Bug Hunting in the Code Asteroid Belt",
      subtitle: "Where Old Code Goes to Get Fixed",
      details: [
        "🔍 Fixed a sneaky AU bug that was trapping users after declining invites",
        "📜 Explored ancient code that hadn't been touched since it was first written",
        "🧪 Learned the dark arts of test writing for complex bug fixes",
        "🎭 Created dozens of test accounts - basically became a digital identity wizard"
      ]
    }
  },
  {
    id: "knowledge",
    name: "Wisdom Nebula",
    position: { x: 30, y: 80 },
    icon: Target,
    color: "from-yellow-500 to-orange-300",
    size: "large",
    ringStyle: "triple",
    content: {
      title: "🧠 Learning Laboratory: The Big Picture",
      subtitle: "Coffee Chats, Credit Cards, and Cosmic Insights",
      details: [
        "☕ Had ~8 coffee chats with PMs and fellow astronauts - each one a masterclass",
        "💳 Discovered the incredible complexity behind credit cards (shoutout to Andrew's 'Anatomy of the Swipe'!)",
        "🏛️ Learned how compliance and KYC keep the crypto universe safe and legal",
        "🌐 Realized Gemini is like a universe within a universe - compliance, legal, mobile, web, CC, onchain... mind blown!"
      ]
    }
  },
  {
    id: "impact",
    name: "Social Satellite",
    position: { x: 40, y: 50 },
    icon: Globe,
    color: "from-red-600 to-orange-500",
    size: "medium",
    ringStyle: "wide",
    content: {
      title: "📱 Going Viral in the Twitterverse",
      subtitle: "When Your Posts Reach Orbit",
      details: [
        "🐦 Got my very own Twitter account - welcome to the social media space program!",
        "🚀 First two posts absolutely took off - ~80k views each!",
        "🌟 Got reposted by so many amazing people in the crypto community",
        "💫 Discovered that sharing your journey can inspire others to reach for the stars too"
      ]
    }
  }
];

const generateFlightPath = (start: Planet, end: Planet): string => {
  const startX = (start.position.x / 100) * window.innerWidth;
  const startY = (start.position.y / 100) * window.innerHeight;
  const endX = (end.position.x / 100) * window.innerWidth;
  const endY = (end.position.y / 100) * window.innerHeight;
  
  // Calculate planet radius offset based on planet size
  const getRadius = (planet: Planet) => planet.size === 'large' ? 88 : planet.size === 'small' ? 80 : 80;
  const startRadius = getRadius(start);
  const endRadius = getRadius(end);
  
  // Calculate direction vector from start to end
  const dx = endX - startX;
  const dy = endY - startY;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  // Normalize direction vector
  const unitX = dx / distance;
  const unitY = dy / distance;
  
  // Adjust start and end points to planet edges
  const adjustedStartX = startX + (unitX * startRadius);
  const adjustedStartY = startY + (unitY * startRadius);
  const adjustedEndX = endX - (unitX * endRadius);
  const adjustedEndY = endY - (unitY * endRadius);
  
  // Create curved path with control points for natural space flight
  const midX = (adjustedStartX + adjustedEndX) / 2;
  const controlX1 = adjustedStartX + (midX - adjustedStartX) * 0.5;
  const controlY1 = adjustedStartY - 80;
  const controlX2 = adjustedEndX - (adjustedEndX - midX) * 0.5;
  const controlY2 = adjustedEndY - 80;
  
  return `M ${adjustedStartX} ${adjustedStartY} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${adjustedEndX} ${adjustedEndY}`;
};

export default function GalaxyPresentation() {
  const [showCover, setShowCover] = useState(true);
  const [currentPlanet, setCurrentPlanet] = useState(planets[0]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [flightPath, setFlightPath] = useState("");
  const [visitedPlanets, setVisitedPlanets] = useState(new Set([planets[0].id]));
  const [showDonePage, setShowDonePage] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  
  // Generate random astronaut appearances
  const [astronauts, setAstronauts] = useState<Array<{
    id: number;
    x: number;
    y: number;
    rotation: number;
    scale: number;
    duration: number;
  }>>([]);
  
  // Generate twinkling stars
  const stars = Array.from({ length: 150 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    opacity: Math.random() * 0.8 + 0.2,
    twinkleDelay: Math.random() * 3
  }));

  const handlePlanetClick = (planet: Planet) => {
    if (planet.id === currentPlanet.id || isTransitioning) return;
    
    setIsTransitioning(true);
    setShowContent(false);
    
    // Generate flight path
    const path = generateFlightPath(currentPlanet, planet);
    setFlightPath(path);
    
    // Simulate flight time
    setTimeout(() => {
      setCurrentPlanet(planet);
      setVisitedPlanets(prev => new Set([...prev, planet.id]));
      
      // Check if all planets visited and returned to first planet
      const newVisited = new Set([...visitedPlanets, planet.id]);
      if (newVisited.size === planets.length && planet.id === planets[0].id && visitedPlanets.size === planets.length) {
        setTimeout(() => {
          setShowDonePage(true);
        }, 1000);
        return;
      }
      
      setTimeout(() => {
        setShowContent(true);
        setIsTransitioning(false);
      }, 800);
    }, 2000);
  };

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Spawn single astronaut
  useEffect(() => {
    if (showCover || showDonePage) {
      setAstronauts([]); // Clear astronaut on cover/done pages
      return;
    }
    
    const spawnAstronaut = () => {
      const newAstronaut = {
        id: Date.now(),
        x: -10, // Start off-screen left
        y: 20 + Math.random() * 60, // Random vertical position
        rotation: Math.random() * 30 - 15, // Slight random tilt
        scale: 1,
        duration: 25 + Math.random() * 10 // Slower crossing
      };
      
      setAstronauts([newAstronaut]); // Only one astronaut at a time
      
      // Remove astronaut after animation completes and respawn
      setTimeout(() => {
        setAstronauts([]);
        // Respawn every 30 seconds
        setTimeout(spawnAstronaut, 30000);
      }, newAstronaut.duration * 1000);
    };
    
    // Spawn first astronaut after 3 seconds, then every 30 seconds
    const initialTimer = setTimeout(spawnAstronaut, 3000);
    
    return () => {
      clearTimeout(initialTimer);
    };
  }, [showCover, showDonePage]);

  // Update flight paths on resize
  useEffect(() => {
    const handleResize = () => {
      if (svgRef.current) {
        // Force re-render of paths
        setFlightPath("");
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Done Page
  if (showDonePage) {
    return (
      <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
        {/* Deep space background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-transparent" />
        
        {/* Celebration stars - more and brighter */}
        <div className="absolute inset-0">
          {stars.map((star) => (
            <motion.div
              key={star.id}
              className="absolute rounded-full"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size + 2}px`,
                height: `${star.size + 2}px`,
                background: star.size > 2 
                  ? 'radial-gradient(circle, rgba(255,215,0,1) 0%, rgba(255,165,0,0.9) 70%, transparent 100%)'
                  : 'rgba(255,215,0,1)',
                filter: 'drop-shadow(0 0 10px rgba(255,215,0,0.9))'
              }}
              animate={{
                opacity: [0.8, 1, 0.8],
                scale: [1.2, 1.8, 1.2],
              }}
              transition={{
                duration: 1.5 + Math.random() * 2,
                repeat: Infinity,
                delay: star.twinkleDelay,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Floating celebration rockets */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`celebration-rocket-${i}`}
              className="absolute"
              style={{
                left: `${10 + (i * 12)}%`,
                top: `${20 + Math.random() * 60}%`,
              }}
              animate={{
                y: [0, -30, 0],
                rotate: [0, 10, -10, 0],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut"
              }}
            >
              <Rocket className="w-8 h-8 text-yellow-400" fill="currentColor" />
            </motion.div>
          ))}
        </div>

        {/* Mission accomplished content */}
        <motion.div
          className="text-center z-50 max-w-5xl px-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.h1
            className="text-8xl font-extrabold mb-8 bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent"
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, delay: 0.8, type: "spring", bounce: 0.4 }}
          >
            Mission Accomplished!
          </motion.h1>
          
          <motion.h2
            className="text-5xl font-bold mb-6 text-yellow-300"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            InterGalactic Journey Complete
          </motion.h2>
          
          <motion.div
            className="text-2xl text-orange-200 mb-12 font-medium space-y-4"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.6 }}
          >
            <p>🎉 You've successfully navigated through all corners of my internship galaxy!</p>
            <p>🚀 From Launch Pad Alpha to Social Satellite and back again</p>
            <p>✨ Thank you for joining me on this stellar adventure</p>
          </motion.div>
          
          <motion.div
            className="text-xl text-gray-300 mb-16 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2 }}
          >
            <div className="border border-yellow-400/30 rounded-lg p-6 bg-black/30 backdrop-blur-sm">
              <p className="mb-4">🌟 <strong className="text-yellow-300">Mission Stats:</strong></p>
              <div className="grid grid-cols-2 gap-4 text-lg">
                <div>🪐 Planets Explored: <span className="text-yellow-300 font-bold">{planets.length}</span></div>
                <div>🚀 Rocket Flights: <span className="text-yellow-300 font-bold">{planets.length}</span></div>
                <div>⭐ Experience Points: <span className="text-yellow-300 font-bold">∞</span></div>
                <div>🎯 Fun Level: <span className="text-yellow-300 font-bold">Maximum</span></div>
              </div>
            </div>
          </motion.div>
          
          <motion.button
            className="group relative px-12 py-6 bg-gradient-to-r from-green-500 to-blue-600 text-white text-2xl font-bold rounded-full border-2 border-yellow-400 shadow-lg shadow-green-500/50 overflow-hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 2.4 }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 40px rgba(34, 197, 94, 0.9), 0 0 80px rgba(59, 130, 246, 0.6)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setShowDonePage(false);
              setShowCover(true);
              setCurrentPlanet(planets[0]);
              setVisitedPlanets(new Set([planets[0].id]));
              setShowContent(false);
            }}
          >
            {/* Sparkle effects */}
            <div className="absolute inset-0">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    left: `${15 + Math.random() * 70}%`,
                    top: `${20 + Math.random() * 60}%`,
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0],
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>
            
            <span className="relative z-10 flex items-center gap-3">
              🎊 Launch New Mission 🎊
            </span>
          </motion.button>
          
          <motion.p
            className="text-orange-300/60 text-lg mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3 }}
          >
            Ready to explore the galaxy again?
          </motion.p>
        </motion.div>
      </div>
    );
  }

  // Cover Page
  if (showCover) {
    return (
      <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
        {/* Deep space background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-transparent" />
        
        {/* Twinkling stars background */}
        <div className="absolute inset-0">
          {stars.map((star) => (
            <motion.div
              key={star.id}
              className="absolute rounded-full"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                background: star.size > 2 
                  ? 'radial-gradient(circle, rgba(255,215,0,1) 0%, rgba(255,165,0,0.8) 70%, transparent 100%)'
                  : 'rgba(255,215,0,0.9)',
                filter: star.size > 2 ? 'drop-shadow(0 0 8px rgba(255,215,0,0.8))' : 'drop-shadow(0 0 4px rgba(255,215,0,0.6))'
              }}
              animate={{
                opacity: [star.opacity * 0.3, star.opacity, star.opacity * 0.3],
                scale: [0.5, 1.2, 0.5],
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Infinity,
                delay: star.twinkleDelay,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Animated cosmic elements */}
        <div className="absolute inset-0">
          {/* Floating asteroids */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`asteroid-${i}`}
              className="absolute rounded-full bg-gradient-to-br from-orange-600 to-red-800 opacity-20"
              style={{
                width: `${20 + Math.random() * 30}px`,
                height: `${20 + Math.random() * 30}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, Math.random() * 200 - 100],
                y: [0, Math.random() * 200 - 100],
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 20 + Math.random() * 15,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5
              }}
            />
          ))}
          
          {/* Shooting stars */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`shooting-${i}`}
              className="absolute h-0.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
              style={{
                width: '100px',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                rotate: `${Math.random() * 45 + 45}deg`
              }}
              animate={{
                x: [0, -300],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 8 + Math.random() * 5,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Deep space nebula */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/6 left-1/5 w-96 h-96 bg-gradient-radial from-orange-500/20 via-red-600/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/6 w-80 h-80 bg-gradient-radial from-blue-600/15 via-purple-700/10 to-transparent rounded-full blur-3xl" />
        </div>

        {/* Cover content */}
        <motion.div
          className="text-center z-50 max-w-4xl px-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.h1
            className="text-7xl font-extrabold mb-8 bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Welcome Aboard the
          </motion.h1>
          
          <motion.h2
            className="text-6xl font-bold mb-6 text-yellow-300"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            InternSHIP Finale
          </motion.h2>
          
          <motion.p
            className="text-3xl text-orange-200 mb-12 font-medium text-center"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.6 }}
          >
            Bella's Final Presentation Journey
          </motion.p>
          
          <motion.div
            className="text-xl text-gray-300 mb-16 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2 }}
          >
            🚀 Come with me on an epic space journey through my Gemini internship experience
            <br />
            ⭐ Discover the projects, learnings, and impact I've made
            <br />
            🌌 Navigate through the galaxy of my achievements
          </motion.div>
          
          <motion.button
            className="group relative px-12 py-6 bg-gradient-to-r from-orange-500 to-red-600 text-white text-2xl font-bold rounded-full border-2 border-yellow-400 shadow-lg shadow-orange-500/50 overflow-hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 2.4 }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 40px rgba(251, 191, 36, 0.9), 0 0 80px rgba(255, 165, 0, 0.6)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCover(false)}
          >
            {/* Animated background elements */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-0 group-hover:opacity-20"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 rounded-full opacity-30 group-hover:opacity-50 blur-sm"
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            />
            
            {/* Rocket trail particles */}
            <div className="absolute inset-0">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-yellow-300 rounded-full"
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${30 + Math.random() * 40}%`,
                  }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 0.8, 0],
                    x: [0, Math.random() * 20 - 10],
                    y: [0, Math.random() * 20 - 10]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeOut"
                  }}
                />
              ))}
            </div>
            
            <span className="relative z-10 flex items-center gap-3">
              <Rocket className="w-6 h-6" />
              Launch Mission
              <Rocket className="w-6 h-6 transform rotate-45" />
            </span>
          </motion.button>
          
          <motion.p
            className="text-orange-300/60 text-lg mt-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3 }}
          >
            Click to begin your interstellar journey
          </motion.p>
        </motion.div>
      </div>
    );
  }

  // Main Galaxy Presentation
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Enhanced multi-layer space background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/15 via-gray-800/8 to-transparent" />
      
      {/* Enhanced twinkling stars with multiple layers */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              background: star.size > 2 
                ? 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(240,240,255,0.9) 50%, rgba(220,220,255,0.4) 100%)'
                : 'rgba(255,255,255,0.9)',
              filter: star.size > 2 ? 'drop-shadow(0 0 6px rgba(255,255,255,0.8))' : 'drop-shadow(0 0 2px rgba(255,255,255,0.6))'
            }}
            animate={{
              opacity: [star.opacity * 0.2, star.opacity, star.opacity * 0.2],
              scale: [0.3, 1.4, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: star.twinkleDelay,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
      
      {/* Nebula clouds */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gray-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/2 w-64 h-64 bg-gray-700/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
      </div>
      
      {/* Cosmic dust particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`dust-${i}`}
            className="absolute w-1 h-1 bg-orange-300/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Floating astronauts */}
      <div className="absolute inset-0 pointer-events-none z-50">
        {astronauts.map((astronaut) => (
          <motion.div
            key={astronaut.id}
            className="absolute"
            style={{
              left: `${astronaut.x}%`,
              top: `${astronaut.y}%`,
            }}
            initial={{ 
              opacity: 0, 
              scale: 0,
              rotate: astronaut.rotation 
            }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: [0, window.innerWidth + 100], // Float from left edge to right edge
              y: [
                0, 
                Math.sin(0.5) * 50, // Gentle wave motion
                Math.sin(1) * 80,
                Math.sin(1.5) * 40,
                Math.sin(2) * 60,
                0
              ],
              rotate: [astronaut.rotation, astronaut.rotation + 180],
            }}
            transition={{
              duration: astronaut.duration,
              ease: "linear",
              times: [0, 0.1, 0.9, 1]
            }}
          >
            {/* Astronaut with helmet glow */}
            <div className="relative">
              {/* Helmet glow effect */}
              <div className="absolute inset-0 rounded-full bg-blue-400/20 blur-md transform scale-150" />
              
              {/* Main astronaut body */}
              <div className="relative">
                {/* Replace this img src with your PNG path */}
                <img 
                  src={astronautImage} 
                  alt="Floating Astronaut"
                  className="w-20 h-20 object-contain transform rotate-180"
                  onError={(e) => {
                    // Fallback to icon if image fails to load
                    e.currentTarget.style.display = 'none';
                    const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                    if (nextElement) {
                      nextElement.style.display = 'block';
                    }
                  }}
                />
                {/* Fallback icon (hidden by default) */}
                <div className="bg-gradient-to-b from-gray-200 to-gray-400 rounded-full p-2 border border-gray-300" style={{display: 'none'}}>
                  <User className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              
              {/* Floating particles around astronaut */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-blue-300 rounded-full"
                  style={{
                    left: `${20 + i * 15}%`,
                    top: `${10 + i * 20}%`,
                  }}
                  animate={{
                    x: [0, Math.random() * 30 - 15],
                    y: [0, Math.random() * 30 - 15],
                    opacity: [0.3, 0.8, 0.3],
                    scale: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 2 + Math.random(),
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: "easeInOut"
                  }}
                />
              ))}
              
              {/* Oxygen trail */}
              <motion.div
                className="absolute -right-2 top-1/2 w-12 h-1"
                style={{
                  background: 'linear-gradient(90deg, rgba(147, 197, 253, 0.8) 0%, transparent 100%)'
                }}
                animate={{
                  scaleX: [0.5, 1.2, 0.5],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Flight path connections SVG */}
      <svg 
        ref={svgRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <pattern id="dash" patternUnits="userSpaceOnUse" width="10" height="10">
            <circle cx="5" cy="5" r="1" fill="rgba(251, 191, 36, 0.6)" />
          </pattern>
        </defs>
        
        {/* Dynamic flight path - only shows during rocket travel */}
        
        {/* Dynamic rocket flight path - only appears during travel */}
        {flightPath && isTransitioning && (
          <g>
            {/* Glowing trail background */}
            <motion.path
              d={flightPath}
              fill="none"
              stroke="rgba(255, 165, 0, 0.3)"
              strokeWidth="12"
              filter="url(#glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            {/* Bright core trail */}
            <motion.path
              d={flightPath}
              fill="none"
              stroke="rgba(255, 165, 0, 0.9)"
              strokeWidth="4"
              strokeDasharray="15,5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            {/* Energy particles along path */}
            {[...Array(8)].map((_, i) => (
              <motion.circle
                key={i}
                r="3"
                fill="rgba(255, 215, 0, 0.8)"
                filter="url(#glow)"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.2,
                  repeat: 2,
                }}
              >
                <animateMotion
                  dur="2s"
                  begin={`${i * 0.2}s`}
                  repeatCount="2"
                >
                  <mpath href={`#temp-path-${Date.now()}`}/>
                </animateMotion>
              </motion.circle>
            ))}
            {/* Hidden path for particle animation */}
            <path id={`temp-path-${Date.now()}`} d={flightPath} fill="none" stroke="none"/>
          </g>
        )}
      </svg>

      {/* Planet nodes */}
      {planets.map((planet) => {
        const isActive = planet.id === currentPlanet.id;
        const isVisited = planets.findIndex(p => p.id === currentPlanet.id) >= planets.findIndex(p => p.id === planet.id);
        
        // Dynamic sizing based on planet size
        const planetSize = planet.size === 'large' ? 'w-44 h-44' : planet.size === 'small' ? 'w-40 h-40' : 'w-40 h-40';
        
        return (
          <button
            key={planet.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
            style={{ 
              left: `${planet.position.x}%`, 
              top: `${planet.position.y}%` 
            }}
            onClick={() => handlePlanetClick(planet)}
            disabled={isTransitioning}
          >
            {/* Planet glow effect */}
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={isActive ? {
                boxShadow: [
                  '0 0 30px rgba(255, 255, 255, 0.6)',
                  '0 0 60px rgba(255, 255, 255, 0.9)',
                  '0 0 90px rgba(255, 255, 255, 1)',
                  '0 0 60px rgba(255, 255, 255, 0.9)',
                  '0 0 30px rgba(255, 255, 255, 0.6)'
                ]
              } : {
                boxShadow: '0 0 0px rgba(255, 255, 255, 0)'
              }}
              transition={{ 
                duration: isActive ? 2.5 : 0.3, 
                repeat: isActive ? Infinity : 0, 
                ease: "easeInOut" 
              }}
            />
            
            {/* Planet with Saturn-style ring */}
            <div className="relative">
              {/* Saturn ring - perfectly centered behind the planet */}
              <div 
                className="absolute inset-0 z-0 flex items-center justify-center"
              >
                {/* Render different ring styles based on planet */}
                {planet.ringStyle === 'double' && (
                  <>
                    {/* Outer ring */}
                    <motion.div
                      className="absolute"
                      style={{
                        width: '280px',
                        height: '80px',
                        transform: 'rotateX(75deg)',
                        borderRadius: '50%',
                        background: isActive 
                          ? 'linear-gradient(to right, transparent 0%, rgba(251, 191, 36, 0.2) 20%, rgba(251, 191, 36, 0.4) 50%, rgba(251, 191, 36, 0.2) 80%, transparent 100%)'
                          : 'linear-gradient(to right, transparent 0%, rgba(251, 146, 60, 0.15) 20%, rgba(251, 146, 60, 0.3) 50%, rgba(251, 146, 60, 0.15) 80%, transparent 100%)',
                        border: isActive 
                          ? '1px solid rgba(251, 191, 36, 0.3)' 
                          : '1px solid rgba(251, 146, 60, 0.2)',
                      }}
                      animate={{ rotateZ: 360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    />
                    {/* Inner ring */}
                    <motion.div
                      className="absolute"
                      style={{
                        width: '220px',
                        height: '65px',
                        transform: 'rotateX(75deg)',
                        borderRadius: '50%',
                        background: isActive 
                          ? 'linear-gradient(to right, transparent 0%, rgba(251, 191, 36, 0.4) 20%, rgba(251, 191, 36, 0.7) 50%, rgba(251, 191, 36, 0.4) 80%, transparent 100%)'
                          : 'linear-gradient(to right, transparent 0%, rgba(251, 146, 60, 0.25) 20%, rgba(251, 146, 60, 0.5) 50%, rgba(251, 146, 60, 0.25) 80%, transparent 100%)',
                      }}
                      animate={{ rotateZ: -360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />
                  </>
                )}
                
                {planet.ringStyle === 'thin' && (
                  <motion.div
                    className="absolute"
                    style={{
                      width: '240px',
                      height: '45px',
                      transform: 'rotateX(75deg)',
                      borderRadius: '50%',
                      background: isActive 
                        ? 'linear-gradient(to right, transparent 0%, rgba(251, 191, 36, 0.3) 30%, rgba(251, 191, 36, 0.8) 50%, rgba(251, 191, 36, 0.3) 70%, transparent 100%)'
                        : 'linear-gradient(to right, transparent 0%, rgba(251, 146, 60, 0.2) 30%, rgba(251, 146, 60, 0.6) 50%, rgba(251, 146, 60, 0.2) 70%, transparent 100%)',
                      border: isActive 
                        ? '2px solid rgba(251, 191, 36, 0.5)' 
                        : '2px solid rgba(251, 146, 60, 0.4)',
                    }}
                    animate={{ rotateZ: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  />
                )}
                
                {planet.ringStyle === 'thick' && (
                  <motion.div
                    className="absolute"
                    style={{
                      width: '260px',
                      height: '85px',
                      transform: 'rotateX(75deg)',
                      borderRadius: '50%',
                      background: isActive 
                        ? 'linear-gradient(to right, transparent 0%, rgba(251, 191, 36, 0.4) 15%, rgba(251, 191, 36, 0.8) 50%, rgba(251, 191, 36, 0.4) 85%, transparent 100%)'
                        : 'linear-gradient(to right, transparent 0%, rgba(251, 146, 60, 0.3) 15%, rgba(251, 146, 60, 0.6) 50%, rgba(251, 146, 60, 0.3) 85%, transparent 100%)',
                      boxShadow: isActive
                        ? '0 0 25px rgba(251, 191, 36, 0.5), inset 0 0 25px rgba(251, 191, 36, 0.3)'
                        : '0 0 20px rgba(251, 146, 60, 0.4), inset 0 0 20px rgba(251, 146, 60, 0.2)'
                    }}
                    animate={{ rotateZ: 360 }}
                    transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                  />
                )}
                
                {planet.ringStyle === 'triple' && (
                  <>
                    {[0, 1, 2].map((ringIndex) => (
                      <motion.div
                        key={ringIndex}
                        className="absolute"
                        style={{
                          width: `${300 - ringIndex * 40}px`,
                          height: `${75 - ringIndex * 15}px`,
                          transform: 'rotateX(75deg)',
                          borderRadius: '50%',
                          background: isActive 
                            ? `linear-gradient(to right, transparent 0%, rgba(251, 191, 36, ${0.2 + ringIndex * 0.1}) 20%, rgba(251, 191, 36, ${0.4 + ringIndex * 0.2}) 50%, rgba(251, 191, 36, ${0.2 + ringIndex * 0.1}) 80%, transparent 100%)`
                            : `linear-gradient(to right, transparent 0%, rgba(251, 146, 60, ${0.15 + ringIndex * 0.1}) 20%, rgba(251, 146, 60, ${0.3 + ringIndex * 0.15}) 50%, rgba(251, 146, 60, ${0.15 + ringIndex * 0.1}) 80%, transparent 100%)`,
                        }}
                        animate={{ rotateZ: ringIndex % 2 === 0 ? 360 : -360 }}
                        transition={{ duration: 20 + ringIndex * 3, repeat: Infinity, ease: "linear" }}
                      />
                    ))}
                  </>
                )}
                
                {planet.ringStyle === 'wide' && (
                  <motion.div
                    className="absolute"
                    style={{
                      width: '320px',
                      height: '95px',
                      transform: 'rotateX(75deg)',
                      borderRadius: '50%',
                      background: isActive 
                        ? 'linear-gradient(to right, transparent 0%, rgba(251, 191, 36, 0.2) 10%, rgba(251, 191, 36, 0.6) 50%, rgba(251, 191, 36, 0.2) 90%, transparent 100%)'
                        : 'linear-gradient(to right, transparent 0%, rgba(251, 146, 60, 0.15) 10%, rgba(251, 146, 60, 0.4) 50%, rgba(251, 146, 60, 0.15) 90%, transparent 100%)',
                      filter: 'blur(0.8px)',
                      boxShadow: isActive
                        ? '0 0 30px rgba(251, 191, 36, 0.6)'
                        : '0 0 25px rgba(251, 146, 60, 0.4)'
                    }}
                    animate={{ rotateZ: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </div>
              
              {/* Planet surface with enhanced styling */}
              <motion.div 
                className={`relative ${planetSize} rounded-full bg-gradient-to-br ${planet.color} border-2 ${
                  isActive 
                    ? 'border-white shadow-lg shadow-white/70' 
                    : 'border-white/20'
                } flex flex-col items-center justify-center overflow-hidden`}
                animate={isActive ? {
                  scale: [1, 1.05, 1],
                  boxShadow: [
                    '0 0 30px rgba(255, 255, 255, 0.6)',
                    '0 0 60px rgba(255, 255, 255, 0.9)',
                    '0 0 30px rgba(255, 255, 255, 0.6)'
                  ]
                } : {
                  scale: 1,
                  boxShadow: '0 0 0px rgba(255, 255, 255, 0)'
                }}
                transition={{
                  scale: { 
                    duration: isActive ? 2 : 0.3, 
                    repeat: isActive ? Infinity : 0, 
                    ease: "easeInOut" 
                  },
                  boxShadow: { 
                    duration: isActive ? 3 : 0.3, 
                    repeat: isActive ? Infinity : 0, 
                    ease: "easeInOut" 
                  }
                }}
                style={{
                  background: `linear-gradient(135deg, ${planet.color.replace('from-', '').replace('to-', ', ')})`,
                  backdropFilter: 'blur(1px)'
                }}
              >
                {/* Planet atmosphere effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-white/10 to-white/20 pointer-events-none" />
                
                {/* Planet title */}
                <span className={`relative z-10 text-center text-lg font-bold leading-tight px-1 ${
                  isActive ? 'text-white' : 'text-white'
                }`} style={{ 
                  fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  letterSpacing: '0.1em',
                  textShadow: isActive 
                    ? '0 0 8px rgba(255,255,255,0.8), 2px 2px 4px rgba(0,0,0,0.9)'
                    : '2px 2px 4px rgba(0,0,0,0.9)',
                  filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.8))'
                }}>
                  {planet.name}
                </span>
                
                {/* Visited indicator */}
                {isVisited && !isActive && (
                  <motion.div 
                    className="absolute -top-3 -right-3 w-8 h-8 bg-green-400 rounded-full border-2 border-black flex items-center justify-center z-20"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="w-2.5 h-2.5 bg-white rounded-full" />
                  </motion.div>
                )}
              </motion.div>
            </div>
          </button>
        );
      })}

      {/* Rocket with path-following animation */}
      <motion.div
        className="absolute z-30 pointer-events-none"
        animate={{
          left: `calc(${currentPlanet.position.x}% + ${currentPlanet.size === 'large' ? '60px' : '55px'})`,
          top: `calc(${currentPlanet.position.y}% - ${currentPlanet.size === 'large' ? '60px' : '55px'})`,
        }}
        initial={{ 
          left: `calc(${planets[0].position.x}% + ${planets[0].size === 'large' ? '60px' : '55px'})`, 
          top: `calc(${planets[0].position.y}% - ${planets[0].size === 'large' ? '60px' : '55px'})` 
        }}
        transition={{
          duration: isTransitioning ? 2 : 3,
          ease: isTransitioning ? "easeInOut" : "easeOut",
          type: "tween"
        }}
        style={{ transform: 'translate(-50%, -50%)' }}
      >
        <div className="relative">
          {/* Enhanced rocket with gentle animation */}
          <motion.div
            animate={isTransitioning ? {
              rotate: [0, 3, -3, 0], // Much gentler rotation
              scale: [1.5, 1.6, 1.5], // Bigger during transit, less dramatic
            } : { 
              rotate: 0, 
              scale: 1.2, // Bigger when stationary on planet
            }}
            transition={isTransitioning ? {
              rotate: { duration: 1, repeat: Infinity, ease: "easeInOut" }, // Slower, smoother
              scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
            } : {
              duration: 0.6,
              ease: "easeOut"
            }}
            style={{
              filter: isTransitioning 
                ? 'drop-shadow(0 0 20px rgba(255,215,0,0.8)) drop-shadow(0 0 40px rgba(255,165,0,0.6))'
                : 'drop-shadow(0 0 10px rgba(255,255,255,0.5))'
            }}
          >
            {/* 3D Rocket with gradient colors */}
            <div className="relative">
              {/* Rocket shadow/depth */}
              <div className={`absolute ${isTransitioning ? 'w-14 h-14' : 'w-12 h-12'} transform translate-x-0.5 translate-y-0.5`}>
                <Rocket className="w-full h-full text-orange-800 opacity-60" fill="currentColor" />
              </div>
              
              {/* Main rocket body */}
              <div className={`relative ${isTransitioning ? 'w-14 h-14' : 'w-12 h-12'}`}>
                <Rocket 
                  className="w-full h-full text-gradient-to-b from-yellow-300 to-orange-500 transition-all duration-300" 
                  fill="url(#rocketGradient)" 
                />
              </div>
              
              {/* Rocket highlight */}
              <div className={`absolute top-0 left-0 ${isTransitioning ? 'w-14 h-14' : 'w-12 h-12'} transform -translate-x-0.5 -translate-y-0.5 opacity-40`}>
                <Rocket className="w-full h-full text-yellow-200" fill="currentColor" />
              </div>
            </div>

            {/* SVG gradient definition */}
            <svg className="absolute w-0 h-0">
              <defs>
                <linearGradient id="rocketGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: '#fcd34d', stopOpacity: 1}} />
                  <stop offset="50%" style={{stopColor: '#f59e0b', stopOpacity: 1}} />
                  <stop offset="100%" style={{stopColor: '#ea580c', stopOpacity: 1}} />
                </linearGradient>
              </defs>
            </svg>
            
            {/* Rocket trail particles during transit */}
            {isTransitioning && (
              <div className="absolute left-1/2 top-full transform -translate-x-1/2">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute bg-gradient-to-t from-orange-500 via-yellow-400 to-transparent rounded-full"
                    style={{
                      width: `${8 - i}px`,
                      height: `${12 + i * 3}px`,
                      left: '50%',
                      top: `${i * 6}px`,
                      transform: 'translateX(-50%)'
                    }}
                    animate={{
                      opacity: [0.9, 0.3, 0.9],
                      scaleY: [1, 1.4, 1],
                      scaleX: [0.8, 1.3, 0.8]
                    }}
                    transition={{
                      duration: 0.2,
                      repeat: Infinity,
                      delay: i * 0.05,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Content panel - Right side slide-in */}
      <AnimatePresence mode="wait">
        {showContent && !isTransitioning && (
          <motion.div
            key={currentPlanet.id}
            className="absolute top-0 right-0 w-1/2 h-full z-40 flex items-center justify-center p-6"
            initial={{ opacity: 0, x: "100%", scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: "100%", scale: 0.9 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className={`w-full max-w-3xl p-12 bg-gradient-to-br ${currentPlanet.color}/20 backdrop-blur-xl rounded-3xl border border-orange-500/30 text-white shadow-2xl max-h-[90vh] overflow-y-auto`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-center mb-8"
              >
                <h2 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  {currentPlanet.content.title}
                </h2>
                <p className="text-2xl text-orange-200 font-medium">
                  {currentPlanet.content.subtitle}
                </p>
              </motion.div>
              
              <motion.div
                className="grid grid-cols-1 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                {currentPlanet.content.details.map((detail, idx) => (
                  <motion.div
                    key={idx}
                    className="p-6 bg-black/30 rounded-xl border border-white/10 hover:bg-black/40 transition-colors"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + idx * 0.15, duration: 0.4 }}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  >
                    <p className="text-xl font-medium leading-relaxed">{detail}</p>
                  </motion.div>
                ))}
              </motion.div>
              
              {/* Navigation hint */}
              <motion.div
                className="flex items-center justify-center mt-8 text-orange-300/70 text-base gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                <span>Click planets to navigate through the galaxy</span>
                <ChevronDown className="w-5 h-5 animate-bounce" />
                <span>🚀</span>
              </motion.div>
              
              {/* Close hint */}
              <motion.div
                className="text-center mt-4 text-orange-300/50 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.5 }}
              >
                Explore the cosmos of my internship journey
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mission status HUD */}
      <div className="absolute top-6 left-6 z-50">
        <motion.div
          className="bg-black/60 backdrop-blur-lg rounded-2xl p-4 border border-orange-500/30"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <h3 className="text-orange-300 font-bold text-lg mb-2 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Galaxy Navigator
          </h3>
          <p className="text-white text-sm">Current Location:</p>
          <p className="text-yellow-300 font-bold">{currentPlanet.name}</p>
          <div className="mt-2 flex items-center gap-2 text-xs text-orange-200">
            <div className={`w-2 h-2 rounded-full animate-pulse ${
              isTransitioning ? 'bg-yellow-400' : 'bg-green-400'
            }`} />
            {isTransitioning ? 'In Transit' : 'Systems Online'}
          </div>
        </motion.div>
      </div>

      {/* Progress constellation */}
      <div className="absolute top-6 right-6 z-50">
        <motion.div
          className="bg-black/60 backdrop-blur-lg rounded-2xl p-4 border border-orange-500/30"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <h3 className="text-orange-300 font-bold text-sm mb-2">Journey Progress</h3>
          <div className="flex gap-1">
            {planets.map((planet, idx) => {
              const currentIndex = planets.findIndex(p => p.id === currentPlanet.id);
              return (
                <div
                  key={planet.id}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    planet.id === currentPlanet.id
                      ? 'bg-yellow-400 animate-pulse'
                      : idx <= currentIndex
                      ? 'bg-green-400'
                      : 'bg-gray-600'
                  }`}
                />
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}