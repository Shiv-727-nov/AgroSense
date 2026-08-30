import { useEffect } from "react";
import React from 'react'

// Declare global types for Google Translate
declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement: new (options: { pageLanguage: string; [key: string]: unknown }, elementId: string) => void;
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

const GoogleTranslate: React.FC = () => {
    
    useEffect(() => {
        // Check if script is already loaded
        if (document.querySelector('script[src*="translate.google.com"]')) {
            return;
        }

        const script = document.createElement('script');
        script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        
        // Define the callback function before loading the script
        window.googleTranslateElementInit = () => {
            if (window.google && window.google.translate) {
                new window.google.translate.TranslateElement(
                    { pageLanguage: 'en' }, 
                    'google_translate_element'
                );
                
                // Add custom styles after widget loads
                setTimeout(() => {
                    const style = document.createElement('style');
                    style.textContent = `
                        .goog-te-gadget {
                            font-family: inherit !important;
                            font-size: 12px !important;
                        }
                        .goog-te-gadget-simple {
                            background-color: transparent !important;
                            border: 1px solid #d1d5db !important;
                            padding: 4px 8px !important;
                            border-radius: 6px !important;
                            font-size: 12px !important;
                        }
                        .goog-te-gadget-simple:hover {
                            border-color: #10b981 !important;
                        }
                        .goog-te-gadget-simple .goog-te-menu-value {
                            color: inherit !important;
                        }
                        .goog-te-gadget-simple .goog-te-menu-value span {
                            color: inherit !important;
                        }
                        .dark .goog-te-gadget-simple {
                            border-color: #4b5563 !important;
                            background-color: transparent !important;
                        }
                        .dark .goog-te-gadget-simple .goog-te-menu-value {
                            color: #d1d5db !important;
                        }
                        .dark .goog-te-gadget-simple .goog-te-menu-value span {
                            color: #d1d5db !important;
                        }
                    `;
                    document.head.appendChild(style);
                }, 100);
            }
        };

        document.body.appendChild(script);

        // Cleanup function
        return () => {
            // Remove the script when component unmounts
            const existingScript = document.querySelector('script[src*="translate.google.com"]');
            if (existingScript) {
                existingScript.remove();
            }
            // Clean up the global function
            if (window.googleTranslateElementInit) {
                window.googleTranslateElementInit = undefined;
            }
        };
    }, []); // Empty dependency array to run only once

    return (
        <div 
            id="google_translate_element" 
            className="google-translate-widget"
            style={{
                fontSize: '12px',
                minWidth: '120px'
            }}
        ></div>
    );
};

export default GoogleTranslate;