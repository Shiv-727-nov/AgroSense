interface ChatAPIResponse {
  message: string;
  confidence?: number;
  suggestions?: string[];
  imageAnalysis?: {
    cropType?: string;
    healthStatus?: string;
    issues?: string[];
    recommendations?: string[];
  };
}

interface ChatRequest {
  message: string;
  context?: string;
  imageData?: string; // base64 encoded image
  userId?: string;
  sessionId?: string;
}

class ChatService {
  private baseURL: string;
  private apiKey: string;
  private sessionId: string;

  constructor() {
    this.baseURL = import.meta.env.VITE_CHAT_API_URL || 'https://openrouter.ai/api/v1';
    this.apiKey = import.meta.env.VITE_OPENAI_API_KEY || '';
    this.sessionId = this.generateSessionId();
    console.log('Chat service initialized with session:', this.sessionId);
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  async sendMessage(request: ChatRequest): Promise<ChatAPIResponse> {
    try {
      // OpenAI ChatGPT API implementation
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'AgriSmart - Agricultural Assistant',
        },
        body: JSON.stringify({
          model: 'anthropic/claude-3-haiku',
          messages: [
            {
              role: 'system',
              content: 'You are an agricultural expert assistant helping farmers with crop recommendations, pest control, farming techniques, soil management, irrigation, fertilizers, and general farming advice. Provide practical, actionable advice.'
            },
            {
              role: 'user',
              content: request.message
            }
          ],
          max_tokens: 500,
          temperature: 0.7
        }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return {
        message: data.choices[0].message.content,
        confidence: 0.9,
        suggestions: this.generateSuggestions(request.message)
      };
    } catch (error) {
      console.error('Chat API Error:', error);
      throw error;
    }
  }

  async analyzeImage(imageFile: File, userMessage?: string): Promise<ChatAPIResponse> {
    try {
      // Note: Using imageFile for future implementation
      console.log('Image uploaded:', imageFile.name);
      
      const analysisPrompt = userMessage 
        ? `Analyze this crop/plant image. User context: "${userMessage}". Look for diseases, pests, nutritional deficiencies, or health issues. Identify the crop type if possible and provide specific agricultural recommendations.`
        : 'Analyze this crop/plant image for diseases, pests, nutritional deficiencies, or health issues. Identify the crop type if possible and provide specific agricultural recommendations.';
      
      // For OpenRouter, we'll use a text-only model and describe what we would do with the image
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'AgriSmart - Agricultural Assistant',
        },
        body: JSON.stringify({
          model: 'anthropic/claude-3-haiku',
          messages: [
            {
              role: 'system',
              content: 'You are an agricultural expert. A farmer has uploaded an image for analysis. Provide helpful agricultural advice and recommendations as if you analyzed the image.'
            },
            {
              role: 'user',
              content: `${analysisPrompt} 

Since I cannot actually see the image in this demo, please provide general guidance on crop image analysis and common issues to look for. Include advice on identifying crop diseases, pests, and health problems that farmers commonly encounter.`
            }
          ],
          max_tokens: 600,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        throw new Error(`Image Analysis Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      const analysisText = data.choices[0].message.content;
      
      return {
        message: analysisText,
        confidence: 0.85,
        imageAnalysis: this.parseImageAnalysis(analysisText),
        suggestions: ['Upload another image', 'Ask about treatment', 'Get prevention tips']
      };
    } catch (error) {
      console.error('Image Analysis Error:', error);
      throw error;
    }
  }

  // Fallback for when API is unavailable
  async getOfflineResponse(message: string): Promise<ChatAPIResponse> {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('crop') || lowerMessage.includes('recommend')) {
      return {
        message: 'For crop recommendations, I need to know your soil type, location, and current season. You can also use our Crop Recommendation tool for detailed analysis.',
        confidence: 0.8,
        suggestions: ['Check soil type', 'Consider weather conditions', 'Use recommendation tool']
      };
    } else if (lowerMessage.includes('pest') || lowerMessage.includes('disease')) {
      return {
        message: 'Pest and disease management is crucial. Can you describe symptoms or upload an image for better diagnosis?',
        confidence: 0.85,
        suggestions: ['Upload plant image', 'Describe symptoms', 'Check common pests']
      };
    } else if (lowerMessage.includes('fertilizer') || lowerMessage.includes('nutrients')) {
      return {
        message: 'Proper fertilization depends on crop type, soil conditions, and growth stage. Consider getting a soil test for specific nutrient recommendations.',
        confidence: 0.8,
        suggestions: ['Soil testing', 'Organic options', 'Application timing']
      };
    } else if (lowerMessage.includes('irrigation') || lowerMessage.includes('water')) {
      return {
        message: 'Water management varies by crop and climate. Consider factors like soil moisture, weather patterns, and plant growth stage.',
        confidence: 0.8,
        suggestions: ['Check soil moisture', 'Weather forecast', 'Efficient irrigation methods']
      };
    } else {
      return {
        message: 'I understand you\'re asking about farming. Could you be more specific? I can help with crops, pests, fertilization, irrigation, and more.',
        confidence: 0.7,
        suggestions: ['Ask about crops', 'Pest control', 'Fertilizer advice', 'Irrigation help']
      };
    }
  }

  // Note: This method is kept for future image analysis implementation
  // private async fileToBase64(file: File): Promise<string> {
  //   return new Promise((resolve, reject) => {
  //     const reader = new FileReader();
  //     reader.readAsDataURL(file);
  //     reader.onload = () => {
  //       const base64 = reader.result as string;
  //       resolve(base64.split(',')[1]);
  //     };
  //     reader.onerror = error => reject(error);
  //   });
  // }

  private generateSuggestions(message: string): string[] {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('pest') || lowerMessage.includes('disease')) {
      return ['Upload plant image', 'Describe symptoms', 'Prevention methods'];
    } else if (lowerMessage.includes('crop') || lowerMessage.includes('plant')) {
      return ['Soil requirements', 'Best planting time', 'Care instructions'];
    } else if (lowerMessage.includes('fertilizer')) {
      return ['Organic options', 'Application schedule', 'Nutrient deficiency signs'];
    } else {
      return ['More details needed', 'Related farming tips', 'Ask follow-up question'];
    }
  }

  private parseImageAnalysis(analysisText: string): ChatAPIResponse['imageAnalysis'] {
    // Simple parsing logic - in a real app, you might use more sophisticated NLP
    const lines = analysisText.toLowerCase();
    
    return {
      cropType: lines.includes('tomato') ? 'Tomato' : 
                lines.includes('corn') ? 'Corn' :
                lines.includes('wheat') ? 'Wheat' :
                lines.includes('rice') ? 'Rice' : 'Unknown',
      healthStatus: lines.includes('healthy') ? 'Healthy' :
                   lines.includes('disease') || lines.includes('sick') ? 'Diseased' :
                   lines.includes('pest') ? 'Pest damage' : 'Needs attention',
      issues: this.extractIssues(analysisText),
      recommendations: this.extractRecommendations(analysisText)
    };
  }

  private extractIssues(text: string): string[] {
    const issues = [];
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('aphid')) issues.push('Aphid infestation');
    if (lowerText.includes('fungus') || lowerText.includes('mold')) issues.push('Fungal infection');
    if (lowerText.includes('wilt')) issues.push('Wilting');
    if (lowerText.includes('yellow') && lowerText.includes('leaves')) issues.push('Yellowing leaves');
    if (lowerText.includes('spots')) issues.push('Leaf spots');
    
    return issues.length > 0 ? issues : ['General health assessment needed'];
  }

  private extractRecommendations(text: string): string[] {
    const recommendations = [];
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('spray') || lowerText.includes('pesticide')) {
      recommendations.push('Apply appropriate pesticide');
    }
    if (lowerText.includes('water') && lowerText.includes('less')) {
      recommendations.push('Reduce watering frequency');
    }
    if (lowerText.includes('water') && lowerText.includes('more')) {
      recommendations.push('Increase watering');
    }
    if (lowerText.includes('fertilizer')) {
      recommendations.push('Apply balanced fertilizer');
    }
    if (lowerText.includes('prune')) {
      recommendations.push('Prune affected areas');
    }
    
    return recommendations.length > 0 ? recommendations : ['Monitor plant condition', 'Consult local agricultural expert'];
  }
}

export const chatService = new ChatService();
export type { ChatAPIResponse, ChatRequest };
