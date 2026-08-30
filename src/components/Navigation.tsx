import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Sprout,
  TrendingUp,
  Database,
  MessageCircle,
  HelpCircle,
  Globe,
  Wifi,
  WifiOff,
  Moon,
  Sun,
} from "lucide-react";
import { useApp } from "../hooks/useApp";
import GoogleTranslate from "../hooks/GoogleTranslate";

const Navigation: React.FC = () => {  
  const location = useLocation();
  const { state, dispatch } = useApp();

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    {
      path: "/crop-recommendation",
      icon: Sprout,
      label: "Crop Recommendation",
    },
    {
      path: "/yield-forecast",
      icon: TrendingUp,
      label: "Yield Forecast",
    },
    {
      path: "/data-management",
      icon: Database,
      label: "Data Management",
    },
    { path: "/chat-support", icon: MessageCircle, label: "Chat Support" },
    { path: "/help", icon: HelpCircle, label: "Help & Support" },
  ];

  

  const toggleDarkMode = () => {
    dispatch({ type: "TOGGLE_DARK_MODE" });
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-lg border-b-2 border-green-100 dark:border-gray-700">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-evenly items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Sprout className="h-8 w-8 text-green-600 dark:text-green-400" />
              <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
                AgriSmart
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center">
            <div className="flex items-center space-x-6">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? "text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20"
                        : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Online/Offline Status */}
            <div className="flex items-center space-x-1">
              {state.isOnline ? (
                <Wifi className="h-4 w-4 text-green-500" />
              ) : (
                <WifiOff className="h-4 w-4 text-red-500" />
              )}
              <span className="text-xs text-gray-600 dark:text-gray-400">
                {state.isOnline ? "Online" : "Offline"}
              </span>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {state.isDarkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            {/* Language Selector */}
            <div className="relative">
              
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50 dark:bg-gray-800">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? "text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20"
                    : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
