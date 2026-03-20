import React, { useRef, useState, useEffect } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { motion } from 'framer-motion';
import { storyChapters } from '../data/story';
import BookPage from './BookPage';
import { Play, Pause } from 'lucide-react';
import bgAudioFile from '../assets/audio.mp3'; // Default background audio

const StoryFlow = ({ onComplete }) => {
    const book = useRef();
    const [pageIndex, setPageIndex] = useState(0);
    const [loadedChapters, setLoadedChapters] = useState(new Set([0])); // Start with first chapter loaded
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const onFlip = (e) => {
        setPageIndex(e.data);
    };

    const toggleAudio = (e) => {
        if (e) e.stopPropagation();
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(err => console.error("Audio playback failed:", err));
            }
            setIsPlaying(!isPlaying);
        }
    };

    // Load chapters when they come into range (Current + Next + Prev)
    useEffect(() => {
        const currentSpread = Math.floor((pageIndex - 1) / 2);
        const chaptersToLoad = [currentSpread, currentSpread - 1, currentSpread + 1];

        setLoadedChapters(prev => {
            const next = new Set(prev);
            chaptersToLoad.forEach(idx => {
                if (idx >= 0 && idx < storyChapters.length) {
                    next.add(idx);
                }
            });
            // Also load first chapter if on cover
            if (pageIndex === 0) next.add(0);
            return next.size !== prev.size ? next : prev;
        });
    }, [pageIndex]);

    const shouldLoadContent = (index) => loadedChapters.has(index);

    return (
        <div className="flex justify-center items-center h-screen bg-[#1a1a1a] overflow-hidden relative">
            {/* Global Audio Player */}
            <audio ref={audioRef} src={bgAudioFile} loop preload="auto" />
            <button
                onClick={toggleAudio}
                className="absolute bottom-6 right-6 z-50 p-4 bg-[#8b0000] text-white rounded-full shadow-[0_0_15px_rgba(139,0,0,0.5)] hover:bg-red-900 transition-all flex items-center justify-center hover:scale-110"
                aria-label={isPlaying ? "Pause Background Music" : "Play Background Music"}
            >
                {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
            </button>

            <HTMLFlipBook
                width={window.innerWidth > 768 ? 400 : Math.min(window.innerWidth * 0.9, 350)}
                height={window.innerWidth > 768 ? 600 : Math.min(window.innerHeight * 0.7, 500)}
                size="stretch"
                minWidth={280}
                maxWidth={500}
                minHeight={350}
                maxHeight={700}
                maxShadowOpacity={0.5}
                showCover={true}
                mobileScrollSupport={true}
                onFlip={onFlip}
                className="demo-book"
                ref={book}
            >
                {/* Cover (Page 0) */}
                <div className="demoPage bg-[#8b0000] text-white flex items-center justify-center border-r-8 border-[#5a0000]" style={{
                    boxShadow: "10px 10px 30px rgba(0,0,0,0.8), inset 5px 0 10px rgba(255,255,255,0.1)"
                }}>
                    <div className="text-center p-10 border-4 border-[#d4af37] double m-4 h-[90%] flex flex-col justify-center bg-[#8b0000] relative overflow-hidden" style={{
                        backgroundImage: `url("https://www.transparenttextures.com/patterns/leather.png")`,
                        textShadow: "2px 2px 4px rgba(0,0,0,0.6)"
                    }}>
                        {/* sheen effect */}
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-transparent via-[rgba(255,255,255,0.05)] to-transparent pointer-events-none"></div>

                        <h1 className="text-6xl font-serif text-[#d4af37] mb-4 drop-shadow-md tracking-wider">Happy Birthday</h1>
                        <p className="text-[#f3e5ab] opacity-90 italic text-xl">A small gift</p>
                        <div className="mt-12 text-sm text-[#d4af37] uppercase tracking-widest">Tap to Open</div>
                    </div>
                </div>

                {/* Story Pages */}
                {storyChapters.flatMap((chapter, index) => [
                    // Left Page: Image/Number
                    <BookPage number={(index * 2) + 1} key={`left-${chapter.id}`} date={chapter.date}>
                        <div className="flex flex-col items-center justify-center h-full relative overflow-hidden">
                            {chapter.title && (
                                <div className={`${chapter.titleSize || 'text-5xl'} ${chapter.titleFont || ''} text-[#8b0000] mb-8 border-b-2 border-[#8b0000]/30 pb-2 z-0`}>
                                    {chapter.title}
                                </div>
                            )}

                            {shouldLoadContent(index) ? (
                                <>
                                    {chapter.video ? (
                                        chapter.video.includes('drive.google.com') ? (
                                            <div className="w-full h-full flex items-center justify-center p-4">
                                                <div className="w-full h-auto aspect-video rounded-sm overflow-hidden relative">
                                                    <iframe
                                                        src={chapter.video}
                                                        className="w-full h-full"
                                                        allow="autoplay" // Autoplay might be blocked by browser policy without user interaction first
                                                        allowFullScreen
                                                        title={`Video ${index}`}
                                                    ></iframe>
                                                </div>
                                            </div>
                                        ) : chapter.video.includes('instagram.com') ? (
                                            <div className="w-full h-full flex items-center justify-center p-4">
                                                <div className="w-full h-auto rounded-sm overflow-hidden relative border min-w-[325px] min-h-[400px]">
                                                    <iframe
                                                        src={`${chapter.video.split('?')[0]}embed`}
                                                        className="w-full h-full"
                                                        scrolling="no"
                                                        allowtransparency="true"
                                                        allow="encrypted-media"
                                                        title={`Video ${index}`}
                                                    ></iframe>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center p-4">
                                                <video
                                                    src={chapter.video}
                                                    controls
                                                    preload="none"
                                                    playsInline
                                                    className="w-full h-auto max-h-[80%] object-contain rounded-sm"
                                                >
                                                    Your browser does not support the video tag.
                                                </video>
                                            </div>
                                        )
                                    ) : chapter.image ? (
                                        <div className="w-full h-full flex items-center justify-center p-4">
                                            <img
                                                src={chapter.image}
                                                alt="Memory"
                                                className="w-full h-auto max-h-[80%] object-contain rounded-sm"
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-40 h-40 border-4 border-double border-stone-300 rounded-full flex items-center justify-center opacity-20 z-0">
                                            <div className="w-24 h-24 bg-stone-200 rounded-full"></div>
                                        </div>
                                    )}
                                </>
                            ) : (
                                // Loading Placeholder
                                <div className="w-40 h-40 border-4 border-dashed border-stone-300 rounded-full flex items-center justify-center animate-pulse opacity-50 z-0">
                                    <span className="text-stone-400 text-sm">Loading...</span>
                                </div>
                            )}
                        </div>
                    </BookPage>,

                    // Right Page: Text
                    <BookPage number={(index * 2) + 2} key={`right-${chapter.id}`} date={chapter.date ? "" : ""}>
                        <div className="h-full flex flex-col justify-center relative">
                            <p className={`${chapter.textSize || 'text-lg md:text-xl'} ${chapter.fontClass || ''} leading-relaxed whitespace-pre-line text-stone-800 text-center px-8 z-0`}>
                                {chapter.text}
                            </p>
                        </div>
                    </BookPage>
                ])}

                {/* Back Cover / End */}
                <div className="demoPage bg-[#8b0000] text-white flex items-center justify-center border-l-8 border-[#5a0000]" style={{
                    boxShadow: "inset -10px 0 20px rgba(0,0,0,0.5), -20px 20px 50px rgba(0,0,0,0.5)"
                }}>
                    <div className="text-center">
                        <h2 className="text-4xl font-serif text-yellow-500 mb-8">The End</h2>
                        <button
                            onClick={onComplete}
                            className="px-8 py-3 bg-yellow-600 text-white rounded-full font-bold shadow-lg hover:bg-yellow-500 transition-all hover:scale-105"
                        >
                            Open Gift 🎁
                        </button>
                    </div>
                </div>
            </HTMLFlipBook>
        </div>
    );
};

export default StoryFlow;
