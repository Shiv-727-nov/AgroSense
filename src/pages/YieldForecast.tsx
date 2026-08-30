import React, { useState } from 'react';
import { 
  TrendingUp, 
  IndianRupee, 
  Award, 
  Calendar,
  BarChart3,
  PieChart,
  AlertTriangle,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { useApp } from '../hooks/useApp';
import type { YieldForecast } from '../types';

const YieldForecastPage: React.FC = () => {
  const { dispatch } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState('');
  const [farmData, setFarmData] = useState({
    cropVariety: '',
    plantingDate: '',
    harvestDate: '',
    farmSize: '',
    investmentAmount: '',
    expectedPrice: ''
  });
  const [forecast, setForecast] = useState<YieldForecast | null>(null);

  const cropOptions = [
    'Rice', 'Wheat', 'Corn', 'Sugarcane', 'Cotton', 'Soybean', 'Barley', 'Oats'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFarmData(prev => ({ ...prev, [name]: value }));
  };

  const generateForecast = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockForecast: YieldForecast = {
      id: '1',
      cropName: selectedCrop,
      expectedYield: Math.round((Math.random() * 5 + 2) * 100) / 100,
      profitMargin: Math.round((Math.random() * 40 + 15) * 100) / 100,
      sustainabilityScore: Math.round((Math.random() * 30 + 70) * 100) / 100,
      marketPrice: Math.round((Math.random() * 50 + 100) * 100) / 100,
      riskFactors: [
        'Weather variability',
        'Market price fluctuations',
        'Pest and disease pressure'
      ]
    };

    setForecast(mockForecast);
    dispatch({ type: 'SET_FORECASTS', payload: [mockForecast] });
    setIsLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generateForecast();
  };

  const getMarginColor = (margin: number) => {
    if (margin >= 35) return 'text-green-600';
    if (margin >= 20) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSustainabilityColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Yield & Profit Forecasting
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Predict your crop yields, analyze profit potential, and make data-driven farming decisions with our advanced forecasting tools.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Farm Information
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Crop Type
                </label>
                <select
                  value={selectedCrop}
                  onChange={(e) => setSelectedCrop(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  required
                >
                  <option value="">Select a crop</option>
                  {cropOptions.map(crop => (
                    <option key={crop} value={crop}>{crop}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Crop Variety
                </label>
                <input
                  type="text"
                  name="cropVariety"
                  value={farmData.cropVariety}
                  onChange={handleInputChange}
                  placeholder="e.g., Basmati, Hybrid variety"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Planting Date
                  </label>
                  <input
                    type="date"
                    name="plantingDate"
                    value={farmData.plantingDate}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Expected Harvest Date
                  </label>
                  <input
                    type="date"
                    name="harvestDate"
                    value={farmData.harvestDate}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Farm Size (acres)
                  </label>
                  <input
                    type="number"
                    name="farmSize"
                    value={farmData.farmSize}
                    onChange={handleInputChange}
                    placeholder="Enter farm size"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Total Investment (₹)
                  </label>
                  <input
                    type="number"
                    name="investmentAmount"
                    value={farmData.investmentAmount}
                    onChange={handleInputChange}
                    placeholder="Enter total investment"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Expected Market Price (₹/ton)
                </label>
                <input
                  type="number"
                  name="expectedPrice"
                  value={farmData.expectedPrice}
                  onChange={handleInputChange}
                  placeholder="Enter expected price per ton"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5 mr-2" />
                    Calculating Forecast...
                  </>
                ) : (
                  'Generate Forecast'
                )}
              </button>
            </form>
          </div>

          {/* Forecast Results */}
          <div className="space-y-6">
            {forecast ? (
              <>
                {/* Key Metrics */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Forecast Summary
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-blue-600">
                        {forecast.expectedYield}t/ha
                      </div>
                      <div className="text-sm text-gray-600">Expected Yield</div>
                    </div>

                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <IndianRupee className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <div className={`text-2xl font-bold ${getMarginColor(forecast.profitMargin)}`}>
                        {forecast.profitMargin}%
                      </div>
                      <div className="text-sm text-gray-600">Profit Margin</div>
                    </div>

                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <Award className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <div className={`text-2xl font-bold ${getSustainabilityColor(forecast.sustainabilityScore)}`}>
                        {forecast.sustainabilityScore}
                      </div>
                      <div className="text-sm text-gray-600">Sustainability Score</div>
                    </div>
                  </div>
                </div>

                {/* Financial Projections */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                    <PieChart className="h-5 w-5 mr-2" />
                    Financial Projections
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-700">
                      <span className="text-gray-700 dark:text-gray-300">Expected Revenue</span>
                      <span className="font-semibold text-green-600 dark:text-green-400">
                        ₹{(forecast.expectedYield * parseFloat(farmData.farmSize || '0') * forecast.marketPrice).toLocaleString()}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-700">
                      <span className="text-gray-700 dark:text-gray-300">Total Investment</span>
                      <span className="font-semibold text-red-600 dark:text-red-400">
                        ₹{parseFloat(farmData.investmentAmount || '0').toLocaleString()}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-700">
                      <span className="text-gray-700 dark:text-gray-300">Expected Profit</span>
                      <span className="font-semibold text-green-600 dark:text-green-400">
                        ₹{Math.round((forecast.expectedYield * parseFloat(farmData.farmSize || '0') * forecast.marketPrice) - parseFloat(farmData.investmentAmount || '0')).toLocaleString()}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center py-3">
                      <span className="text-gray-700 dark:text-gray-300">Market Price</span>
                      <span className="font-semibold text-gray-900 dark:text-gray-100">
                        ₹{forecast.marketPrice}/ton
                      </span>
                    </div>
                  </div>
                </div>

                {/* Risk Analysis */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Risk Analysis
                  </h3>
                  
                  <div className="space-y-3">
                    {forecast.riskFactors.map((risk, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                        <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{risk}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-gray-700 dark:text-gray-300">
                        <strong>Recommendation:</strong> Based on current data and market trends, 
                        this crop shows good potential for profitability. Consider diversifying 
                        with complementary crops to minimize risk and maximize overall returns.
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="text-center py-12">
                  <TrendingUp className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    No Forecast Available
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Fill out the farm information form to generate comprehensive yield and profit forecasts for your crop.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default YieldForecastPage;
