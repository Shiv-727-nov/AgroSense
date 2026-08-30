import React, { useState } from 'react';
import { 
  HelpCircle, 
  Book, 
  MessageCircle, 
  Mail, 
  Phone,
  Video,
  ChevronDown,
  ChevronRight,
  Play,
  ExternalLink,
  Search
} from 'lucide-react';

const HelpSupportPage: React.FC = () => {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      question: 'How accurate are the crop recommendations?',
      answer: 'Our AI-powered system uses machine learning algorithms trained on extensive agricultural data, weather patterns, and soil analysis. The recommendations have an average accuracy rate of 92% based on user feedback and actual farming outcomes.'
    },
    {
      question: 'Can I use the platform offline?',
      answer: 'Yes! Our platform is designed to work offline. Once you\'ve downloaded the initial data and recommendations, you can access most features without an internet connection. Data will sync automatically when you\'re back online.'
    },
    {
      question: 'How do I interpret the sustainability scores?',
      answer: 'Sustainability scores range from 1-100 and consider factors like water usage, soil health impact, carbon footprint, and biodiversity effects. Scores above 70 indicate environmentally sustainable practices.'
    },
    {
      question: 'What data do I need to provide for accurate recommendations?',
      answer: 'For the most accurate recommendations, provide your location, soil type, available water sources, farm size, previous crop history, and any specific constraints or goals you have.'
    },
    {
      question: 'How often should I update my farm data?',
      answer: 'We recommend updating your farm data seasonally or whenever there are significant changes to your land, equipment, or farming practices. This ensures the most accurate recommendations.'
    },
    {
      question: 'Is my data secure and private?',
      answer: 'Absolutely. We use enterprise-grade encryption and follow strict data privacy protocols. Your farm data is never shared with third parties without your explicit consent.'
    },
    {
      question: 'What image formats are supported for crop analysis?',
      answer: 'We support JPEG, PNG, and WebP formats. For best results, upload high-resolution images (at least 1024x768) taken in good lighting conditions. Multiple angles can improve analysis accuracy.'
    },
    {
      question: 'How do I get weather data for my location?',
      answer: 'The platform automatically uses your location to provide accurate local weather data. You can also manually set your location for more precise forecasting.'
    }
  ];

  const tutorials = [
    {
      title: 'Getting Started with AgriSmart',
      duration: '5:30',
      thumbnail: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=300&h=200&fit=crop',
      description: 'Learn the basics of navigating the platform and setting up your profile'
    },
    {
      title: 'Setting Up Your Farm Profile',
      duration: '8:15',
      thumbnail: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=300&h=200&fit=crop',
      description: 'Complete guide to inputting your farm data for accurate recommendations'
    },
    {
      title: 'Understanding Crop Recommendations',
      duration: '12:45',
      thumbnail: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=200&fit=crop',
      description: 'How to interpret and implement AI-generated crop suggestions'
    },
    {
      title: 'Maximizing Yield Forecasts',
      duration: '10:20',
      thumbnail: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?w=300&h=200&fit=crop',
      description: 'Advanced tips for getting the most accurate yield predictions'
    },
    {
      title: 'Using Image Analysis',
      duration: '7:45',
      thumbnail: 'https://images.unsplash.com/photo-1493119508027-2b584f234d6c?w=300&h=200&fit=crop',
      description: 'Upload and analyze plant images for health assessment'
    },
    {
      title: 'Chat Support Features',
      duration: '6:30',
      thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=300&h=200&fit=crop',
      description: 'Get help through our AI-powered chat system'
    }
  ];

  const filteredFAQs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Help & Support Center
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Get the help you need to maximize your agricultural productivity
          </p>
        </div>

        {/* Quick Support Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
            <div className="flex justify-center items-center w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg mx-auto mb-4">
              <MessageCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">AI Chat Support</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">Get instant answers to your questions</p>
            <a 
              href="/chat-support" 
              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
            >
              Start Chat →
            </a>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
            <div className="flex justify-center items-center w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg mx-auto mb-4">
              <Book className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Video Tutorials</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">Step-by-step guides and tutorials</p>
            <a 
              href="#tutorials" 
              className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-medium"
            >
              Watch Now →
            </a>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
            <div className="flex justify-center items-center w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg mx-auto mb-4">
              <HelpCircle className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">FAQ</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">Find answers to common questions</p>
            <a 
              href="#faq" 
              className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium"
            >
              Browse FAQ →
            </a>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
            <div className="flex justify-center items-center w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg mx-auto mb-4">
              <Mail className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Contact Us</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">Reach out for personalized support</p>
            <a 
              href="#contact" 
              className="text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 font-medium"
            >
              Get in Touch →
            </a>
          </div>
        </div>

        {/* FAQ Section */}
        <section id="faq" className="mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Frequently Asked Questions
              </h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search FAQs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredFAQs.map((faq, index) => (
                <div key={index} className="p-6">
                  <button
                    onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                    className="flex justify-between items-center w-full text-left"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                      {faq.question}
                    </h3>
                    {expandedFAQ === index ? (
                      <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  {expandedFAQ === index && (
                    <div className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video Tutorials */}
        <section id="tutorials" className="mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Video Tutorials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tutorials.map((tutorial, index) => (
                <div key={index} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-4">
                    <img
                      src={tutorial.thumbnail}
                      alt={tutorial.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-opacity flex items-center justify-center">
                      <Play className="h-12 w-12 text-white" />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                      {tutorial.duration}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                    {tutorial.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {tutorial.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Support */}
        <section id="contact" className="mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Contact Support
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-4">
                <a
                  href="/chat-support"
                  className="flex items-center p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                >
                  <MessageCircle className="h-5 w-5 mr-3" />
                  <div>
                    <div className="font-medium">AI Chat Support</div>
                    <div className="text-xs text-blue-600 dark:text-blue-400">Available 24/7</div>
                  </div>
                </a>
                
                <a
                  href="mailto:support@agrismart.com"
                  className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                >
                  <Mail className="h-5 w-5 mr-3" />
                  <div>
                    <div className="font-medium">Email Support</div>
                    <div className="text-xs text-green-600 dark:text-green-400">Response within 2 hours</div>
                  </div>
                </a>
                
                <a
                  href="tel:+1-800-AGRI-HELP"
                  className="flex items-center p-3 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                >
                  <Phone className="h-5 w-5 mr-3" />
                  <div>
                    <div className="font-medium">Phone Support</div>
                    <div className="text-xs text-purple-600 dark:text-purple-400">Mon-Fri 9AM-6PM EST</div>
                  </div>
                </a>
                
                <a
                  href="#video"
                  className="flex items-center p-3 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
                >
                  <Video className="h-5 w-5 mr-3" />
                  <div>
                    <div className="font-medium">Video Consultation</div>
                    <div className="text-xs text-orange-600 dark:text-orange-400">Schedule with experts</div>
                  </div>
                </a>
              </div>
              
              <div>
                <form className="space-y-4">
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Subject
                    </label>
                    <select 
                      id="subject"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option>Crop Recommendations</option>
                      <option>Yield Forecasting</option>
                      <option>Technical Issues</option>
                      <option>Account Management</option>
                      <option>Feature Request</option>
                      <option>Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Describe your question or issue..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Resources */}
        <section className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Additional Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="#"
              className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-shadow"
            >
              <ExternalLink className="h-5 w-5 text-green-600 dark:text-green-400 mr-3" />
              <div>
                <div className="font-medium text-gray-900 dark:text-white">User Guide</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Complete platform documentation</div>
              </div>
            </a>
            
            <a
              href="#"
              className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-shadow"
            >
              <ExternalLink className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-3" />
              <div>
                <div className="font-medium text-gray-900 dark:text-white">API Documentation</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">For developers and integrations</div>
              </div>
            </a>
            
            <a
              href="#"
              className="flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg hover:shadow-md transition-shadow"
            >
              <ExternalLink className="h-5 w-5 text-purple-600 dark:text-purple-400 mr-3" />
              <div>
                <div className="font-medium text-gray-900 dark:text-white">Community Forum</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Connect with other farmers</div>
              </div>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HelpSupportPage;
