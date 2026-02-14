import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, ChevronDown } from 'lucide-react';

const ValentineForVivian = () => {
  const [revealed, setRevealed] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    if (answered) {
      const interval = setInterval(() => {
        const newHeart = {
          id: Date.now() + Math.random(),
          left: Math.random() * 100,
          delay: Math.random() * 2,
        };
        setHearts(prev => [...prev.slice(-20), newHeart]);
      }, 300);
      return () => clearInterval(interval);
    }
  }, [answered]);

  const handleYes = () => {
    setAnswered(true);
    const celebrate = () => {
      for(let i = 0; i < 50; i++) {
        setTimeout(() => {
          const heart = document.createElement('div');
          heart.innerHTML = '❤️';
          heart.style.position = 'fixed';
          heart.style.left = Math.random() * window.innerWidth + 'px';
          heart.style.top = '-50px';
          heart.style.fontSize = Math.random() * 30 + 20 + 'px';
          heart.style.zIndex = '9999';
          heart.style.pointerEvents = 'none';
          document.body.appendChild(heart);
          
          let pos = -50;
          const fall = setInterval(() => {
            pos += 5;
            heart.style.top = pos + 'px';
            heart.style.opacity = 1 - pos / window.innerHeight;
            if(pos > window.innerHeight) {
              clearInterval(fall);
              heart.remove();
            }
          }, 30);
        }, i * 50);
      }
    };
    celebrate();
  };

  const handleNo = () => {
    const messages = [
      "Are you sure? 🥺",
      "Pretty please? 💕",
      "I'll make you the happiest! 😊",
      "One more chance? 🌹",
      "You know you want to say yes! 😉"
    ];
    alert(messages[Math.floor(Math.random() * messages.length)]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 overflow-x-hidden">
      {answered && hearts.map(heart => (
        <div
          key={heart.id}
          className="fixed pointer-events-none animate-float-up"
          style={{
            left: `${heart.left}%`,
            bottom: '-20px',
            animationDelay: `${heart.delay}s`,
          }}
        >
          <Heart className="w-6 h-6 text-rose-400 fill-rose-400 opacity-60" />
        </div>
      ))}

      {!revealed ? (
        // STUNNING LANDING PAGE
        <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
          {/* Animated gradient background orbs */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-20 w-96 h-96 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
          
          {/* Decorative floating flowers - More elegant */}
          <div className="absolute top-1/4 left-1/4 text-5xl opacity-10 animate-float-gentle">🌸</div>
          <div className="absolute top-1/3 right-1/4 text-4xl opacity-10 animate-float-gentle" style={{animationDelay: '1s'}}>🌺</div>
          <div className="absolute bottom-1/4 left-1/3 text-6xl opacity-10 animate-float-gentle" style={{animationDelay: '2s'}}>🌹</div>
          <div className="absolute bottom-1/3 right-1/3 text-4xl opacity-10 animate-float-gentle" style={{animationDelay: '0.5s'}}>💐</div>
          
          {/* Main content card */}
          <div className="relative z-10 max-w-xl w-full">
            <div className="bg-white/40 backdrop-blur-2xl rounded-[3rem] p-8 md:p-14 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/20">
              {/* Glowing heart with better animation */}
              <div className="relative mb-10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-40 h-40 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full blur-2xl opacity-40 animate-pulse-gentle"></div>
                </div>
                <div className="relative flex items-center justify-center">
                  <Heart className="w-28 h-28 text-rose-500 fill-rose-500 animate-heartbeat-smooth drop-shadow-2xl" />
                </div>
              </div>
              
              {/* Text content */}
              <div className="text-center space-y-6 mb-10">
                <div className="space-y-3">
                  <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
                    <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 bg-clip-text text-transparent drop-shadow-sm">
                      Saaf Mish
                    </span>
                  </h1>
                  <div className="flex items-center justify-center gap-2">
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-rose-400 to-transparent"></div>
                    <Sparkles className="w-5 h-5 text-rose-400" />
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-rose-400 to-transparent"></div>
                  </div>
                </div>
                
                <p className="text-xl md:text-2xl text-gray-700 font-light leading-relaxed px-4">
                  I have something<br />
                  <span className="text-rose-600 font-medium">special</span> for you...
                </p>
              </div>

              {/* Beautiful button */}
              <div className="flex flex-col items-center gap-6">
                <button
                  onClick={() => setRevealed(true)}
                  className="group relative w-full max-w-sm"
                >
                  {/* Button glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 rounded-full blur-lg opacity-40 group-hover:opacity-60 transition duration-500 animate-pulse-gentle"></div>
                  
                  {/* Actual button */}
                  <div className="relative flex items-center justify-center gap-3 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 text-white px-10 py-5 rounded-full shadow-2xl group-hover:shadow-rose-500/50 transition-all duration-300 group-hover:scale-[1.02]">
                    <span className="text-xl font-semibold tracking-wide">Open My Heart</span>
                    <div className="relative">
                      <Sparkles className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
                      <div className="absolute inset-0 animate-ping">
                        <Sparkles className="w-6 h-6 opacity-0 group-hover:opacity-30" />
                      </div>
                    </div>
                  </div>
                </button>
                
                {/* Subtle hint */}
                <div className="flex items-center gap-2 text-gray-500 text-sm animate-bounce-gentle">
                  <ChevronDown className="w-4 h-4" />
                  <span className="italic">Tap to begin</span>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>
            
            {/* Floating hearts decoration around the card */}
            <div className="absolute -top-6 -left-6 text-4xl animate-float-gentle opacity-40">💕</div>
            <div className="absolute -top-8 -right-8 text-3xl animate-float-gentle opacity-40" style={{animationDelay: '1s'}}>💖</div>
            <div className="absolute -bottom-6 -left-8 text-3xl animate-float-gentle opacity-40" style={{animationDelay: '2s'}}>💗</div>
            <div className="absolute -bottom-8 -right-6 text-4xl animate-float-gentle opacity-40" style={{animationDelay: '1.5s'}}>💝</div>
          </div>
        </div>
      ) : (
        // MAIN CONTENT: Simple scrollable experience
        <div className="min-h-screen py-12 px-4 relative">
          <div className="max-w-2xl mx-auto space-y-12">
            {/* Letter */}
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-rose-100 animate-slide-up">
              <div className="text-center mb-8">
                <div className="inline-block p-4 bg-gradient-to-br from-rose-100 to-pink-100 rounded-full mb-4">
                  <Heart className="w-12 h-12 text-rose-500 fill-rose-500 animate-pulse" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">My Dearest Saaf Mish</h2>
                <div className="flex items-center justify-center gap-2 text-rose-500">
                  <span className="text-2xl">✨</span>
                  <span className="text-sm uppercase tracking-widest">Valentine's Day 2026</span>
                  <span className="text-2xl">✨</span>
                </div>
              </div>

              <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                <p className="text-center text-xl md:text-2xl font-light italic text-rose-600">
                  "In a world of 8 billion people, my heart chose you."
                </p>
                
                <p>
                  From the moment you walked into my life, everything changed. The world became brighter, colors more vivid, and my heart found its rhythm.
                </p>
                
                <p>
                  You are the poetry I never knew how to write, the melody I always wanted to hear, and the home I've been searching for.
                </p>
                
                <p className="text-center font-semibold text-xl text-rose-600">
                  Every moment with you is a gift I treasure forever.
                </p>
              </div>
            </div>

            {/* Memories - Simple grid */}
            <div className="grid grid-cols-2 gap-4 md:gap-6 animate-slide-up" style={{animationDelay: '0.2s'}}>
              <div className="bg-gradient-to-br from-amber-100 to-yellow-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-3">☀️</div>
                <h3 className="font-semibold text-amber-800 text-lg mb-2">First Meet</h3>
                <p className="text-sm text-amber-700">The day everything changed</p>
              </div>
              
              <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-3">💕</div>
                <h3 className="font-semibold text-rose-800 text-lg mb-2">First "I Love You"</h3>
                <p className="text-sm text-rose-700">Three words, infinite meaning</p>
              </div>
              
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-3">✨</div>
                <h3 className="font-semibold text-blue-800 text-lg mb-2">Our Adventures</h3>
                <p className="text-sm text-blue-700">Creating memories together</p>
              </div>
              
              <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-3">☕</div>
                <h3 className="font-semibold text-emerald-800 text-lg mb-2">Late Night Talks</h3>
                <p className="text-sm text-emerald-700">Hours felt like minutes</p>
              </div>
            </div>

            {/* The Question */}
            {!answered ? (
              <div className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl animate-slide-up" style={{animationDelay: '0.4s'}}>
                <div className="text-center space-y-8">
                  <div className="text-6xl animate-bounce-slow">💝</div>
                  
                  <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                    Saaf Mish,<br />
                    Will You Be<br />
                    My Valentine?
                  </h2>
                  
                  <p className="text-lg md:text-xl opacity-95 max-w-md mx-auto leading-relaxed">
                    Today and every day, I choose you. Will you choose me too?
                  </p>

                  <div className="flex flex-col gap-4 pt-4">
                    <button
                      onClick={handleYes}
                      className="group bg-white text-rose-600 px-12 py-5 rounded-full text-2xl font-bold shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 relative overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        Yes! Forever! 💖
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-rose-100 to-pink-100 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </button>
                    
                    <button
                      onClick={handleNo}
                      className="bg-rose-700/50 text-white px-8 py-3 rounded-full text-lg hover:bg-rose-700 transition-all"
                    >
                      Not Yet... 🥺
                    </button>
                    
                    <p className="text-sm opacity-75 italic">
                      (Hint: The first answer makes me the happiest!)
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              // Celebration after "Yes"
              <div className="bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-400 rounded-3xl p-8 md:p-12 text-white shadow-2xl animate-scale-in">
                <div className="text-center space-y-8">
                  <div className="text-7xl animate-bounce">🎉</div>
                  
                  <h2 className="text-4xl md:text-6xl font-bold">
                    YES!!! 💕✨💖
                  </h2>
                  
                  <p className="text-xl md:text-2xl leading-relaxed max-w-lg mx-auto">
                    You've just made me the happiest person in the universe, Saaf Mish!
                  </p>

                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                    <div className="text-5xl">🌹</div>
                   
                  </div>

                  <div className="pt-4">
                    <p className="text-2xl font-light italic">
                      "Every love story is beautiful,<br />but ours is my favorite."
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3 pt-4 text-4xl">
                    <span className="animate-spin-slow">💖</span>
                    <span className="animate-bounce">💕</span>
                    <span className="animate-pulse">💝</span>
                    <span className="animate-spin-slow">💗</span>
                    <span className="animate-bounce">💓</span>
                  </div>
                </div>
              </div>
            )}

            <div className="text-center py-8 text-gray-500 text-sm animate-fade-in">
              <p className="italic">Made with infinite love, just for you 💕</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ValentineForVivian;