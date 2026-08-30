import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sprout, 
  TrendingUp, 
  Database, 
  Wifi, 
  Camera, 
  MessageSquare,
  Users,
  Award,
  BarChart3
} from 'lucide-react';



const Home: React.FC = () => {
  const features = [
    {
      icon: Sprout,
      title: "Smart Crop Recommendations",
      description: 'AI-powered crop suggestions based on your soil, weather, and resources',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      link: '/crop-recommendation'
    },
    {
      icon: TrendingUp,
      title: "Yield & Profit Forecasting",
      description: 'Predict yield, profit margins, and sustainability scores',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      link: '/yield-forecast'
    },
    {
      icon: Database,
      title: "Data Management",
      description: 'Store and manage your farm data with historical tracking',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      link: '/data-management'
    },
    {
      icon: Wifi,
      title: "Offline Access",
      description: 'Access your data and recommendations even without internet',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      link: '#'
    }
  ];

  const stats = [
    { icon: Users, value: '10,000+', label: 'Farmers Helped' },
    { icon: Award, value: '30%', label: 'Average Yield Increase' },
    { icon: BarChart3, value: '95%', label: 'Prediction Accuracy' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Smart Agriculture Platform
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Revolutionize your farming with AI-powered insights, data-driven decisions, and sustainable practices for better yields and profits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/crop-recommendation"
                className="inline-flex items-center px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-lg"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/help"
                className="inline-flex items-center px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg border-2 border-primary-600 hover:bg-primary-50 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-20 h-20 bg-green-200 rounded-full opacity-20 animate-bounce"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-12 h-12 bg-yellow-200 rounded-full opacity-20 animate-bounce"></div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Comprehensive Agricultural Solutions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our platform combines AI, data analytics, and agricultural expertise to help you make informed farming decisions and maximize your productivity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  to={feature.link}
                  className="group p-6 bg-white dark:bg-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-600 hover:border-primary-200 dark:hover:border-primary-400"
                >
                  <div className={`inline-flex p-3 rounded-lg ${feature.bgColor} mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-white">
                  <div className="inline-flex p-3 bg-white bg-opacity-20 rounded-lg mb-4">
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-primary-100">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Additional Features */}
      <div className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white dark:bg-gray-700 rounded-xl shadow-lg">
              <Camera className="h-12 w-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Image Analysis
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Upload photos of your crops, soil, or pest issues for instant AI-powered analysis and personalized recommendations.
              </p>
            </div>

            <div className="text-center p-8 bg-white dark:bg-gray-700 rounded-xl shadow-lg">
              <MessageSquare className="h-12 w-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                AI Chat Support
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Get instant answers to your farming questions through our intelligent AI-powered chat system available 24/7.
              </p>
            </div>

            <div className="text-center p-8 bg-white dark:bg-gray-700 rounded-xl shadow-lg">
              <Wifi className="h-12 w-12 text-purple-600 dark:text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Offline Capability
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Access your data and get recommendations even in remote areas with poor internet connectivity or no signal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
