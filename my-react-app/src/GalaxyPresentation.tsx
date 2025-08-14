import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Code2, Brain, Target, Globe, ChevronLeft, ChevronRight, User } from "lucide-react";
import astronautImage from "./images/astronaut.png";
import transactionFilterVideo from "./images/transactions_filter copy.mp4";
import finalDeclineFixVideo from "./images/final_decline_fix copy.mp4";
import hackathonVideo from "./images/hackathon.mp4";
import blackCard from "./images/black-card.png";
import orangeCard from "./images/orange-card.png";
import pinkCard from "./images/pink-card.png";
import silverCard from "./images/silver-card.png";
import blueCard from "./images/blue-card.png"; 

interface Planet {
  id: string;
  name: string;
  position: { x: number; y: number };
  icon: any;
  color: string;
  size: string;
  ringStyle: string;
  image: string;
  content: {
    title: string;
    subtitle: string;
    details: string[];
  };
}

const planets: Planet[] = [
  {
    id: "launch",
    name: "Smoke Test Station",
    position: { x: 12, y: 28 },
    icon: Rocket,
    color: "from-red-800 to-red-600",
    size: "large",
    ringStyle: "double",
    image: "placeholderImage",
    content: {
      title: "Smoke Testing",
      subtitle: "Where Quality Assurance Meets the Stars",
      details: [
        "Wrote and merged 10 mobile smoke tests for critical credit card flows.",
        "Built tests for payments, authorized users, changing PINs, and more.",
        "First time with mobile dev - loved watching the iOS simulator run my code.",
        "This experience sparked my interest in mobile development."
      ]
    }
  },
  {
    id: "codebase",
    name: "Auth Outpost",
    position: { x: 24, y: 66 },
    icon: Code2,
    color: "from-red-400 to-pink-500",
    size: "medium",
    ringStyle: "thin",
    image: "placeholderImage",
    content: {
      title: "Authorized User Bug Fix",
      subtitle: "Fixing Critical User Flow Issues",
      details: [
        "Fixed users getting stuck after declining auth user invites and broken close buttons.",
        "Navigated untouched code from a departed developer - solved it independently.",
        "Refactored outdated patterns and built comprehensive test coverage."
      ]
    }
  },
  {
    id: "impact",
    name: "Filter Forge",
    position: { x: 43, y: 43 },
    icon: Globe,
    color: "from-red-600 to-orange-500",
    size: "medium",
    ringStyle: "wide",
    image: "placeholderImage",
    content: {
      title: "Transaction Filter Component",
      subtitle: "Crafting the Perfect Mobile UI Experience",
      details: [
        "Built complete transaction filter UI from Figma designs - my first pixel-perfect implementation.",
        "Created separate versions for primary and authorized users with different functionality.",
        "Loved bringing mobile designs to life!"
      ]
    }
  },
  {
    id: "bugfixes",
    name: "Social Satellite",
    position: { x: 65, y: 18 },
    icon: Brain,
    color: "from-orange-600 to-orange-400",
    size: "small",
    ringStyle: "thick",
    image: "placeholderImage",
    content: {
      title: "Interpersonal Growth",
      subtitle: "Building Connections Across the Galaxy",
      details: [
        "Coffee chats with PMs and engineers taught me about different career paths.",
        "Shared my internship on Twitter - reached ~80k views on my first post!",
        "Built amazing relationships with fellow interns in my cohort.",
      ]
    }
  },
  {
    id: "knowledge",
    name: "Orbit of Extras",
    position: { x: 75, y: 64 },
    icon: Target,
    color: "from-yellow-500 to-orange-300",
    size: "large",
    ringStyle: "triple",
    image: "placeholderImage",
    content: {
      title: "Bonus Missions",
      subtitle: "Supporting the Team in Meaningful Ways",
      details: [
        "Designed UI for AAN tool to send targeted emails about card closures/rejections.",
        "Built new 'Bundles' component for onchain dApp in my first hackathon!",
        "Helped with social media content and starred in a Gemini TikTok video!"
      ]
    }
  }
];

