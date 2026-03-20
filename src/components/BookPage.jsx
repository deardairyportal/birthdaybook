import React, { forwardRef } from 'react';

const BookPage = forwardRef(({ children, number, className = "", date }, ref) => {
    const isLeft = number % 2 !== 0;

    return (
        <div className={`demoPage bg-[#fdfbf7] shadow-inner border-stone-200 h-full overflow-hidden relative ${className}`} ref={ref}>
            {/* Edge Borders/Shadows for Realistic Book Crease */}
            <div className={`absolute top-0 bottom-0 w-12 z-20 pointer-events-none 
                ${isLeft
                    ? 'right-0 bg-gradient-to-l from-[rgba(0,0,0,0.25)] via-[rgba(0,0,0,0.05)] to-transparent border-r-[1px] border-[#c0b099]'
                    : 'left-0 bg-gradient-to-r from-[rgba(0,0,0,0.25)] via-[rgba(0,0,0,0.05)] to-transparent border-l-[1px] border-[#c0b099]'
                }`}
            />
            {/* Outer Edge shadows */}
            <div className={`absolute top-0 bottom-0 w-8 z-20 pointer-events-none 
                ${isLeft
                    ? 'left-0 bg-gradient-to-r from-[rgba(0,0,0,0.05)] to-transparent border-l-2 border-[#e3dac9]'
                    : 'right-0 bg-gradient-to-l from-[rgba(0,0,0,0.05)] to-transparent border-r-2 border-[#e3dac9]'
                }`}
            />

            {/* Diary Paper Background */}
            <div className={`absolute inset-0 z-0 ${className.includes('bg-') ? '' : 'diary-paper'}`}></div>

            {/* Inner Content Padding */}
            <div className="relative z-10 h-full p-8 md:p-12 flex flex-col font-handwriting">
                {/* Date Header */}
                {date && (
                    <div className={`w-full flex ${isLeft ? 'justify-start' : 'justify-end'} mb-4`}>
                        <div className="border-b-2 border-red-800/30 text-red-800/70 text-lg transform -rotate-1">
                            {date}
                        </div>
                    </div>
                )}

                {children}

                {/* Page Number */}
                <div className="mt-auto text-center text-xs text-stone-400 font-serif">
                    {number}
                </div>
            </div>
        </div>
    );
});

export default BookPage;
