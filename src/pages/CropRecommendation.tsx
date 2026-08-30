import React, { useState } from 'react';
import { 
  MapPin, 
  Thermometer, 
  Droplets, 
  Leaf, 
  TrendingUp, 
  IndianRupee, 
  Award,
  Loader2,
  CheckCircle
} from 'lucide-react';
import { useApp } from '../hooks/useApp';
import type { CropRecommendation } from '../types';

const CropRecommendationPage: React.FC = () => {
  const { dispatch } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    soilType: '',
    location: '',
    season: '',
    rainfall: '',
    temperature: '',
    resources: [] as string[],
    farmSize: '',
    budget: ''
  });
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);

  const soilTypes = [
    'Clay Soil',
    'Sandy Soil',
    'Loamy Soil',
    'Silt Soil',
    'Peaty Soil',
    'Chalky Soil'
  ];

  const seasons = [
    'Spring',
    'Summer',
    'Monsoon',
    'Autumn',
    'Winter'
  ];

  const availableResources = [
    'Irrigation System',
    'Fertilizers',
    'Pesticides',
    'Farm Equipment',
    'Seeds',
    'Labor'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleResourceChange = (resource: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      resources: checked
        ? [...prev.resources, resource]
        : prev.resources.filter(r => r !== resource)
    }));
  };

  const generateRecommendations = async () => {
    setIsLoading(true);
    
    // Simulate API call with mock data
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockRecommendations: CropRecommendation[] = [
      {
        id: '1',
        cropName: 'Rice',
        confidence: 92,
        reasons: [
          'Optimal soil type for rice cultivation',
          'Suitable rainfall patterns',
          'Good market demand'
        ],
        expectedYield: 4.5,
        profitMargin: 35,
        sustainabilityScore: 78
      },
      {
        id: '2',
        cropName: 'Wheat',
        confidence: 87,
        reasons: [
          'Compatible with current season',
          'Available irrigation resources',
          'High market price'
        ],
        expectedYield: 3.2,
        profitMargin: 42,
        sustainabilityScore: 82
      },
      {
        id: '3',
        cropName: 'Sugarcane',
        confidence: 75,
        reasons: [
          'Good soil moisture retention',
          'Available processing facilities nearby',
          'Long-term crop stability'
        ],
        expectedYield: 65,
        profitMargin: 28,
        sustainabilityScore: 65
      }
    ];

    setRecommendations(mockRecommendations);
    dispatch({ type: 'SET_RECOMMENDATIONS', payload: mockRecommendations });
    setIsLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generateRecommendations();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Crop Recommendation Engine
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Get AI-powered crop recommendations based on your soil, climate, and farming conditions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Soil Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <Leaf className="inline h-4 w-4 mr-1" />
                      Soil Type
                    </label>
                    <select
                      name="soilType"
                      value={formData.soilType}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    >
                      <option value="">Select soil type</option>
                      {soilTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <MapPin className="inline h-4 w-4 mr-1" />
                      Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="Enter your location"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                  </div>

                  {/* Season */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Season
                    </label>
                    <select
                      name="season"
                      value={formData.season}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    >
                      <option value="">Select season</option>
                      {seasons.map(season => (
                        <option key={season} value={season}>{season}</option>
                      ))}
                    </select>
                  </div>

                  {/* Rainfall */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <Droplets className="inline h-4 w-4 mr-1" />
                      Average Rainfall (mm)
                    </label>
                    <input
                      type="number"
                      name="rainfall"
                      value={formData.rainfall}
                      onChange={handleInputChange}
                      placeholder="Annual rainfall"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                  </div>

                  {/* Temperature */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      <Thermometer className="inline h-4 w-4 mr-1" />
                      Average Temperature (°C)
                    </label>
                    <input
                      type="number"
                      name="temperature"
                      value={formData.temperature}
                      onChange={handleInputChange}
                      placeholder="Average temperature"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                  </div>

                  {/* Farm Size */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Farm Size (acres)
                    </label>
                    <input
                      type="number"
                      name="farmSize"
                      value={formData.farmSize}
                      onChange={handleInputChange}
                      placeholder="Farm size in acres"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      required
                    />
                  </div>
                </div>

                {/* Available Resources */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Available Resources
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {availableResources.map(resource => (
                      <label key={resource} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.resources.includes(resource)}
                          onChange={(e) => handleResourceChange(resource, e.target.checked)}
                          className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{resource}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5 mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    'Get Crop Recommendations'
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Recommendations */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Crop Recommendations
              </h3>
              
              {recommendations.length === 0 ? (
                <div className="text-center py-8">
                  <Leaf className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400">
                    Fill out the form to get personalized crop recommendations
                  </p>
                </div>
              ) : (
                <div className="space-y-4 ">
                  {recommendations.map((rec) => (
                    <div key={rec.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white">{rec.cropName}</h4>
                        <div className="flex items-center space-x-1">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-sm font-medium text-green-600 dark:text-green-400">
                            {rec.confidence}%
                          </span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
                        <div className="text-center p-2 bg-blue-50 dark:bg-blue-900/30 rounded">
                          <TrendingUp className="h-4 w-4 mx-auto text-blue-600 dark:text-blue-400 mb-1" />
                          <div className="font-medium text-gray-900 dark:text-white">{rec.expectedYield}t/ha</div>
                          <div className="text-gray-600 dark:text-gray-400">Yield</div>
                        </div>
                        <div className="text-center p-2 bg-green-50 dark:bg-green-900/30 rounded">
                          <IndianRupee className="h-4 w-4 mx-auto text-green-600 dark:text-green-400 mb-1" />
                          <div className="font-medium text-gray-900 dark:text-white">{rec.profitMargin}%</div>
                          <div className="text-gray-600 dark:text-gray-400">Profit</div>
                        </div>
                        <div className="text-center p-2 bg-purple-50 dark:bg-purple-900/30 rounded">
                          <Award className="h-4 w-4 mx-auto text-purple-600 dark:text-purple-400 mb-1" />
                          <div className="font-medium text-gray-900 dark:text-white">{rec.sustainabilityScore}</div>
                          <div className="text-gray-600 dark:text-gray-400">Sustainability</div>
                        </div>
                      </div>
                      
                      <div className="text-xs text-gray-600 dark:text-gray-300">
                        <strong>Reasons:</strong>
                        <ul className="mt-1 space-y-1">
                          {rec.reasons.map((reason, i) => (
                            <li key={i} className="flex items-start">
                              <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                              {reason}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropRecommendationPage;