// Slide types for different presentation screens
type SlideType = 'cover' | 'galaxy-map' | 'planet' | 'thank-you';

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
  const [rocketLaunched, setRocketLaunched] = useState(false);
  const [coverFadingOut, setCoverFadingOut] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<string>('');
  // REMOVED: All rocket state variables for movement

  // Helper function to get credit card image for each planet
  const getCardImage = (planetId: string) => {
    switch (planetId) {
      case 'launch': return blackCard;      // Smoke Test Station (red planet)
      case 'codebase': return pinkCard;     // Auth Outpost (pink planet)  
      case 'impact': return silverCard;     // Filter Forge (orange planet)
      case 'bugfixes': return orangeCard;   // Social Satellite (orange planet)
      case 'knowledge': return blueCard;    // Orbit of Extras (yellow planet)
      default: return blackCard;
    }
  };
  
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
    if (currentSlideIndex >= 2 && currentSlideIndex < 2 + planets.length) {
      return { type: 'planet', planet: planets[currentSlideIndex - 2], index: currentSlideIndex };
    }
    return { type: 'thank-you', index: currentSlideIndex };
  };

  const totalSlides = 3 + planets.length; // cover + galaxy-map + planets + thank-you

  // Rocket launch handler
  const handleRocketLaunch = () => {
    if (!isTransitioning && !rocketLaunched) {
      setIsTransitioning(true);
      setRocketLaunched(true);
    }
  };

  // Navigation functions
  const goToNextSlide = () => {
    if (isTransitioning || currentSlideIndex >= totalSlides - 1) return;
    
    // DISABLED: Rocket movement logic - commenting out for now
    /*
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
    */
    
    // Simplified slide change without rocket animation
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlideIndex(prev => prev + 1);
      setIsTransitioning(false);
    }, 100);
  };

  const goToPrevSlide = () => {
    if (isTransitioning || currentSlideIndex <= 0) return;
    
    // DISABLED: Rocket movement logic - commenting out for now
    /*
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
    */
    
    // Simplified slide change without rocket animation
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlideIndex(prev => prev - 1);
      setIsTransitioning(false);
    }, 100);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        goToNextSlide();
      } else if (event.key === 'ArrowLeft') {
        goToPrevSlide();
      } else if (event.key === 'Escape') {
        // If video modal is open, close it and stay on the current planet page
        if (isVideoModalOpen) {
          setIsVideoModalOpen(false);
        }
        // If on a planet detail page (slides 2+), go back to galaxy map (slide 1)
        else if (currentSlideIndex >= 2) {
          setCurrentSlideIndex(1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, isTransitioning, isVideoModalOpen]);

  const currentSlide = getCurrentSlide();

  // Cover Page (Slide 0)
  if (currentSlide.type === 'cover') {
    return (
      <motion.div 
        className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center"
        animate={{ 
          opacity: coverFadingOut ? 0 : 1 
        }}
        transition={{ 
          duration: 1, 
          ease: "easeInOut" 
        }}
      >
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

        {/* Flying gold rocket - only launches on button click */}
        {rocketLaunched && (
          <motion.div
            className="absolute z-40 pointer-events-none"
            initial={{ x: "-50vw", y: "5vh" }}
            animate={{ 
              x: "110vw",
              y: "-10vh"
            }}
            transition={{ 
              duration: 4,
              delay: 0.2,
              ease: "easeInOut"
            }}
            onAnimationComplete={() => {
              // Start smooth fade out of cover page
              setCoverFadingOut(true);
              
              // Transition to galaxy map after fade completes
              setTimeout(() => {
                setCurrentSlideIndex(1);
                setIsTransitioning(false);
                setCoverFadingOut(false);
                setRocketLaunched(false); // Reset for next time
              }, 1000);
            }}
          >
          <motion.div
            className="relative transform rotate-[15deg]"
          >
            <Rocket 
              className="w-48 h-48 drop-shadow-2xl" 
              fill="url(#goldGradient)"
              style={{
                filter: 'drop-shadow(0 0 20px rgba(255,215,0,0.8)) drop-shadow(0 0 40px rgba(255,165,0,0.6))'
              }}
            />
            
            {/* Gold rocket trail */}
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-full -rotate-45">
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-4 h-1.5 rounded-full"
                  style={{
                    left: `${-i * 10}px`,
                    top: `${i * 2}px`,
                    background: `linear-gradient(135deg, 
                      rgba(255, 215, 0, ${0.9 - i * 0.08}) 0%, 
                      rgba(255, 165, 0, ${0.7 - i * 0.06}) 40%, 
                      rgba(255, 140, 0, ${0.5 - i * 0.04}) 70%,
                      transparent 100%)`
                  }}
                  animate={{
                    scaleX: [1, 1.8, 1],
                    scaleY: [1, 1.3, 1],
                    opacity: [0.9, 0.3, 0.9]
                  }}
                  transition={{
                    duration: 0.12,
                    repeat: Infinity,
                    delay: i * 0.015,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>
            
            {/* Enhanced SVG gradient for gold rocket */}
            <svg className="absolute w-0 h-0">
              <defs>
                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: '#ffd700', stopOpacity: 1}} />
                  <stop offset="25%" style={{stopColor: '#ffed4e', stopOpacity: 1}} />
                  <stop offset="50%" style={{stopColor: '#fbbf24', stopOpacity: 1}} />
                  <stop offset="75%" style={{stopColor: '#d97706', stopOpacity: 1}} />
                  <stop offset="100%" style={{stopColor: '#92400e', stopOpacity: 1}} />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        </motion.div>
        )}

        {/* Cover content */}
        <motion.div
          className="text-center z-50 max-w-5xl px-8 mt-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.div
            className="text-center space-y-8 mb-16"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            {/* First line - Welcome aboard Bella's */}
            <motion.div 
              className="text-5xl font-semibold bg-gradient-to-r from-yellow-200 via-amber-300 to-orange-300 bg-clip-text text-transparent leading-relaxed"
              style={{ fontFamily: '"Nunito", "Inter", sans-serif' }}
              animate={{
                textShadow: [
                  "0 0 10px rgba(251, 191, 36, 0.3)",
                  "0 0 15px rgba(251, 191, 36, 0.4)",
                  "0 0 10px rgba(251, 191, 36, 0.3)"
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Welcome aboard
            </motion.div>
            
            {/* Second line - InternSHIP (emphasized) */}
            <motion.div 
              className="text-8xl font-black bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent leading-none tracking-wide"
              style={{ fontFamily: '"Nunito", "Inter", sans-serif' }}
            >
              Bella's InternSHIP
            </motion.div>
            
            {/* Third line - Final Presentation */}
            <motion.div 
              className="text-7xl font-light bg-gradient-to-r from-amber-100 via-yellow-200 to-orange-200 bg-clip-text text-transparent leading-relaxed tracking-widest mt-6"
              style={{ fontFamily: '"Nunito", "Inter", sans-serif' }}
              animate={{
                textShadow: [
                  "0 0 8px rgba(245, 158, 11, 0.2)",
                  "0 0 12px rgba(245, 158, 11, 0.3)",
                  "0 0 8px rgba(245, 158, 11, 0.2)"
                ]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Final Presentation
            </motion.div>
          </motion.div>
          
          <motion.button
            className="group relative px-24 py-8 bg-gradient-to-r from-orange-500 to-red-600 text-white text-3xl font-bold rounded-full border-2 border-yellow-400 shadow-lg shadow-orange-500/50 overflow-hidden mt-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 40px rgba(251, 191, 36, 0.9), 0 0 80px rgba(255, 165, 0, 0.6)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRocketLaunch}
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
            
            <span className="relative z-10 flex items-center gap-4">
              <Rocket className="w-7 h-7" />
              Launch Mission
            </span>
          </motion.button>
          
        </motion.div>
      </motion.div>
    );
  }

  // Galaxy Map View (Slide 1)
  if (currentSlide.type === 'galaxy-map') {
    return (
      <motion.div 
        className="relative w-full h-screen bg-black overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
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
          className="absolute inset-x-0 flex flex-col items-center z-40"
          style={{ top: 'calc(2.5rem + 1vh)' }}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-7xl font-extrabold mb-4 bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-500 bg-clip-text text-transparent">
            Galaxy Map
          </h1>
          <div className="flex items-center gap-2">
            <p className="text-3xl text-orange-200 font-medium">
              Choose your destination
            </p>
            <Rocket className="w-6 h-6 text-yellow-300" />
          </div>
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
              transition={{ delay: 0.1 + index * 0.05, type: "spring", bounce: 0.3 }}
              whileHover={{ scale: 1.08, transition: { duration: 0.15 } }}
              whileTap={{ scale: 0.95, transition: { duration: 0.1 } }}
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
                        animate={{ rotateZ: 360 }}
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
                    <>
                      {/* Outer ring */}
                      <motion.div
                        className="absolute"
                        style={{
                          width: '380px',
                          height: '110px',
                          transform: 'rotateX(75deg)',
                          borderRadius: '50%',
                          background: planet.color.includes('red-800') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.4) 15%, rgba(185, 28, 28, 0.8) 50%, rgba(153, 27, 27, 0.4) 85%, transparent 100%)'
                            : planet.color.includes('red-400') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.4) 15%, rgba(239, 68, 68, 0.8) 50%, rgba(248, 113, 113, 0.4) 85%, transparent 100%)'
                            : planet.color.includes('orange') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.4) 15%, rgba(251, 146, 60, 0.8) 50%, rgba(234, 88, 12, 0.4) 85%, transparent 100%)'
                            : planet.color.includes('yellow') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.4) 15%, rgba(251, 191, 36, 0.8) 50%, rgba(217, 119, 6, 0.4) 85%, transparent 100%)'
                            : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.4) 15%, rgba(236, 72, 153, 0.8) 50%, rgba(220, 38, 127, 0.4) 85%, transparent 100%)',
                          border: planet.color.includes('red-800') ? '3px solid rgba(185, 28, 28, 0.5)'
                                 : planet.color.includes('red-400') ? '3px solid rgba(239, 68, 68, 0.5)'
                                 : planet.color.includes('orange') ? '3px solid rgba(251, 146, 60, 0.5)'
                                 : planet.color.includes('yellow') ? '3px solid rgba(251, 191, 36, 0.5)'
                                 : '3px solid rgba(236, 72, 153, 0.5)',
                          boxShadow: planet.color.includes('red-800') ? '0 0 30px rgba(185, 28, 28, 0.6)'
                                    : planet.color.includes('red-400') ? '0 0 30px rgba(239, 68, 68, 0.6)'
                                    : planet.color.includes('orange') ? '0 0 30px rgba(251, 146, 60, 0.6)'
                                    : planet.color.includes('yellow') ? '0 0 30px rgba(251, 191, 36, 0.6)'
                                    : '0 0 30px rgba(236, 72, 153, 0.6)'
                        }}
                        animate={{ rotateZ: 360 }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                      />
                      {/* Inner ring */}
                      <motion.div
                        className="absolute"
                        style={{
                          width: '290px',
                          height: '85px',
                          transform: 'rotateX(75deg)',
                          borderRadius: '50%',
                          background: planet.color.includes('red-800') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.6) 15%, rgba(185, 28, 28, 1.0) 50%, rgba(153, 27, 27, 0.6) 85%, transparent 100%)'
                            : planet.color.includes('red-400') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.6) 15%, rgba(239, 68, 68, 1.0) 50%, rgba(248, 113, 113, 0.6) 85%, transparent 100%)'
                            : planet.color.includes('orange') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.6) 15%, rgba(251, 146, 60, 1.0) 50%, rgba(234, 88, 12, 0.6) 85%, transparent 100%)'
                            : planet.color.includes('yellow') 
                            ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.6) 15%, rgba(251, 191, 36, 1.0) 50%, rgba(217, 119, 6, 0.6) 85%, transparent 100%)'
                            : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.6) 15%, rgba(236, 72, 153, 1.0) 50%, rgba(220, 38, 127, 0.6) 85%, transparent 100%)',
                          border: planet.color.includes('red-800') ? '4px solid rgba(185, 28, 28, 0.7)'
                                 : planet.color.includes('red-400') ? '4px solid rgba(239, 68, 68, 0.7)'
                                 : planet.color.includes('orange') ? '4px solid rgba(251, 146, 60, 0.7)'
                                 : planet.color.includes('yellow') ? '4px solid rgba(251, 191, 36, 0.7)'
                                 : '4px solid rgba(236, 72, 153, 0.7)',
                          boxShadow: planet.color.includes('red-800') ? '0 0 35px rgba(185, 28, 28, 0.8), inset 0 0 25px rgba(185, 28, 28, 0.4)'
                                    : planet.color.includes('red-400') ? '0 0 35px rgba(239, 68, 68, 0.8), inset 0 0 25px rgba(239, 68, 68, 0.4)'
                                    : planet.color.includes('orange') ? '0 0 35px rgba(251, 146, 60, 0.8), inset 0 0 25px rgba(251, 146, 60, 0.4)'
                                    : planet.color.includes('yellow') ? '0 0 35px rgba(251, 191, 36, 0.8), inset 0 0 25px rgba(251, 191, 36, 0.4)'
                                    : '0 0 35px rgba(236, 72, 153, 0.8), inset 0 0 25px rgba(236, 72, 153, 0.4)'
                        }}
                        animate={{ rotateZ: 360 }}
                        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                      />
                    </>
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
                  <span className="relative text-lg font-bold text-white text-center px-3 leading-tight z-10" style={{
                    textShadow: '3px 3px 6px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.8)',
                    fontSize: '1.1rem'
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

      </motion.div>
    );
  }

  // Planet Slide (Slides 2+)
  if (currentSlide.type === 'planet' && currentSlide.planet) {
    const planet = currentSlide.planet;
    
    return (
      <div className="relative w-full h-screen bg-black overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-black" />
        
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
        <div>
          <FloatingAstronaut inView={true} />
        </div>

        {/* Planet */}
        <div className="absolute top-16 right-24 z-40">
          <div className="relative w-44 h-44">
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
                    animate={{ rotateZ: 360 }}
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
                <>
                  {/* Outer ring */}
                  <motion.div
                    className="absolute"
                    style={{
                      width: '360px',
                      height: '105px',
                      transform: 'rotateX(75deg)',
                      borderRadius: '50%',
                      background: planet.color.includes('red-800') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.4) 15%, rgba(185, 28, 28, 0.8) 50%, rgba(153, 27, 27, 0.4) 85%, transparent 100%)'
                        : planet.color.includes('red-400') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.4) 15%, rgba(239, 68, 68, 0.8) 50%, rgba(248, 113, 113, 0.4) 85%, transparent 100%)'
                        : planet.color.includes('orange') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.4) 15%, rgba(251, 146, 60, 0.8) 50%, rgba(234, 88, 12, 0.4) 85%, transparent 100%)'
                        : planet.color.includes('yellow') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.4) 15%, rgba(251, 191, 36, 0.8) 50%, rgba(217, 119, 6, 0.4) 85%, transparent 100%)'
                        : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.4) 15%, rgba(236, 72, 153, 0.8) 50%, rgba(220, 38, 127, 0.4) 85%, transparent 100%)',
                      border: planet.color.includes('red-800') ? '3px solid rgba(185, 28, 28, 0.5)'
                             : planet.color.includes('red-400') ? '3px solid rgba(239, 68, 68, 0.5)'
                             : planet.color.includes('orange') ? '3px solid rgba(251, 146, 60, 0.5)'
                             : planet.color.includes('yellow') ? '3px solid rgba(251, 191, 36, 0.5)'
                             : '3px solid rgba(236, 72, 153, 0.5)',
                      boxShadow: planet.color.includes('red-800') ? '0 0 30px rgba(185, 28, 28, 0.6)'
                                : planet.color.includes('red-400') ? '0 0 30px rgba(239, 68, 68, 0.6)'
                                : planet.color.includes('orange') ? '0 0 30px rgba(251, 146, 60, 0.6)'
                                : planet.color.includes('yellow') ? '0 0 30px rgba(251, 191, 36, 0.6)'
                                : '0 0 30px rgba(236, 72, 153, 0.6)'
                    }}
                    animate={{ rotateZ: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  />
                  {/* Inner ring */}
                  <motion.div
                    className="absolute"
                    style={{
                      width: '270px',
                      height: '80px',
                      transform: 'rotateX(75deg)',
                      borderRadius: '50%',
                      background: planet.color.includes('red-800') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(153, 27, 27, 0.6) 15%, rgba(185, 28, 28, 1.0) 50%, rgba(153, 27, 27, 0.6) 85%, transparent 100%)'
                        : planet.color.includes('red-400') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(248, 113, 113, 0.6) 15%, rgba(239, 68, 68, 1.0) 50%, rgba(248, 113, 113, 0.6) 85%, transparent 100%)'
                        : planet.color.includes('orange') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(234, 88, 12, 0.6) 15%, rgba(251, 146, 60, 1.0) 50%, rgba(234, 88, 12, 0.6) 85%, transparent 100%)'
                        : planet.color.includes('yellow') 
                        ? 'linear-gradient(to right, transparent 0%, rgba(217, 119, 6, 0.6) 15%, rgba(251, 191, 36, 1.0) 50%, rgba(217, 119, 6, 0.6) 85%, transparent 100%)'
                        : 'linear-gradient(to right, transparent 0%, rgba(220, 38, 127, 0.6) 15%, rgba(236, 72, 153, 1.0) 50%, rgba(220, 38, 127, 0.6) 85%, transparent 100%)',
                      border: planet.color.includes('red-800') ? '4px solid rgba(185, 28, 28, 0.7)'
                             : planet.color.includes('red-400') ? '4px solid rgba(239, 68, 68, 0.7)'
                             : planet.color.includes('orange') ? '4px solid rgba(251, 146, 60, 0.7)'
                             : planet.color.includes('yellow') ? '4px solid rgba(251, 191, 36, 0.7)'
                             : '4px solid rgba(236, 72, 153, 0.7)',
                      boxShadow: planet.color.includes('red-800') ? '0 0 35px rgba(185, 28, 28, 0.8), inset 0 0 25px rgba(185, 28, 28, 0.4)'
                                : planet.color.includes('red-400') ? '0 0 35px rgba(239, 68, 68, 0.8), inset 0 0 25px rgba(239, 68, 68, 0.4)'
                                : planet.color.includes('orange') ? '0 0 35px rgba(251, 146, 60, 0.8), inset 0 0 25px rgba(251, 146, 60, 0.4)'
                                : planet.color.includes('yellow') ? '0 0 35px rgba(251, 191, 36, 0.8), inset 0 0 25px rgba(251, 191, 36, 0.4)'
                                : '0 0 35px rgba(236, 72, 153, 0.8), inset 0 0 25px rgba(236, 72, 153, 0.4)'
                    }}
                    animate={{ rotateZ: 360 }}
                    transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  />
                </>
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
            <div className={`relative w-44 h-44 rounded-full bg-gradient-to-br ${planet.color} border-4 border-white/40 flex items-center justify-center shadow-2xl`}>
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
        </div>


        {/* Planet info with credit card - main content area */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center p-8 z-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <div className="w-full max-w-5xl">
            {/* Title and subtitle */}
            <div className="text-center mb-16">
              <motion.h2
                className="text-5xl font-extrabold mb-4 text-gray-100"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}
              >
                {planet.content.title}
              </motion.h2>
            </div>

            {/* Credit card with content */}
            <motion.div
              className="relative w-full max-w-5xl mx-auto"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {/* Credit card container with fixed 8:5 aspect ratio */}
              <div 
                className="relative w-full aspect-[8/5] rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500"
                style={{
                  backgroundImage: `url(${getCardImage(planet.id)})`,
                  backgroundSize: '102%',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  boxShadow: '0 0 40px rgba(255, 255, 255, 0.3), 0 8px 32px rgba(0, 0, 0, 0.3)'
                }}
              >
                {/* Video Demo Button - Top Right Corner */}
                {(planet.id === 'impact' || planet.id === 'codebase' || planet.id === 'knowledge') && (
                  <motion.div
                    className="absolute top-4 right-4 z-20"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.0 }}
                  >
                    <motion.button
                      className="group relative px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-bold rounded-xl border-2 border-blue-400/50 shadow-lg shadow-blue-500/30 overflow-hidden"
                      onClick={() => {
                        if (planet.id === 'impact') {
                          setCurrentVideo(transactionFilterVideo);
                        } else if (planet.id === 'codebase') {
                          setCurrentVideo(finalDeclineFixVideo);
                        } else if (planet.id === 'knowledge') {
                          setCurrentVideo(hackathonVideo);
                        }
                        setIsVideoModalOpen(true);
                      }}
                      whileHover={{ 
                        scale: 1.05,
                        x: -2,
                        boxShadow: "0 0 25px rgba(59, 130, 246, 0.8), 0 0 50px rgba(147, 51, 234, 0.4)"
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Animated background */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-xl opacity-0 group-hover:opacity-20"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      />
                      
                      {/* Button content */}
                      <span className="relative z-10 flex items-center gap-2">
                        {planet.id === 'knowledge' ? '🎬 See Hackathon' : '🎬 Watch Demo'}
                      </span>
                    </motion.button>
                  </motion.div>
                )}

                {/* Content positioned to avoid card design elements */}
                <div className="relative z-10 h-full flex items-center">
                  {/* Text content positioned on left side of card - shifted down */}
                  <div className="w-full pl-8 pr-[30%] py-16 mt-24">
                    <div className="space-y-6">
                      {planet.content.details.map((detail, idx) => (
                        <div key={idx}>
                          <p 
                            className="text-white font-medium leading-relaxed text-2xl font-space flex items-start gap-3"
                            style={{
                              textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                              fontFeatureSettings: '"liga" 1, "kern" 1',
                              letterSpacing: '0.01em'
                            }}
                          >
                            <span className="text-yellow-300 text-xl mt-1 flex-shrink-0">⭐</span>
                            <span>{detail}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Subtle overlay for enhanced text readability without blocking card features */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/20" />
              </div>
            </motion.div>

          </div>
        </motion.div>


        {/* Video Modal */}
        <AnimatePresence>
          {isVideoModalOpen && (
            <motion.div
              className="fixed inset-0 z-[100] flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Backdrop */}
              <motion.div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsVideoModalOpen(false)}
              />
              
              {/* Modal Content */}
              <motion.div
                className="relative bg-black/90 rounded-3xl border-2 border-blue-500/50 shadow-2xl shadow-blue-500/30 overflow-hidden"
                style={currentVideo === hackathonVideo ? {
                  width: '110vw',
                  height: '58vw',
                  maxWidth: '1200px',
                  maxHeight: '675px'
                } : {
                  width: '45vh',
                  height: '94vh',
                  aspectRatio: '100/220'
                }}
                initial={{ scale: 0.8, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 50 }}
                transition={{ 
                  duration: 0.4, 
                  ease: "easeOut",
                  type: "spring",
                  bounce: 0.2 
                }}
              >
                {/* Close Button */}
                <motion.button
                  className="absolute top-4 right-4 z-10 w-8 h-8 bg-gray-600/60 hover:bg-gray-500/80 rounded-full flex items-center justify-center text-gray-200 hover:text-white text-sm transition-colors backdrop-blur-sm"
                  onClick={() => setIsVideoModalOpen(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ✕
                </motion.button>
                
                {/* Holographic Frame Effect */}
                <div className="absolute inset-0 rounded-3xl">
                  <motion.div
                    className="absolute inset-0 border-2 border-blue-400/40 rounded-3xl"
                    animate={{
                      boxShadow: [
                        "inset 0 0 20px rgba(59, 130, 246, 0.3)",
                        "inset 0 0 40px rgba(147, 51, 234, 0.4)",
                        "inset 0 0 20px rgba(59, 130, 246, 0.3)"
                      ]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
                
                {/* Video Container */}
                <div className="relative w-full h-full p-4">
                  <video
                    className="w-full h-full object-contain rounded-2xl"
                    controls
                    autoPlay
                    muted
                    loop
                    src={currentVideo}
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation buttons */}
        {/* Back to Galaxy Map Button */}
        <motion.button
          className="absolute top-8 left-8 z-50 px-4 py-3 bg-black/60 backdrop-blur-lg rounded-full border border-orange-500/30 text-white hover:bg-orange-500/20 transition-colors group flex items-center gap-2"
          onClick={() => setCurrentSlideIndex(1)} // Go back to galaxy map
          disabled={isTransitioning}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft className="w-6 h-6 group-hover:transform group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Galaxy Map</span>
        </motion.button>

        {/* Left chevron - Previous planet or back to home */}
        <motion.button
          className="absolute left-8 top-1/2 transform -translate-y-1/2 z-50 p-4 bg-black/60 backdrop-blur-lg rounded-full border border-orange-500/30 text-white hover:bg-orange-500/20 transition-colors"
          onClick={() => {
            if (currentSlideIndex === 2) {
              // If on first planet (Smoke Test Station), go back to cover page (home)
              setCurrentSlideIndex(0);
            } else {
              // Otherwise go to previous slide
              goToPrevSlide();
            }
          }}
          disabled={isTransitioning}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft className="w-8 h-8" />
        </motion.button>

        {/* Right chevron - Next planet */}
        <motion.button
          className="absolute right-8 top-1/2 transform -translate-y-1/2 z-50 p-4 bg-black/60 backdrop-blur-lg rounded-full border border-orange-500/30 text-white hover:bg-orange-500/20 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          onClick={goToNextSlide}
          disabled={isTransitioning || currentSlideIndex >= totalSlides - 1}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
          whileHover={{ scale: currentSlideIndex < totalSlides - 1 ? 1.1 : 1 }}
          whileTap={{ scale: currentSlideIndex < totalSlides - 1 ? 0.95 : 1 }}
        >
          <ChevronRight className="w-8 h-8" />
        </motion.button>
      </div>
    );
  }

  // Thank You Page (Final Slide)
  if (currentSlide.type === 'thank-you') {
    return (
      <motion.div 
        className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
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


        {/* Floating astronaut */}
        <motion.div
          className="absolute pointer-events-none z-30"
          style={{ right: '8%', top: '15%' }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <motion.div
            animate={{
              x: [0, 5, -5, 0],
              y: [0, -3, 3, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="relative">
              {/* Helmet glow */}
              <div className="absolute inset-0 rounded-full bg-blue-400/15 blur-lg transform scale-150" />
              
              {/* Astronaut */}
              <div className="relative">
                <img 
                  src={astronautImage} 
                  alt="Astronaut"
                  className="w-40 h-40 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const nextElement = e.currentTarget.nextElementSibling as HTMLElement;
                    if (nextElement) {
                      nextElement.style.display = 'block';
                    }
                  }}
                />
                <div className="bg-gradient-to-b from-gray-200 to-gray-400 rounded-full p-4 border border-gray-300" style={{display: 'none'}}>
                  <User className="w-32 h-32 text-blue-600" />
                </div>
              </div>
              
            </div>
          </motion.div>
        </motion.div>

        {/* Thank you content */}
        <motion.div
          className="text-center z-50 max-w-7xl px-4 w-full mx-auto flex flex-col items-center justify-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          <motion.div
            className="space-y-8 mb-12"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, delay: 0.8 }}
          >
            {/* Mission Accomplished */}
            <motion.div 
              className="text-7xl font-black bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent leading-relaxed mb-8"
              style={{ fontFamily: '"Nunito", "Inter", sans-serif' }}
              animate={{
                textShadow: [
                  "0 0 10px rgba(236, 72, 153, 0.4)",
                  "0 0 15px rgba(236, 72, 153, 0.5)",
                  "0 0 10px rgba(236, 72, 153, 0.4)"
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Mission Accomplished!
            </motion.div>
            
            {/* Main thank you message */}
            <motion.div 
              className="text-6xl font-bold bg-gradient-to-r from-blue-300 via-cyan-400 to-teal-300 bg-clip-text text-transparent leading-relaxed"
              style={{ fontFamily: '"Nunito", "Inter", sans-serif' }}
            >
              Thank you for all your support throughout the summer
            </motion.div>

            {/* Departure message */}
            <motion.div 
              className="text-4xl font-semibold bg-gradient-to-r from-green-300 via-emerald-400 to-green-500 bg-clip-text text-transparent leading-relaxed mt-12"
              style={{ fontFamily: '"Nunito", "Inter", sans-serif' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
            >
              Bella's InternSHIP is soon departing...
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Back to galaxy map button */}
        <motion.button
          className="absolute top-8 left-8 z-50 px-4 py-3 bg-black/60 backdrop-blur-lg rounded-full border border-orange-500/30 text-white hover:bg-orange-500/20 transition-colors group flex items-center gap-2"
          onClick={() => setCurrentSlideIndex(1)}
          disabled={isTransitioning}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft className="w-6 h-6 group-hover:transform group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Galaxy Map</span>
        </motion.button>

        {/* Previous slide button */}
        <motion.button
          className="absolute left-8 top-1/2 transform -translate-y-1/2 z-50 p-4 bg-black/60 backdrop-blur-lg rounded-full border border-orange-500/30 text-white hover:bg-orange-500/20 transition-colors"
          onClick={goToPrevSlide}
          disabled={isTransitioning}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft className="w-8 h-8" />
        </motion.button>
      </motion.div>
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