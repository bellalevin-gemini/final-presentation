import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Code2, Brain, Target, Globe, ChevronLeft, ChevronRight, User } from "lucide-react";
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
    position: { x: 12, y: 28 },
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
    position: { x: 24, y: 66 },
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
    position: { x: 68, y: 18 },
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
    position: { x: 75, y: 64 },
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
    position: { x: 46, y: 43 },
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

// Slide types for different presentation screens
type SlideType = 'cover' | 'galaxy-map' | 'planet';

interface SlideData {
  type: SlideType;
  planet?: Planet;
  index: number;
}

// Floating astronaut component
const FloatingAstronaut = ({ inView }: { inView: boolean }) => {
  if (!inView) return null;
  
  return (
    <motion.div
      className="absolute pointer-events-none z-[100]"
      initial={{
        left: '-8%',
        top: '25%',
      }}
      animate={{
        left: ['-8%', '108%', '-8%'],
        top: ['25%', '30%', '65%'],
        x: [0, 20, -15, 25, -10, 15, 0],
        y: [0, -15, 10, -20, 12, -18, 0],
        rotate: [0, 120, 240, 360],
      }}
      transition={{
        left: { duration: 35, repeat: Infinity, ease: "linear" },
        top: { duration: 35, repeat: Infinity, ease: "easeInOut" },
        x: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 20, repeat: Infinity, ease: "linear" },
      }}
    >
      <div className="relative">
        {/* Helmet glow effect */}
        <div className="absolute inset-0 rounded-full bg-blue-400/30 blur-lg transform scale-150" />
        
        {/* Main astronaut body */}
        <div className="relative">
          <img 
            src={astronautImage} 
            alt="Floating Astronaut"
            className="w-14 h-14 object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
              if (nextElement) {
                nextElement.style.display = 'block';
              }
            }}
          />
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
              top: `${10 + i * 18}%`,
            }}
            animate={{
              x: [0, Math.random() * 20 - 10],
              y: [0, Math.random() * 20 - 10],
              opacity: [0.4, 0.9, 0.4],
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
          className="absolute -right-2 top-1/2 w-12 h-1.5 transform -translate-y-1/2"
          style={{
            background: 'linear-gradient(90deg, rgba(147, 197, 253, 0.7) 0%, rgba(147, 197, 253, 0.3) 50%, transparent 100%)'
          }}
          animate={{
            scaleX: [0.8, 1.3, 0.8],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </motion.div>
  );
};

export default function GalaxyPresentation() {
  // Current slide index: 0=cover, 1=galaxy-map, 2+=planet slides
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [rocketDirection, setRocketDirection] = useState<'right' | 'left'>('right');
  const [rocketPosition, setRocketPosition] = useState({ x: 85, y: 8 }); // Top-left of planet on right side
  const [rocketVisible, setRocketVisible] = useState(true);
  const [rocketTransitionState, setRocketTransitionState] = useState<'idle' | 'exiting' | 'entering'>('idle');
  
  // Generate twinkling stars
  const stars = Array.from({ length: 150 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    opacity: Math.random() * 0.8 + 0.2,
    twinkleDelay: Math.random() * 3
  }));

  // Calculate current slide data
  const getCurrentSlide = (): SlideData => {
    if (currentSlideIndex === 0) return { type: 'cover', index: 0 };
    if (currentSlideIndex === 1) return { type: 'galaxy-map', index: 1 };
    return { type: 'planet', planet: planets[currentSlideIndex - 2], index: currentSlideIndex };
  };

  const totalSlides = 2 + planets.length; // cover + galaxy-map + planets

  // Navigation functions
  const goToNextSlide = () => {
    if (isTransitioning || currentSlideIndex >= totalSlides - 1) return;
    
    setIsTransitioning(true);
    setRocketDirection('right');
    setRocketTransitionState('exiting');
    
    // Phase 1: Rocket flies offscreen to the right (105%)
    setRocketPosition({ x: 105, y: 8 });
    
    setTimeout(() => {
      // Phase 2: Hide rocket completely and change slide
      setRocketVisible(false);
      setCurrentSlideIndex(prev => prev + 1);
      
      setTimeout(() => {
        // Phase 3: Position rocket offscreen left, make visible, start entering
        setRocketPosition({ x: -10, y: 8 });
        requestAnimationFrame(() => {
          setRocketVisible(true);
          setRocketTransitionState('entering');
        });       
        setRocketTransitionState('entering');
        
        setTimeout(() => {
          // Phase 4: Rocket flies in from left and docks at planet
          setRocketPosition({ x: 85, y: 8 });
          
          setTimeout(() => {
            setRocketTransitionState('idle');
            setIsTransitioning(false);
          }, 800);
        }, 200);
      }, 400);
    }, 1400);
  };

  const goToPrevSlide = () => {
    if (isTransitioning || currentSlideIndex <= 0) return;
    
    setIsTransitioning(true);
    setRocketDirection('left');
    setRocketTransitionState('exiting');
    
    // Phase 1: Rocket flies offscreen to the left (-10%)
    setRocketPosition({ x: -10, y: 8 });
    
    setTimeout(() => {
      // Phase 2: Hide rocket completely and change slide
      setRocketVisible(false);
      setCurrentSlideIndex(prev => prev - 1);
      
      setTimeout(() => {
        // Phase 3: Position rocket offscreen right, make visible, start entering
        setRocketPosition({ x: 105, y: 8 });
        setRocketVisible(true);
        setRocketTransitionState('entering');
        
        setTimeout(() => {
          // Phase 4: Rocket flies in from right and docks at planet
          setRocketPosition({ x: 85, y: 8 });
          
          setTimeout(() => {
            setRocketTransitionState('idle');
            setIsTransitioning(false);
          }, 800);
        }, 200);
      }, 400);
    }, 1400);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        goToNextSlide();
      } else if (event.key === 'ArrowLeft') {
        goToPrevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, isTransitioning]);

  const currentSlide = getCurrentSlide();

  // Cover Page (Slide 0)
  if (currentSlide.type === 'cover') {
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
            onClick={goToNextSlide}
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

  // Galaxy Map View (Slide 1)
  if (currentSlide.type === 'galaxy-map') {
    return (
      <div className="relative w-full h-screen bg-black overflow-hidden">
        {/* Enhanced space background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-transparent" />
        
        {/* Stars background */}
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

        {/* Floating astronaut */}
        <FloatingAstronaut inView={true} />

        {/* Galaxy map title - CENTERED */}
        <motion.div
          className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-40"
          style={{ left: '40%', top: '10%' }}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-7xl font-extrabold mb-6 bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent">
            Galaxy Map
          </h1>
          <p className="text-3xl text-orange-200 font-medium">
            Choose your destination
          </p>
        </motion.div>

        {/* Planet nodes scattered across screen - BIGGER & MORE SPREAD OUT */}
        {planets.map((planet, index) => {
          // All planets are now uniformly large and circular
          const planetSize = 'w-60 h-60'; // Even bigger and consistent
          
          return (
            <motion.button
              key={planet.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20"
              style={{ 
                left: `${planet.position.x}%`, 
                top: `${planet.position.y}%` 
              }}
              onClick={() => {
                if (!isTransitioning) {
                  setCurrentSlideIndex(2 + index); // Jump to specific planet slide
                }
              }}
              disabled={isTransitioning}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.15, type: "spring", bounce: 0.3 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Planet with enhanced ring */}
              <div className="relative">
                {/* Enhanced ring system for galaxy map - UNIQUE PER PLANET */}
                <div className="absolute inset-0 z-0 flex items-center justify-center">
                  {planet.ringStyle === 'double' && (
                    <>
                      {/* Outer ring */}
                      <motion.div
                        className="absolute"
                        style={{
                          width: '340px',
                          height: '95px',
                          transform: 'rotateX(75deg)',
                          borderRadius: '50%',
                          background: planet.color.includes('red-800') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.4) 20%, rgba(185, 28, 28, 0.7) 50%, rgba(153, 27, 27, 0.4) 80%, transparent 100%)'
                            : planet.color.includes('red-400') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.4) 20%, rgba(239, 68, 68, 0.7) 50%, rgba(248, 113, 113, 0.4) 80%, transparent 100%)'
                            : planet.color.includes('orange') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.4) 20%, rgba(251, 146, 60, 0.7) 50%, rgba(234, 88, 12, 0.4) 80%, transparent 100%)'
                            : planet.color.includes('yellow') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.4) 20%, rgba(251, 191, 36, 0.7) 50%, rgba(217, 119, 6, 0.4) 80%, transparent 100%)'
                            : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.4) 20%, rgba(236, 72, 153, 0.7) 50%, rgba(220, 38, 127, 0.4) 80%, transparent 100%)',
                          border: planet.color.includes('red-800') ? '3px solid rgba(185, 28, 28, 0.6)'
                                 : planet.color.includes('red-400') ? '3px solid rgba(239, 68, 68, 0.6)'
                                 : planet.color.includes('orange') ? '3px solid rgba(251, 146, 60, 0.6)'
                                 : planet.color.includes('yellow') ? '3px solid rgba(251, 191, 36, 0.6)'
                                 : '3px solid rgba(236, 72, 153, 0.6)',
                          boxShadow: planet.color.includes('red-800') ? '0 0 30px rgba(185, 28, 28, 0.4)'
                                    : planet.color.includes('red-400') ? '0 0 30px rgba(239, 68, 68, 0.4)'
                                    : planet.color.includes('orange') ? '0 0 30px rgba(251, 146, 60, 0.4)'
                                    : planet.color.includes('yellow') ? '0 0 30px rgba(251, 191, 36, 0.4)'
                                    : '0 0 30px rgba(236, 72, 153, 0.4)'
                        }}
                        animate={{ rotateZ: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      />
                      {/* Inner ring */}
                      <motion.div
                        className="absolute"
                        style={{
                          width: '280px',
                          height: '80px',
                          transform: 'rotateX(75deg)',
                          borderRadius: '50%',
                          background: planet.color.includes('red-800') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.5) 20%, rgba(185, 28, 28, 0.8) 50%, rgba(153, 27, 27, 0.5) 80%, transparent 100%)'
                            : planet.color.includes('red-400') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.5) 20%, rgba(239, 68, 68, 0.8) 50%, rgba(248, 113, 113, 0.5) 80%, transparent 100%)'
                            : planet.color.includes('orange') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.5) 20%, rgba(251, 146, 60, 0.8) 50%, rgba(234, 88, 12, 0.5) 80%, transparent 100%)'
                            : planet.color.includes('yellow') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.5) 20%, rgba(251, 191, 36, 0.8) 50%, rgba(217, 119, 6, 0.5) 80%, transparent 100%)'
                            : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.5) 20%, rgba(236, 72, 153, 0.8) 50%, rgba(220, 38, 127, 0.5) 80%, transparent 100%)',
                          border: planet.color.includes('red-800') ? '2px solid rgba(185, 28, 28, 0.7)'
                                 : planet.color.includes('red-400') ? '2px solid rgba(239, 68, 68, 0.7)'
                                 : planet.color.includes('orange') ? '2px solid rgba(251, 146, 60, 0.7)'
                                 : planet.color.includes('yellow') ? '2px solid rgba(251, 191, 36, 0.7)'
                                 : '2px solid rgba(236, 72, 153, 0.7)',
                        }}
                        animate={{ rotateZ: -360 }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      />
                    </>
                  )}
                  
                  {planet.ringStyle === 'thin' && (
                    <motion.div
                      className="absolute"
                      style={{
                        width: '320px',
                        height: '75px',
                        transform: 'rotateX(75deg)',
                        borderRadius: '50%',
                        background: planet.color.includes('red-800') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.5) 30%, rgba(185, 28, 28, 0.9) 50%, rgba(153, 27, 27, 0.5) 70%, transparent 100%)'
                          : planet.color.includes('red-400') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.5) 30%, rgba(239, 68, 68, 0.9) 50%, rgba(248, 113, 113, 0.5) 70%, transparent 100%)'
                          : planet.color.includes('orange') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.5) 30%, rgba(251, 146, 60, 0.9) 50%, rgba(234, 88, 12, 0.5) 70%, transparent 100%)'
                          : planet.color.includes('yellow') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.5) 30%, rgba(251, 191, 36, 0.9) 50%, rgba(217, 119, 6, 0.5) 70%, transparent 100%)'
                          : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.5) 30%, rgba(236, 72, 153, 0.9) 50%, rgba(220, 38, 127, 0.5) 70%, transparent 100%)',
                        border: planet.color.includes('red-800') ? '3px solid rgba(185, 28, 28, 0.8)'
                               : planet.color.includes('red-400') ? '3px solid rgba(239, 68, 68, 0.8)'
                               : planet.color.includes('orange') ? '3px solid rgba(251, 146, 60, 0.8)'
                               : planet.color.includes('yellow') ? '3px solid rgba(251, 191, 36, 0.8)'
                               : '3px solid rgba(236, 72, 153, 0.8)',
                        boxShadow: planet.color.includes('red-800') ? '0 0 25px rgba(185, 28, 28, 0.5)'
                                  : planet.color.includes('red-400') ? '0 0 25px rgba(239, 68, 68, 0.5)'
                                  : planet.color.includes('orange') ? '0 0 25px rgba(251, 146, 60, 0.5)'
                                  : planet.color.includes('yellow') ? '0 0 25px rgba(251, 191, 36, 0.5)'
                                  : '0 0 25px rgba(236, 72, 153, 0.5)'
                      }}
                      animate={{ rotateZ: 360 }}
                      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                  
                  {planet.ringStyle === 'thick' && (
                    <motion.div
                      className="absolute"
                      style={{
                        width: '330px',
                        height: '100px',
                        transform: 'rotateX(75deg)',
                        borderRadius: '50%',
                        background: planet.color.includes('red-800') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.5) 15%, rgba(185, 28, 28, 0.9) 50%, rgba(153, 27, 27, 0.5) 85%, transparent 100%)'
                          : planet.color.includes('red-400') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.5) 15%, rgba(239, 68, 68, 0.9) 50%, rgba(248, 113, 113, 0.5) 85%, transparent 100%)'
                          : planet.color.includes('orange') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.5) 15%, rgba(251, 146, 60, 0.9) 50%, rgba(234, 88, 12, 0.5) 85%, transparent 100%)'
                          : planet.color.includes('yellow') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.5) 15%, rgba(251, 191, 36, 0.9) 50%, rgba(217, 119, 6, 0.5) 85%, transparent 100%)'
                          : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.5) 15%, rgba(236, 72, 153, 0.9) 50%, rgba(220, 38, 127, 0.5) 85%, transparent 100%)',
                        border: planet.color.includes('red-800') ? '4px solid rgba(185, 28, 28, 0.6)'
                               : planet.color.includes('red-400') ? '4px solid rgba(239, 68, 68, 0.6)'
                               : planet.color.includes('orange') ? '4px solid rgba(251, 146, 60, 0.6)'
                               : planet.color.includes('yellow') ? '4px solid rgba(251, 191, 36, 0.6)'
                               : '4px solid rgba(236, 72, 153, 0.6)',
                        boxShadow: planet.color.includes('red-800') ? '0 0 35px rgba(185, 28, 28, 0.7), inset 0 0 25px rgba(185, 28, 28, 0.4)'
                                  : planet.color.includes('red-400') ? '0 0 35px rgba(239, 68, 68, 0.7), inset 0 0 25px rgba(239, 68, 68, 0.4)'
                                  : planet.color.includes('orange') ? '0 0 35px rgba(251, 146, 60, 0.7), inset 0 0 25px rgba(251, 146, 60, 0.4)'
                                  : planet.color.includes('yellow') ? '0 0 35px rgba(251, 191, 36, 0.7), inset 0 0 25px rgba(251, 191, 36, 0.4)'
                                  : '0 0 35px rgba(236, 72, 153, 0.7), inset 0 0 25px rgba(236, 72, 153, 0.4)'
                      }}
                      animate={{ rotateZ: 360 }}
                      transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                  
                  {planet.ringStyle === 'triple' && (
                    <>
                      {[0, 1, 2].map((ringIndex) => {
                        const getRingColor = (opacity: number) => {
                          if (planet.color.includes('red-800')) return `rgba(185, 28, 28, ${opacity})`;
                          if (planet.color.includes('red-400')) return `rgba(239, 68, 68, ${opacity})`;
                          if (planet.color.includes('orange')) return `rgba(251, 146, 60, ${opacity})`;
                          if (planet.color.includes('yellow')) return `rgba(251, 191, 36, ${opacity})`;
                          return `rgba(236, 72, 153, ${opacity})`;
                        };

                        return (
                          <motion.div
                            key={ringIndex}
                            className="absolute"
                            style={{
                              width: `${370 - ringIndex * 45}px`,
                              height: `${90 - ringIndex * 18}px`,
                              transform: 'rotateX(75deg)',
                              borderRadius: '50%',
                              background: `linear-gradient(to right, transparent 0%, ${getRingColor(0.3 + ringIndex * 0.1)} 20%, ${getRingColor(0.5 + ringIndex * 0.2)} 50%, ${getRingColor(0.3 + ringIndex * 0.1)} 80%, transparent 100%)`,
                              border: `${2 + ringIndex}px solid ${getRingColor(0.4 + ringIndex * 0.2)}`,
                              boxShadow: `0 0 ${20 + ringIndex * 5}px ${getRingColor(0.3 + ringIndex * 0.1)}`
                            }}
                            animate={{ rotateZ: ringIndex % 2 === 0 ? 360 : -360 }}
                            transition={{ duration: 18 + ringIndex * 3, repeat: Infinity, ease: "linear" }}
                          />
                        );
                      })}
                    </>
                  )}
                  
                  {planet.ringStyle === 'wide' && (
                    <motion.div
                      className="absolute"
                      style={{
                        width: '420px',
                        height: '115px',
                        transform: 'rotateX(75deg)',
                        borderRadius: '50%',
                        background: planet.color.includes('red-800') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.4) 10%, rgba(185, 28, 28, 0.8) 50%, rgba(153, 27, 27, 0.4) 90%, transparent 100%)'
                          : planet.color.includes('red-400') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.4) 10%, rgba(239, 68, 68, 0.8) 50%, rgba(248, 113, 113, 0.4) 90%, transparent 100%)'
                          : planet.color.includes('orange') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.4) 10%, rgba(251, 146, 60, 0.8) 50%, rgba(234, 88, 12, 0.4) 90%, transparent 100%)'
                          : planet.color.includes('yellow') 
                          ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.4) 10%, rgba(251, 191, 36, 0.8) 50%, rgba(217, 119, 6, 0.4) 90%, transparent 100%)'
                          : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.4) 10%, rgba(236, 72, 153, 0.8) 50%, rgba(220, 38, 127, 0.4) 90%, transparent 100%)',
                        border: planet.color.includes('red-800') ? '3px solid rgba(185, 28, 28, 0.5)'
                               : planet.color.includes('red-400') ? '3px solid rgba(239, 68, 68, 0.5)'
                               : planet.color.includes('orange') ? '3px solid rgba(251, 146, 60, 0.5)'
                               : planet.color.includes('yellow') ? '3px solid rgba(251, 191, 36, 0.5)'
                               : '3px solid rgba(236, 72, 153, 0.5)',
                        filter: 'blur(0.3px)',
                        boxShadow: planet.color.includes('red-800') ? '0 0 40px rgba(185, 28, 28, 0.8)'
                                  : planet.color.includes('red-400') ? '0 0 40px rgba(239, 68, 68, 0.8)'
                                  : planet.color.includes('orange') ? '0 0 40px rgba(251, 146, 60, 0.8)'
                                  : planet.color.includes('yellow') ? '0 0 40px rgba(251, 191, 36, 0.8)'
                                  : '0 0 40px rgba(236, 72, 153, 0.8)'
                      }}
                      animate={{ rotateZ: -360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                </div>
                
                {/* Planet surface - PERFECTLY CIRCULAR */}
                <div className={`relative ${planetSize} rounded-full bg-gradient-to-br ${planet.color} border-4 border-white/50 flex items-center justify-center shadow-2xl`}>
                  {/* Enhanced atmospheric effects */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-white/15 to-white/30" />
                  <div className="absolute inset-0 rounded-full bg-gradient-radial from-transparent via-transparent to-black/10" />
                  
                  {/* Planet name with better styling */}
                  <span className="relative text-base font-bold text-white text-center px-3 leading-tight z-10" style={{
                    textShadow: '3px 3px 6px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.8)',
                    fontSize: '0.9rem'
                  }}>
                    {planet.name}
                  </span>
                  
                  {/* Subtle planet glow */}
                  <div 
                    className="absolute inset-0 rounded-full opacity-20 blur-sm"
                    style={{
                      background: `radial-gradient(circle, ${planet.color.includes('red') ? 'rgba(239, 68, 68, 0.3)' : planet.color.includes('yellow') ? 'rgba(251, 191, 36, 0.3)' : planet.color.includes('orange') ? 'rgba(251, 146, 60, 0.3)' : 'rgba(147, 197, 253, 0.3)'} 0%, transparent 70%)`
                    }}
                  />
                </div>
              </div>
            </motion.button>
          );
        })}

        {/* Navigation arrows */}
        <motion.button
          className="absolute left-8 top-1/2 transform -translate-y-1/2 z-50 p-4 bg-black/60 backdrop-blur-lg rounded-full border border-orange-500/30 text-white hover:bg-orange-500/20 transition-colors"
          onClick={goToPrevSlide}
          disabled={isTransitioning}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <ChevronLeft className="w-8 h-8" />
        </motion.button>

        <motion.button
          className="absolute right-8 top-1/2 transform -translate-y-1/2 z-50 p-4 bg-black/60 backdrop-blur-lg rounded-full border border-orange-500/30 text-white hover:bg-orange-500/20 transition-colors"
          onClick={goToNextSlide}
          disabled={isTransitioning || currentSlideIndex >= totalSlides - 1}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <ChevronRight className="w-8 h-8" />
        </motion.button>

      </div>
    );
  }

  // Planet Slide (Slides 2+)
  if (currentSlide.type === 'planet' && currentSlide.planet) {
    const planet = currentSlide.planet;
    
    return (
      <div className="relative w-full h-screen bg-black overflow-hidden">
        {/* Animated background transition */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black"
          initial={{ x: rocketDirection === 'right' ? '100%' : '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: rocketDirection === 'right' ? '-100%' : '100%' }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        
        {/* Stars background with sliding effect */}
        <motion.div 
          className="absolute inset-0"
          initial={{ x: rocketDirection === 'right' ? '100%' : '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: rocketDirection === 'right' ? '-100%' : '100%' }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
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
        </motion.div>

        {/* Floating astronaut with sliding effect */}
        <motion.div
          initial={{ x: rocketDirection === 'right' ? '100%' : '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: rocketDirection === 'right' ? '-100%' : '100%' }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <FloatingAstronaut inView={true} />
        </motion.div>

        {/* Bigger Planet moved slightly left from right side */}
        <motion.div
          className="absolute top-16 right-24 z-40"
          initial={{ x: rocketDirection === 'right' ? '100%' : '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: rocketDirection === 'right' ? '-100%' : '100%' }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <div className="relative w-48 h-48">
            {/* Planet ring system based on planet type - MUCH BIGGER */}
            <div className="absolute inset-0 z-0 flex items-center justify-center">
              {planet.ringStyle === 'double' && (
                <>
                  {/* Outer ring */}
                  <motion.div
                    className="absolute"
                    style={{
                      width: '320px',
                      height: '90px',
                      transform: 'rotateX(75deg)',
                      borderRadius: '50%',
                      background: planet.color.includes('red-800') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.4) 20%, rgba(185, 28, 28, 0.7) 50%, rgba(153, 27, 27, 0.4) 80%, transparent 100%)'
                        : planet.color.includes('red-400') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.4) 20%, rgba(239, 68, 68, 0.7) 50%, rgba(248, 113, 113, 0.4) 80%, transparent 100%)'
                        : planet.color.includes('orange') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.4) 20%, rgba(251, 146, 60, 0.7) 50%, rgba(234, 88, 12, 0.4) 80%, transparent 100%)'
                        : planet.color.includes('yellow') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.4) 20%, rgba(251, 191, 36, 0.7) 50%, rgba(217, 119, 6, 0.4) 80%, transparent 100%)'
                        : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.4) 20%, rgba(236, 72, 153, 0.7) 50%, rgba(220, 38, 127, 0.4) 80%, transparent 100%)',
                      border: planet.color.includes('red-800') ? '3px solid rgba(185, 28, 28, 0.6)'
                             : planet.color.includes('red-400') ? '3px solid rgba(239, 68, 68, 0.6)'
                             : planet.color.includes('orange') ? '3px solid rgba(251, 146, 60, 0.6)'
                             : planet.color.includes('yellow') ? '3px solid rgba(251, 191, 36, 0.6)'
                             : '3px solid rgba(236, 72, 153, 0.6)',
                      boxShadow: planet.color.includes('red-800') ? '0 0 30px rgba(185, 28, 28, 0.4)'
                                : planet.color.includes('red-400') ? '0 0 30px rgba(239, 68, 68, 0.4)'
                                : planet.color.includes('orange') ? '0 0 30px rgba(251, 146, 60, 0.4)'
                                : planet.color.includes('yellow') ? '0 0 30px rgba(251, 191, 36, 0.4)'
                                : '0 0 30px rgba(236, 72, 153, 0.4)'
                    }}
                    animate={{ rotateZ: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                  {/* Inner ring */}
                  <motion.div
                    className="absolute"
                    style={{
                      width: '260px',
                      height: '75px',
                      transform: 'rotateX(75deg)',
                      borderRadius: '50%',
                      background: planet.color.includes('red-800') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.5) 20%, rgba(185, 28, 28, 0.8) 50%, rgba(153, 27, 27, 0.5) 80%, transparent 100%)'
                        : planet.color.includes('red-400') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.5) 20%, rgba(239, 68, 68, 0.8) 50%, rgba(248, 113, 113, 0.5) 80%, transparent 100%)'
                        : planet.color.includes('orange') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.5) 20%, rgba(251, 146, 60, 0.8) 50%, rgba(234, 88, 12, 0.5) 80%, transparent 100%)'
                        : planet.color.includes('yellow') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.5) 20%, rgba(251, 191, 36, 0.8) 50%, rgba(217, 119, 6, 0.5) 80%, transparent 100%)'
                        : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.5) 20%, rgba(236, 72, 153, 0.8) 50%, rgba(220, 38, 127, 0.5) 80%, transparent 100%)',
                      border: planet.color.includes('red-800') ? '2px solid rgba(185, 28, 28, 0.7)'
                             : planet.color.includes('red-400') ? '2px solid rgba(239, 68, 68, 0.7)'
                             : planet.color.includes('orange') ? '2px solid rgba(251, 146, 60, 0.7)'
                             : planet.color.includes('yellow') ? '2px solid rgba(251, 191, 36, 0.7)'
                             : '2px solid rgba(236, 72, 153, 0.7)',
                    }}
                    animate={{ rotateZ: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  />
                </>
              )}
              
              {planet.ringStyle === 'thin' && (
                <motion.div
                  className="absolute"
                  style={{
                    width: '300px',
                    height: '70px',
                    transform: 'rotateX(75deg)',
                    borderRadius: '50%',
                    background: planet.color.includes('red-800') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.5) 30%, rgba(185, 28, 28, 0.9) 50%, rgba(153, 27, 27, 0.5) 70%, transparent 100%)'
                      : planet.color.includes('red-400') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.5) 30%, rgba(239, 68, 68, 0.9) 50%, rgba(248, 113, 113, 0.5) 70%, transparent 100%)'
                      : planet.color.includes('orange') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.5) 30%, rgba(251, 146, 60, 0.9) 50%, rgba(234, 88, 12, 0.5) 70%, transparent 100%)'
                      : planet.color.includes('yellow') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.5) 30%, rgba(251, 191, 36, 0.9) 50%, rgba(217, 119, 6, 0.5) 70%, transparent 100%)'
                      : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.5) 30%, rgba(236, 72, 153, 0.9) 50%, rgba(220, 38, 127, 0.5) 70%, transparent 100%)',
                    border: planet.color.includes('red-800') ? '3px solid rgba(185, 28, 28, 0.8)'
                           : planet.color.includes('red-400') ? '3px solid rgba(239, 68, 68, 0.8)'
                           : planet.color.includes('orange') ? '3px solid rgba(251, 146, 60, 0.8)'
                           : planet.color.includes('yellow') ? '3px solid rgba(251, 191, 36, 0.8)'
                           : '3px solid rgba(236, 72, 153, 0.8)',
                    boxShadow: planet.color.includes('red-800') ? '0 0 25px rgba(185, 28, 28, 0.5)'
                              : planet.color.includes('red-400') ? '0 0 25px rgba(239, 68, 68, 0.5)'
                              : planet.color.includes('orange') ? '0 0 25px rgba(251, 146, 60, 0.5)'
                              : planet.color.includes('yellow') ? '0 0 25px rgba(251, 191, 36, 0.5)'
                              : '0 0 25px rgba(236, 72, 153, 0.5)'
                  }}
                  animate={{ rotateZ: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                />
              )}
              
              {planet.ringStyle === 'thick' && (
                <motion.div
                  className="absolute"
                  style={{
                    width: '310px',
                    height: '95px',
                    transform: 'rotateX(75deg)',
                    borderRadius: '50%',
                    background: planet.color.includes('red-800') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.5) 15%, rgba(185, 28, 28, 0.9) 50%, rgba(153, 27, 27, 0.5) 85%, transparent 100%)'
                      : planet.color.includes('red-400') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.5) 15%, rgba(239, 68, 68, 0.9) 50%, rgba(248, 113, 113, 0.5) 85%, transparent 100%)'
                      : planet.color.includes('orange') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.5) 15%, rgba(251, 146, 60, 0.9) 50%, rgba(234, 88, 12, 0.5) 85%, transparent 100%)'
                      : planet.color.includes('yellow') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.5) 15%, rgba(251, 191, 36, 0.9) 50%, rgba(217, 119, 6, 0.5) 85%, transparent 100%)'
                      : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.5) 15%, rgba(236, 72, 153, 0.9) 50%, rgba(220, 38, 127, 0.5) 85%, transparent 100%)',
                    border: planet.color.includes('red-800') ? '4px solid rgba(185, 28, 28, 0.6)'
                           : planet.color.includes('red-400') ? '4px solid rgba(239, 68, 68, 0.6)'
                           : planet.color.includes('orange') ? '4px solid rgba(251, 146, 60, 0.6)'
                           : planet.color.includes('yellow') ? '4px solid rgba(251, 191, 36, 0.6)'
                           : '4px solid rgba(236, 72, 153, 0.6)',
                    boxShadow: planet.color.includes('red-800') ? '0 0 35px rgba(185, 28, 28, 0.7), inset 0 0 25px rgba(185, 28, 28, 0.4)'
                              : planet.color.includes('red-400') ? '0 0 35px rgba(239, 68, 68, 0.7), inset 0 0 25px rgba(239, 68, 68, 0.4)'
                              : planet.color.includes('orange') ? '0 0 35px rgba(251, 146, 60, 0.7), inset 0 0 25px rgba(251, 146, 60, 0.4)'
                              : planet.color.includes('yellow') ? '0 0 35px rgba(251, 191, 36, 0.7), inset 0 0 25px rgba(251, 191, 36, 0.4)'
                              : '0 0 35px rgba(236, 72, 153, 0.7), inset 0 0 25px rgba(236, 72, 153, 0.4)'
                  }}
                  animate={{ rotateZ: 360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                />
              )}
              
              {planet.ringStyle === 'triple' && (
                <>
                  {[0, 1, 2].map((ringIndex) => {
                    const getRingColor = (opacity: number) => {
                      if (planet.color.includes('red-800')) return `rgba(185, 28, 28, ${opacity})`;
                      if (planet.color.includes('red-400')) return `rgba(239, 68, 68, ${opacity})`;
                      if (planet.color.includes('orange')) return `rgba(251, 146, 60, ${opacity})`;
                      if (planet.color.includes('yellow')) return `rgba(251, 191, 36, ${opacity})`;
                      return `rgba(236, 72, 153, ${opacity})`;
                    };

                    return (
                      <motion.div
                        key={ringIndex}
                        className="absolute"
                        style={{
                          width: `${350 - ringIndex * 45}px`,
                          height: `${85 - ringIndex * 18}px`,
                          transform: 'rotateX(75deg)',
                          borderRadius: '50%',
                          background: `linear-gradient(to right, transparent 0%, ${getRingColor(0.3 + ringIndex * 0.1)} 20%, ${getRingColor(0.5 + ringIndex * 0.2)} 50%, ${getRingColor(0.3 + ringIndex * 0.1)} 80%, transparent 100%)`,
                          border: `${2 + ringIndex}px solid ${getRingColor(0.4 + ringIndex * 0.2)}`,
                          boxShadow: `0 0 ${20 + ringIndex * 5}px ${getRingColor(0.3 + ringIndex * 0.1)}`
                        }}
                        animate={{ rotateZ: ringIndex % 2 === 0 ? 360 : -360 }}
                        transition={{ duration: 18 + ringIndex * 3, repeat: Infinity, ease: "linear" }}
                      />
                    );
                  })}
                </>
              )}
              
              {planet.ringStyle === 'wide' && (
                <motion.div
                  className="absolute"
                  style={{
                    width: '380px',
                    height: '110px',
                    transform: 'rotateX(75deg)',
                    borderRadius: '50%',
                    background: planet.color.includes('red-800') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.4) 10%, rgba(185, 28, 28, 0.8) 50%, rgba(153, 27, 27, 0.4) 90%, transparent 100%)'
                      : planet.color.includes('red-400') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.4) 10%, rgba(239, 68, 68, 0.8) 50%, rgba(248, 113, 113, 0.4) 90%, transparent 100%)'
                      : planet.color.includes('orange') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.4) 10%, rgba(251, 146, 60, 0.8) 50%, rgba(234, 88, 12, 0.4) 90%, transparent 100%)'
                      : planet.color.includes('yellow') 
                      ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.4) 10%, rgba(251, 191, 36, 0.8) 50%, rgba(217, 119, 6, 0.4) 90%, transparent 100%)'
                      : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.4) 10%, rgba(236, 72, 153, 0.8) 50%, rgba(220, 38, 127, 0.4) 90%, transparent 100%)',
                    border: planet.color.includes('red-800') ? '3px solid rgba(185, 28, 28, 0.5)'
                           : planet.color.includes('red-400') ? '3px solid rgba(239, 68, 68, 0.5)'
                           : planet.color.includes('orange') ? '3px solid rgba(251, 146, 60, 0.5)'
                           : planet.color.includes('yellow') ? '3px solid rgba(251, 191, 36, 0.5)'
                           : '3px solid rgba(236, 72, 153, 0.5)',
                    filter: 'blur(0.3px)',
                    boxShadow: planet.color.includes('red-800') ? '0 0 40px rgba(185, 28, 28, 0.8)'
                              : planet.color.includes('red-400') ? '0 0 40px rgba(239, 68, 68, 0.8)'
                              : planet.color.includes('orange') ? '0 0 40px rgba(251, 146, 60, 0.8)'
                              : planet.color.includes('yellow') ? '0 0 40px rgba(251, 191, 36, 0.8)'
                              : '0 0 40px rgba(236, 72, 153, 0.8)'
                  }}
                  animate={{ rotateZ: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                />
              )}
            </div>
            
            {/* Planet surface */}
            <div className={`relative w-48 h-48 rounded-full bg-gradient-to-br ${planet.color} border-4 border-white/40 flex items-center justify-center shadow-2xl`}>
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-white/15 to-white/25" />
              <div className="absolute inset-0 rounded-full bg-gradient-radial from-transparent via-transparent to-black/20" />
              <span className="relative text-lg font-bold text-white text-center px-3 z-10" style={{
                textShadow: '3px 3px 6px rgba(0,0,0,0.9)',
                lineHeight: '1.3'
              }}>
                {planet.name}
              </span>
            </div>
          </div>
        </motion.div>

        {/* 3D Gold Rocket positioned on the planet */}
        <motion.div
          className="absolute z-50 pointer-events-none"
          animate={{
            left: `${rocketPosition.x}%`,
            top: `${rocketPosition.y}%`,
            opacity: rocketVisible ? 1 : 0,
          }}
          transition={{
            left: {
              duration: rocketTransitionState === 'exiting' ? 1.4 : 
                       rocketTransitionState === 'entering' ? 1.2 : 0.5,
              ease: rocketTransitionState === 'exiting' ? "easeIn" :
                    rocketTransitionState === 'entering' ? "easeOut" : "easeInOut"
            },
            top: {
              duration: rocketTransitionState === 'exiting' ? 1.4 : 
                       rocketTransitionState === 'entering' ? 1.2 : 0.5,
              ease: "easeInOut"
            },
            opacity: {
              duration: 0.3,
              ease: "easeInOut"
            }
          }}
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <div className="relative">
            <motion.div
              animate={rocketTransitionState === 'exiting' || rocketTransitionState === 'entering' ? {
                scale: 1.8,
                y: 0,
              } : rocketTransitionState === 'idle' ? { 
                rotate: [0, 3, -3, 0],
                scale: 1.0,
                y: [0, -2, 0, 2, 0]
              } : {}}
              transition={rocketTransitionState === 'exiting' || rocketTransitionState === 'entering' ? {
                scale: { duration: 0.5, ease: "easeOut" },
                y: { duration: 0.5 }
              } : {
                rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 0.6 },
                y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              {/* 3D Rocket with multiple layers for depth */}
              <div className="relative">
                {/* Shadow layer (darkest, back) */}
                <div className={`absolute ${rocketTransitionState === 'exiting' || rocketTransitionState === 'entering' ? 'w-24 h-24' : 'w-16 h-16'} transform translate-x-1 translate-y-1`}>
                  <Rocket 
                    className="w-full h-full text-yellow-900 opacity-40" 
                    fill="currentColor" 
                  />
                </div>
                
                {/* Main body layer (gold gradient) */}
                <div className={`relative ${rocketTransitionState === 'exiting' || rocketTransitionState === 'entering' ? 'w-24 h-24' : 'w-16 h-16'}`}>
                  <Rocket 
                    className="w-full h-full transition-all duration-300" 
                    fill="url(#goldGradient)"
                    style={{
                      filter: rocketTransitionState === 'exiting' || rocketTransitionState === 'entering'
                        ? 'drop-shadow(0 0 35px rgba(255,215,0,1)) drop-shadow(0 0 70px rgba(255,165,0,0.9)) drop-shadow(0 0 100px rgba(255,140,0,0.7)) drop-shadow(0 0 140px rgba(255,69,0,0.5))'
                        : 'drop-shadow(0 0 12px rgba(255,215,0,0.7)) drop-shadow(0 0 24px rgba(255,165,0,0.5))'
                    }}
                  />
                </div>
                
                {/* Highlight layer (lightest, front) */}
                <div className={`absolute top-0 left-0 ${rocketTransitionState === 'exiting' || rocketTransitionState === 'entering' ? 'w-24 h-24' : 'w-16 h-16'} transform -translate-x-0.5 -translate-y-0.5 opacity-60`}>
                  <Rocket 
                    className="w-full h-full text-yellow-200" 
                    fill="currentColor" 
                  />
                </div>
                
                {/* Metallic shine effect */}
                <motion.div
                  className={`absolute top-1 left-2 ${rocketTransitionState === 'exiting' || rocketTransitionState === 'entering' ? 'w-4 h-10' : 'w-2 h-6'} bg-gradient-to-b from-white to-transparent opacity-80 rounded-full blur-sm`}
                  animate={{
                    opacity: rocketTransitionState === 'exiting' || rocketTransitionState === 'entering' ? [0.8, 1, 0.8] : [0.6, 0.9, 0.6],
                  }}
                  transition={{
                    duration: rocketTransitionState === 'exiting' || rocketTransitionState === 'entering' ? 0.3 : 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>

              {/* Enhanced SVG gradient definitions */}
              <svg className="absolute w-0 h-0">
                <defs>
                  <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#ffd700', stopOpacity: 1}} />
                    <stop offset="25%" style={{stopColor: '#ffed4e', stopOpacity: 1}} />
                    <stop offset="50%" style={{stopColor: '#fbbf24', stopOpacity: 1}} />
                    <stop offset="75%" style={{stopColor: '#d97706', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#92400e', stopOpacity: 1}} />
                  </linearGradient>
                  <radialGradient id="engineGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" style={{stopColor: '#fbbf24', stopOpacity: 1}} />
                    <stop offset="50%" style={{stopColor: '#f59e0b', stopOpacity: 0.8}} />
                    <stop offset="100%" style={{stopColor: '#d97706', stopOpacity: 0}} />
                  </radialGradient>
                </defs>
              </svg>
            </motion.div>
            
            {/* Enhanced rocket trail during transitions */}
            {(rocketTransitionState === 'exiting' || rocketTransitionState === 'entering') && (
              <div className="absolute left-1/2 top-full transform -translate-x-1/2">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                      width: `${16 - i * 1}px`,
                      height: `${20 + i * 4}px`,
                      left: '50%',
                      top: `${i * 8}px`,
                      transform: rocketDirection === 'right' ? 'translateX(-50%)' : 'translateX(-50%) rotate(180deg)',
                      background: `linear-gradient(${rocketDirection === 'right' ? '180deg' : '0deg'}, 
                        rgba(255, 215, 0, ${1.0 - i * 0.06}) 0%, 
                        rgba(255, 165, 0, ${0.8 - i * 0.05}) 25%, 
                        rgba(255, 140, 0, ${0.6 - i * 0.04}) 50%, 
                        rgba(255, 69, 0, ${0.4 - i * 0.03}) 75%, 
                        rgba(220, 38, 127, ${0.2 - i * 0.02}) 90%, 
                        transparent 100%)`
                    }}
                    animate={{
                      opacity: [1.0, 0.3, 1.0],
                      scaleY: [1, 2, 1],
                      scaleX: [0.6, 1.8, 0.6]
                    }}
                    transition={{
                      duration: 0.12,
                      repeat: Infinity,
                      delay: i * 0.025,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
            )}
            
            {/* Engine glow effect */}
            {(rocketTransitionState === 'exiting' || rocketTransitionState === 'entering') && (
              <motion.div
                className={`absolute ${rocketDirection === 'right' ? '-bottom-3' : '-top-3'} left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full opacity-80 blur-lg`}
                style={{
                  background: 'radial-gradient(circle, rgba(255,215,0,1) 0%, rgba(255,165,0,0.8) 30%, rgba(255,69,0,0.6) 60%, rgba(220,38,127,0.4) 80%, transparent 100%)'
                }}
                animate={{
                  scale: [1, 2, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{
                  duration: 0.25,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            )}
          </div>
        </motion.div>

        {/* Planet info modal - main content area */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center p-8 z-30"
          initial={{ opacity: 0, x: rocketDirection === 'right' ? '100%' : '-100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: rocketDirection === 'right' ? '-100%' : '100%' }}
          transition={{ duration: 1.5, delay: isTransitioning ? 2.2 : 0, ease: "easeInOut" }}
        >
          <div className={`w-full max-w-4xl p-12 bg-gradient-to-br ${planet.color}/20 backdrop-blur-xl rounded-3xl border border-orange-500/30 text-white shadow-2xl`}>
            <div className="text-center mb-8">
              <motion.h2
                className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {planet.content.title}
              </motion.h2>
              <motion.p
                className="text-2xl text-orange-200 font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {planet.content.subtitle}
              </motion.p>
            </div>
            
            <motion.div
              className="grid grid-cols-1 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {planet.content.details.map((detail, idx) => (
                <motion.div
                  key={idx}
                  className="p-6 bg-black/30 rounded-xl border border-white/10 hover:bg-black/40 transition-colors"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + idx * 0.15 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <p className="text-xl font-medium leading-relaxed">{detail}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Back to Galaxy Map Button */}
        <motion.button
          className="absolute top-8 left-8 z-50 p-4 bg-black/60 backdrop-blur-lg rounded-full border border-orange-500/30 text-white hover:bg-orange-500/20 transition-colors group"
          onClick={() => setCurrentSlideIndex(1)} // Go back to galaxy map
          disabled={isTransitioning}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft className="w-8 h-8 group-hover:transform group-hover:-translate-x-1 transition-transform" />
        </motion.button>
      </div>
    );
  }

  // Fallback
  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      <div className="text-white text-2xl">
        Loading...
      </div>
    </div>
  );
}