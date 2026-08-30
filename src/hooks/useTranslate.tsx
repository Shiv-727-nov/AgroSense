import { useEffect } from "react";
import React from 'react'

// Declare global types for Google Translate
declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement: new (options: { pageLanguage: string }, elementId: string) => void;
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
        <div id="google_translate_element"></div>
    );
};

export default GoogleTranslate;