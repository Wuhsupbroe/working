import React, { useState, useRef } from 'react';

interface FAQItemProps {
    question: string;
    children: React.ReactNode;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);

    const toggleOpen = () => {
        setIsOpen(!isOpen);
    };
    
    return (
        <div className="border-b border-gray-700">
            <button 
                onClick={toggleOpen}
                className="flex justify-between items-center w-full py-5 text-left text-lg font-semibold text-white"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${question.replace(/\s+/g, '-')}`}
            >
                <span>{question}</span>
                <svg className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            <div 
                ref={contentRef}
                id={`faq-answer-${question.replace(/\s+/g, '-')}`}
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{ maxHeight: isOpen && contentRef.current ? `${contentRef.current.scrollHeight}px` : '0px' }}
            >
                <div className="pt-2 pb-5 pr-4 text-gray-300">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default FAQItem;