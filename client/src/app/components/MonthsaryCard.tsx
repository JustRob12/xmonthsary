'use client';

import { useState, useEffect, useRef } from 'react';

export default function MonthsaryCard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isModalClosing, setIsModalClosing] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isVideoModalClosing, setIsVideoModalClosing] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleCardClick = () => {
    if (!isModalOpen) {
      setIsAnimating(true);
      setTimeout(() => {
        setIsModalOpen(true);
        setIsAnimating(false);
      }, 300);
    }
  };

  const handleCloseModal = () => {
    setIsModalClosing(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsModalClosing(false);
    }, 300);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCloseModal();
    }
  };

  const handleOpenVideo = () => {
    setIsVideoModalOpen(true);
  };

  const handleCloseVideoModal = () => {
    setIsVideoModalClosing(true);
    setTimeout(() => {
      setIsVideoModalOpen(false);
      setIsVideoModalClosing(false);
    }, 300);
  };

  const handleVideoBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCloseVideoModal();
    }
  };

  const handlePlayMusic = () => {
    if (audioRef.current) {
      audioRef.current.play();
      setIsMusicPlaying(true);
    }
  };

  const handlePauseMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    }
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      handlePauseMusic();
    } else {
      handlePlayMusic();
    }
  };

  const handleToggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMusicMuted;
      setIsMusicMuted(!isMusicMuted);
    }
  };

  // Handle escape key and body scroll
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isVideoModalOpen) {
          handleCloseVideoModal();
        } else if (isModalOpen) {
          handleCloseModal();
        }
      }
    };

    if (isModalOpen || isVideoModalOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen, isVideoModalOpen]);

  // Auto-play music when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      handlePlayMusic();
    }, 1000); // Delay to ensure page is fully loaded

    return () => clearTimeout(timer);
  }, []);

  // Handle audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const handlePlay = () => setIsMusicPlaying(true);
      const handlePause = () => setIsMusicPlaying(false);
      const handleEnded = () => setIsMusicPlaying(false);

      audio.addEventListener('play', handlePlay);
      audio.addEventListener('pause', handlePause);
      audio.addEventListener('ended', handleEnded);

      return () => {
        audio.removeEventListener('play', handlePlay);
        audio.removeEventListener('pause', handlePause);
        audio.removeEventListener('ended', handleEnded);
      };
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-indigo-100 flex items-center justify-center p-4">
      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/song.mp3"
        loop
        preload="auto"
        className="hidden"
      />
      
      {/* Music Controls */}
      <div className="fixed top-4 right-4 z-40 flex space-x-2">
        <button
          onClick={handleToggleMusic}
          className="bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
          title={isMusicPlaying ? "Pause Music" : "Play Music"}
        >
          {isMusicPlaying ? (
            <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
            </svg>
          ) : (
            <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          )}
        </button>
        
        <button
          onClick={handleToggleMute}
          className="bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
          title={isMusicMuted ? "Unmute" : "Mute"}
        >
          {isMusicMuted ? (
            <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
            </svg>
          ) : (
            <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
          )}
        </button>
      </div>

      <div className="relative">
        {/* Main Card */}
        <div 
          className={`relative w-80 h-96 cursor-pointer transition-all duration-500 transform ${
            isAnimating ? 'scale-105' : 'hover:scale-105'
          }`}
          onClick={handleCardClick}
        >
          {/* Card Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-purple-300 rounded-3xl shadow-2xl border-4 border-white/50">
            {/* Decorative Elements */}
            <div className="absolute top-4 left-4 w-8 h-8 bg-pink-300 rounded-full opacity-60"></div>
            <div className="absolute top-8 right-6 w-6 h-6 bg-purple-300 rounded-full opacity-60"></div>
            <div className="absolute bottom-6 left-6 w-4 h-4 bg-pink-400 rounded-full opacity-60"></div>
            <div className="absolute bottom-4 right-4 w-10 h-10 bg-purple-200 rounded-full opacity-60"></div>
            
            {/* Card Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="text-6xl mb-4">💕</div>
              <h1 className="text-3xl font-bold text-purple-800 mb-2">Happy 10th Monthsary BumBum</h1>
              <p className="text-lg text-purple-700 mb-4">Click to open your letter</p>
              <div className="text-2xl animate-bounce">💌</div>
            </div>
          </div>
        </div>
        
        {/* Background Hearts */}
        <div className="absolute -top-4 -left-4 text-pink-200 text-4xl animate-pulse">💕</div>
        <div className="absolute -top-2 -right-6 text-purple-200 text-3xl animate-bounce">💜</div>
        <div className="absolute -bottom-4 -left-2 text-pink-200 text-3xl animate-pulse">💖</div>
        <div className="absolute -bottom-2 -right-4 text-purple-200 text-4xl animate-bounce">💝</div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div 
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
            isModalClosing ? 'animate-fadeOut' : 'animate-fadeIn'
          }`}
          onClick={handleBackdropClick}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
          
          {/* Modal Content */}
          <div className={`relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden transform transition-all duration-500 ${
            isModalClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
          }`}>
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-pink-200 to-purple-300 p-6 text-center relative overflow-hidden">
              {/* Floating Hearts in Header */}
              <div className="absolute top-2 left-4 text-pink-400 text-2xl animate-ping">💖</div>
              <div className="absolute top-4 right-6 text-purple-400 text-xl animate-pulse">💜</div>
              <div className="absolute bottom-2 left-8 text-pink-300 text-lg animate-bounce">💕</div>
              <div className="absolute bottom-4 right-4 text-purple-300 text-xl animate-ping">💝</div>
              
              <div className="relative z-10">
                <div className="text-4xl mb-2">💌</div>
                <h2 className="text-3xl font-bold text-purple-800 mb-1">My Dearest Love</h2>
                <p className="text-purple-600">A letter from my heart to yours</p>
              </div>
              
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 w-8 h-8 bg-white/80 hover:bg-white rounded-full flex items-center justify-center text-purple-600 hover:text-purple-800 transition-colors duration-200"
              >
                ✕
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-8 max-h-[60vh] overflow-y-auto">
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                  My dearest bum bum,
                </p>
                
                <p className="text-gray-700 leading-relaxed mb-4">
                 I love you bum bum, happy 10th monthsary! I love you so much bum bum and also im very sorry.
                 This monthsary or this month daghan kaayo tay gi agihan na challenges and naa pay isa na wala juy na ayo na abot nalang ang atong monthsary.
                 But i hope ma fix nato palangga, and willing ako mag change and improve para jud mag dugay ta palangga. Im very sorry sa lahat na nabuhat na ko palanga akong mga mal and kulang.

                </p>
                
                <p className="text-gray-700 leading-relaxed mb-4">
                  This is our very challening na month but i hope we can overcome it and ma fix nato palangga.
                  Kay ikaw rajud akong gusto kaubanon palangga im very sorry na gi palisod pa taka sa lahat imbis na pasayonon nako bum bum.
                  Grabe jud nako ka dissapointed sa akong self palangga im very sorry sa lahat bum bum.
                </p>
                
                <p className="text-gray-700 leading-relaxed mb-4">
                 I know di pako nimo ma pasaylo palangga. Pero i will try and try to improve jud bum bum for us and for our future.
                 I love you bum bumm sobra na ta tuig atong paguban and napulo na ta kabulan, di nako gust o na mawala ka bum bum di nako kaya bum.
                </p>
                
                <p className="text-gray-700 leading-relaxed mb-4">
                 Palangga taka bum kung unsa ka karon ug sauna ug sa future, ikaw rajud akong maimagine na kauban sunod sunod years bum bum.
                 Love taka bumm sa tibook nako, maong di nako kaya mawala ka sa ako palangga, or ma pdaung ka sa lain it would be the worst thing that could happen to me bum bum.
                 I love you bum Happy 10th Monthsary! I wish for healthy and happy days, months and years ahead bum bum sa ato. I love you so much bum bum. I miss you so much.
                </p>
                
                <p className="text-gray-700 leading-relaxed mb-4">
                  I LOVE YOU ALWAYS, IN ALL WAYS.
                </p>
                
          
              </div>
            </div>
            
             {/* Modal Footer */}
             <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 text-center">
               <button
                 onClick={handleOpenVideo}
                 className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 mb-4 flex items-center space-x-2 mx-auto"
               >
                 <span>🌸</span>
                 <span>Press this</span>
                 <span>🌸</span>
               </button>
               
               <div className="flex justify-center space-x-4 text-2xl">
                 <span className="animate-pulse">💕</span>
                 <span className="animate-bounce">💖</span>
                 <span className="animate-pulse">💜</span>
                 <span className="animate-bounce">💝</span>
                 <span className="animate-pulse">✨</span>
               </div>
             </div>
          </div>
        </div>
      )}

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div 
          className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
            isVideoModalClosing ? 'animate-fadeOut' : 'animate-fadeIn'
          }`}
          onClick={handleVideoBackdropClick}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
          
          {/* Video Modal Content */}
          <div 
            className={`relative bg-black rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden transform transition-all duration-500 ${
              isVideoModalClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Video Header */}
            <div className="bg-gradient-to-r from-pink-200 to-purple-300 p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🌸</div>
                <h3 className="text-xl font-bold text-purple-800">Our Special Moment</h3>
              </div>
              <button
                onClick={handleCloseVideoModal}
                className="text-purple-600 hover:text-purple-800 transition-colors duration-200 p-2 hover:bg-white/50 rounded-full"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Video Container */}
            <div className="relative">
              <video
                className="w-full h-auto max-h-[70vh] object-cover"
                controls
                autoPlay
                muted
                loop
                poster=""
              >
                <source src="/flower.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              
              {/* Video Overlay Hearts */}
              <div className="absolute top-4 left-4 text-pink-300 text-2xl animate-pulse">💕</div>
              <div className="absolute top-4 right-4 text-purple-300 text-2xl animate-bounce">💖</div>
              <div className="absolute bottom-4 left-4 text-pink-300 text-2xl animate-pulse">💝</div>
              <div className="absolute bottom-4 right-4 text-purple-300 text-2xl animate-bounce">💜</div>
            </div>

            {/* Video Footer */}
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 text-center">
              <p className="text-purple-700 font-medium">Made with love for you 💕</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}