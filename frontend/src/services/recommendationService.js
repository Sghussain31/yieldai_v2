import apiRequest from './api';

export const recommendationService = {
  getRecommendation: async (nitrogen, phosphorus, potassium) => {
    try {
      const response = await apiRequest('predict', 'POST', { nitrogen, phosphorus, potassium });
      // The backend returns a dictionary with the predicted yield
      const predictedYieldKey = Object.keys(response)[0]; // Get the dynamic key
      const predictedYield = response[predictedYieldKey];
      
      // For now, let's return a structured response similar to the old mock
      // This will need to be refined based on actual backend response and UI needs
      return {
        crop: `Predicted yield: ${predictedYield}. Further crop-specific advice based on your inputs will be provided soon.`,
        fertilizer: `Fertilizer recommendations will be based on detailed soil analysis.`,
        predictedYield: predictedYield,
      };
    } catch (error) {
      console.error('Error fetching recommendation:', error);
      throw error;
    }
  },
};

