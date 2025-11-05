// Legacy Superdev integrations removed. These are placeholders so other parts
// of the app that import from this module won't crash. Replace with real
// implementations when integrating a backend or third-party service.

export const core: Record<string, unknown> | null = null;

export const uploadFile = async () => {
  throw new Error('uploadFile not implemented. Remove or implement this integration.');
};

export const invokeLLM = async ({ prompt, add_context_from_internet, response_json_schema }: { prompt: string; add_context_from_internet?: boolean; response_json_schema?: Record<string, unknown> }) => {
  // Mock implementation for demo purposes
  // In a real implementation, this would call the actual LLM service
  console.log('Mock LLM called with prompt:', prompt);

  // Return a mock response based on the expected schema
  const mockResponse = {
    destinations: [
      {
        name: "Manali",
        description: "Beautiful hill station in Himachal Pradesh",
        image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        best_time: "March to June, September to December",
        highlights: ["Rohtang Pass", "Solang Valley", "Old Manali", "Hadimba Temple"],
        weather_info: "Pleasant summers, cold winters with snowfall",
        altitude: "2,050 meters",
        famous_for: ["Adventure sports", "Snow activities", "Scenic beauty"]
      }
    ],
    hotels: [
      {
        name: "The Himalayan",
        location: "Manali",
        price_per_night: 5000,
        rating: 4.3,
        image_url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
        amenities: ["Mountain View", "Heating", "Restaurant", "WiFi"],
        description: "Cozy mountain resort with stunning valley views",
        budget_category: "mid-range",
        booking_link: "https://example.com"
      }
    ],
    attractions: [
      {
        name: "Rohtang Pass",
        location: "Manali",
        type: "Natural",
        image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        entry_fee: 50,
        best_time: "May to October",
        description: "High mountain pass with snow activities",
        crowd_level: "High in summer",
        best_months: ["May", "June", "September"]
      }
    ],
    itinerary: [
      {
        day: 1,
        location: "Manali",
        theme: "Arrival & Local Exploration",
        weather_note: "Check weather conditions",
        activities: [
          {
            time: "10:00 AM",
            activity: "Arrival and Check-in",
            description: "Arrive at destination and check into hotel",
            duration: "2 hours",
            cost: 0,
            crowd_level: "Low",
            tips: "Book early for better rates"
          }
        ]
      }
    ],
    route_info: {
      total_distance: "500 km",
      transport_cost: 8000,
      best_route: "Delhi to Manali via NH44",
      travel_time: "12 hours",
      transport_options: ["Bus", "Car", "Flight to Bhuntar then taxi"]
    },
    local_cuisine: [
      {
        dish: "Siddu",
        location: "Local restaurants in Manali",
        image_url: "https://images.unsplash.com/photo-food",
        price_range: "₹200-400",
        description: "Traditional Himachali steamed bread with ghee"
      }
    ],
    crowd_calendar: [
      {
        month: "January",
        crowd_level: "Low",
        weather: "Cold and snowy",
        pros: ["Less crowded", "Snow activities"],
        cons: ["Very cold", "Limited activities"]
      }
    ],
    estimated_budget: {
      accommodation: 25000,
      transport: 8000,
      food: 10000,
      activities: 12000,
      total: 55000
    },
    local_tips: [
      "Carry warm clothes",
      "Book hotels in advance during peak season",
      "Try local Himachali cuisine",
      "Respect local customs and traditions"
    ]
  };

  return mockResponse;
};

export const generateImage = async () => {
  throw new Error('generateImage not implemented. Remove or implement this integration.');
};

export const getUploadedFile = async () => {
  throw new Error('getUploadedFile not implemented. Remove or implement this integration.');
};

export const sendEmail = async () => {
  throw new Error('sendEmail not implemented. Remove or implement this integration.');
};

export const extractDataFromUploadedFile = async () => {
  throw new Error('extractDataFromUploadedFile not implemented. Remove or implement this integration.');
};
