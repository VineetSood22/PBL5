import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { User, Trip } from '@/entities';
import { invokeLLM } from '@/integrations/core';
import { MapPin, Calendar, Users, Star, Heart, MessageCircle, Save, Navigation, Camera, Utensils, Bed, Clock, ArrowRight, ChevronDown, ChevronUp, TrendingUp, AlertTriangle, CheckCircle, Wallet, Route, Cloud } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const TripGeneration = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState(null);
  const [isGenerating, setIsGenerating] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [tripData, setTripData] = useState(null);
  const [destinations, setDestinations] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [attractions, setAttractions] = useState([]);
  const [itinerary, setItinerary] = useState([]);
  const [crowdData, setCrowdData] = useState([]);
  const [weatherInfo, setWeatherInfo] = useState([]);
  const [selectedHotels, setSelectedHotels] = useState({});
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [expandedDay, setExpandedDay] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);

  const formData = location.state?.formData;

  const steps = [
    'Analyzing your destination preferences...',
    'Finding best locations and attractions...',
    'Searching budget-appropriate accommodations...',
    'Discovering local experiences & activities...',
    'Creating personalized day-wise itinerary...',
    'Calculating optimal routes & transportation...',
    'Analyzing crowd patterns & best times...',
    'Finalizing your perfect trip plan!'
  ];

  const { user: firebaseUser } = useAuth();

  useEffect(() => {
    if (firebaseUser) {
      setUser({
        id: firebaseUser.uid,
        email: firebaseUser.email,
        full_name: firebaseUser.displayName,
        photo_url: firebaseUser.photoURL
      });
      if (formData) {
        generateTripPlan();
      } else {
        navigate('/trip-planner');
      }
    } else {
      navigate('/login', { state: { returnTo: '/trip-generation' } });
    }
  }, [firebaseUser]);

  const generateTripPlan = async () => {
    try {
      setIsGenerating(true);
      setGenerationProgress(0);
      
      // Simulate step progression with progress
      for (let i = 0; i < steps.length; i++) {
        setCurrentStep(i);
        setGenerationProgress((i + 1) / steps.length * 100);
        await new Promise(resolve => setTimeout(resolve, 2000));
      }

      // Generate comprehensive trip data based on actual destination
      const prompt = `
        Create a detailed, accurate travel plan for the destination: ${formData.to_locations} in India with the following requirements:

        Starting Location: ${formData.from_location}
        Destination: ${formData.to_locations}
        Duration: ${formData.duration_days} days
        Number of travelers: ${formData.travelers_count}
        Transport mode: ${formData.transport_mode}
        Interests: ${formData.interests.join(', ')}
        Budget preference: ${formData.budget_preference}

        IMPORTANT: Generate recommendations specifically for ${formData.to_locations}, not any other city.

        Please provide a comprehensive JSON response with the following structure:
        {
          "destinations": [
            {
              "name": "Actual destination name from user input",
              "description": "Accurate description of the destination",
              "image_url": "https://images.unsplash.com/photo-related-to-actual-destination",
              "best_time": "Best time to visit this specific place",
              "highlights": ["real attractions in this destination"],
              "weather_info": "Current season weather information",
              "altitude": "Altitude if mountain destination",
              "famous_for": ["what this place is actually famous for"]
            }
          ],
          "hotels": [
            {
              "name": "Real hotel name in the destination",
              "location": "Actual destination name",
              "price_per_night": "Price based on budget preference",
              "rating": 4.2,
              "image_url": "https://images.unsplash.com/photo-hotel-related",
              "amenities": ["relevant amenities"],
              "description": "Hotel description",
              "budget_category": "luxury/mid-range/budget based on user preference",
              "booking_link": "Sample booking reference"
            }
          ],
          "attractions": [
            {
              "name": "Real attraction in the destination",
              "location": "Actual destination",
              "type": "Historical/Natural/Adventure/Cultural",
              "image_url": "https://images.unsplash.com/photo-attraction",
              "entry_fee": "Actual entry fee",
              "best_time": "Best time to visit",
              "description": "Accurate description",
              "crowd_level": "High/Medium/Low",
              "best_months": ["months with less crowd"]
            }
          ],
          "itinerary": [
            {
              "day": 1,
              "location": "Actual destination",
              "theme": "Relevant theme for the destination",
              "weather_note": "Weather consideration for the day",
              "activities": [
                {
                  "time": "09:00 AM",
                  "activity": "Real activity in the destination",
                  "description": "Detailed description",
                  "duration": "2 hours",
                  "cost": "Cost based on budget preference",
                  "crowd_level": "Expected crowd level",
                  "tips": "Local tips for this activity"
                }
              ]
            }
          ],
          "route_info": {
            "total_distance": "Actual distance from starting point",
            "transport_cost": "Cost based on transport mode and budget",
            "best_route": "Actual route description",
            "travel_time": "Realistic travel time",
            "transport_options": ["available transport modes"]
          },
          "local_cuisine": [
            {
              "dish": "Local dish of the destination",
              "location": "Where to find in the destination",
              "image_url": "https://images.unsplash.com/photo-food",
              "price_range": "Price based on budget preference",
              "description": "Description of the dish"
            }
          ],
          "crowd_calendar": [
            {
              "month": "January",
              "crowd_level": "Low/Medium/High",
              "weather": "Weather description",
              "pros": ["advantages of visiting this month"],
              "cons": ["disadvantages"]
            }
          ],
          "estimated_budget": {
            "accommodation": "Based on budget preference",
            "transport": "Based on transport mode",
            "food": "Based on budget preference",
            "activities": "Based on activities",
            "total": "Total realistic cost"
          },
          "local_tips": [
            "Important local tips for the destination",
            "Cultural considerations",
            "Safety tips",
            "Best practices"
          ]
        }
      `;

      console.log('Generating trip for destination:', formData.to_locations);

      const response = await invokeLLM({
        prompt: prompt,
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            destinations: { type: "array" },
            hotels: { type: "array" },
            attractions: { type: "array" },
            itinerary: { type: "array" },
            route_info: { type: "object" },
            local_cuisine: { type: "array" },
            crowd_calendar: { type: "array" },
            estimated_budget: { type: "object" },
            local_tips: { type: "array" }
          }
        }
      });

      console.log('AI Response:', response);

      if (response && typeof response === 'object') {
        setDestinations(response.destinations || []);
        setHotels(response.hotels || []);
        setAttractions(response.attractions || []);
        setItinerary(response.itinerary || []);
        setCrowdData(response.crowd_calendar || []);
        setTripData(response);
      } else {
        // Fallback with destination-specific data
        createDestinationSpecificData();
      }

      setIsGenerating(false);
      
      // Initialize chat with destination-specific welcome
      setChatMessages([
        {
          type: 'bot',
          message: `Welcome! I'm your AI travel assistant for ${formData.to_locations}. I've created a personalized ${formData.duration_days}-day trip plan based on your ${formData.budget_preference} budget. Ask me anything about local attractions, best times to visit, or travel tips!`,
          timestamp: new Date()
        }
      ]);

    } catch (error) {
      console.error('Error generating trip:', error);
      createDestinationSpecificData();
      setIsGenerating(false);
    }
  };

  const createDestinationSpecificData = () => {
    const destination = formData.to_locations.toLowerCase();
    
    // Create destination-specific sample data
    let sampleData = {};
    
    if (destination.includes('manali')) {
      sampleData = {
        destinations: [{
          name: "Manali",
          description: "Beautiful hill station in Himachal Pradesh",
          image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          best_time: "March to June, September to December",
          highlights: ["Rohtang Pass", "Solang Valley", "Old Manali", "Hadimba Temple"],
          weather_info: "Pleasant summers, cold winters with snowfall",
          altitude: "2,050 meters",
          famous_for: ["Adventure sports", "Snow activities", "Scenic beauty"]
        }],
        hotels: [{
          name: "The Himalayan",
          location: "Manali",
          price_per_night: formData.budget_preference === 'luxury' ? 8000 : formData.budget_preference === 'budget' ? 2000 : 4000,
          rating: 4.3,
          image_url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
          amenities: ["Mountain View", "Heating", "Restaurant", "WiFi"],
          description: "Cozy mountain resort with stunning valley views"
        }],
        attractions: [{
          name: "Rohtang Pass",
          location: "Manali",
          type: "Natural",
          image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
          entry_fee: 50,
          best_time: "May to October",
          description: "High mountain pass with snow activities",
          crowd_level: "High in summer",
          best_months: ["May", "June", "September"]
        }]
      };
    } else if (destination.includes('goa')) {
      sampleData = {
        destinations: [{
          name: "Goa",
          description: "India's beach paradise",
          image_url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
          best_time: "November to March",
          highlights: ["Baga Beach", "Old Goa Churches", "Dudhsagar Falls"],
          weather_info: "Tropical climate with monsoons",
          famous_for: ["Beaches", "Nightlife", "Portuguese heritage"]
        }],
        hotels: [{
          name: "Taj Exotica Resort & Spa",
          location: "Goa",
          price_per_night: formData.budget_preference === 'luxury' ? 12000 : formData.budget_preference === 'budget' ? 3000 : 6000,
          rating: 4.6,
          image_url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
          amenities: ["Beach Access", "Pool", "Spa", "Restaurant"],
          description: "Luxury beachfront resort"
        }]
      };
    } else {
      // Generic data for other destinations
      sampleData = {
        destinations: [{
          name: formData.to_locations,
          description: `Beautiful destination in India`,
          image_url: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800",
          best_time: "October to March",
          highlights: ["Local attractions", "Cultural sites", "Natural beauty"],
          weather_info: "Pleasant weather most of the year"
        }],
        hotels: [{
          name: `Premium Hotel ${formData.to_locations}`,
          location: formData.to_locations,
          price_per_night: formData.budget_preference === 'luxury' ? 10000 : formData.budget_preference === 'budget' ? 2500 : 5000,
          rating: 4.2,
          image_url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
          amenities: ["WiFi", "Restaurant", "Room Service", "AC"],
          description: "Comfortable accommodation with modern amenities"
        }]
      };
    }

    // Set the data
    setDestinations(sampleData.destinations || []);
    setHotels(sampleData.hotels || []);
    setAttractions(sampleData.attractions || []);
    
    // Create sample itinerary
    const sampleItinerary = [{
      day: 1,
      location: formData.to_locations,
      theme: "Arrival & Local Exploration",
      weather_note: "Check weather conditions",
      activities: [{
        time: "10:00 AM",
        activity: "Arrival and Check-in",
        description: "Arrive at destination and check into hotel",
        duration: "2 hours",
        cost: 0,
        crowd_level: "Low",
        tips: "Book early for better rates"
      }]
    }];
    
    setItinerary(sampleItinerary);
    
    // Sample crowd data
    setCrowdData([
      { month: "January", crowd_level: "Low", weather: "Cool", pros: ["Less crowded", "Pleasant weather"], cons: ["Some activities may be closed"] },
      { month: "April", crowd_level: "Medium", weather: "Warm", pros: ["Good weather", "Most attractions open"], cons: ["Moderate crowds"] },
      { month: "July", crowd_level: "High", weather: "Monsoon", pros: ["Lush greenery"], cons: ["Heavy crowds", "Rain"] }
    ]);

    setTripData({
      estimated_budget: {
        accommodation: formData.budget_preference === 'luxury' ? 40000 : formData.budget_preference === 'budget' ? 15000 : 25000,
        transport: 8000,
        food: formData.budget_preference === 'luxury' ? 15000 : formData.budget_preference === 'budget' ? 6000 : 10000,
        activities: 12000,
        total: formData.budget_preference === 'luxury' ? 75000 : formData.budget_preference === 'budget' ? 41000 : 55000
      },
      route_info: {
        total_distance: "Calculating...",
        transport_cost: 8000,
        best_route: `${formData.from_location} to ${formData.to_locations}`,
        travel_time: "Depends on transport mode"
      },
      local_tips: [
        "Book accommodations in advance",
        "Carry appropriate clothing for the weather",
        "Try local cuisine",
        "Respect local customs"
      ]
    });
  };

  const handleHotelSelect = (hotelId, hotel) => {
    setSelectedHotels(prev => ({
      ...prev,
      [hotel.location]: hotel
    }));
    toast({
      title: "Hotel Selected!",
      description: `${hotel.name} has been added to your trip.`,
    });
  };

  const handleChatSend = async () => {
    if (!chatInput.trim()) return;

    const userMessage = {
      type: 'user',
      message: chatInput,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');

    try {
      const response = await invokeLLM({
        prompt: `You are a helpful travel assistant for a trip to ${formData.to_locations}. The user's budget preference is ${formData.budget_preference}. The user is asking: "${chatInput}". Provide a helpful, friendly response about their trip, destinations, activities, budget considerations, or travel tips. Keep it conversational and informative.`,
        add_context_from_internet: true
      });

      const botMessage = {
        type: 'bot',
        message: response || "I'm here to help with your trip planning! Feel free to ask me anything about your destinations, activities, budget tips, or travel advice.",
        timestamp: new Date()
      };

      setChatMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        type: 'bot',
        message: "I'm having trouble connecting right now, but I'm here to help! Try asking me about your itinerary, hotels, budget planning, or local attractions.",
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, errorMessage]);
    }
  };

  const handleSaveTrip = async () => {
    if (!user) {
      toast({
        title: "Please Login",
        description: "You need to be logged in to save trips.",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);

    try {
      const tripToSave = {
        title: `${formData.from_location} to ${formData.to_locations}`,
        user_id: user.id,
        from_location: formData.from_location,
        to_locations: formData.to_locations.split(',').map(loc => loc.trim()),
        duration_days: parseInt(formData.duration_days),
        travelers_count: parseInt(formData.travelers_count),
        transport_mode: formData.transport_mode || 'mixed',
        interests: formData.interests,
        budget_preference: formData.budget_preference,
        itinerary: JSON.stringify({
          destinations,
          hotels: selectedHotels,
          attractions,
          itinerary,
          route_info: tripData?.route_info,
          local_cuisine: tripData?.local_cuisine,
          crowd_calendar: crowdData,
          local_tips: tripData?.local_tips
        }),
        estimated_budget: tripData?.estimated_budget?.total || 50000,
        hotels: Object.values(selectedHotels),
        attractions: attractions,
        local_cuisine: tripData?.local_cuisine?.map(c => c.dish) || [],
        is_favorite: false
      };

      const savedTrip = await Trip.create(tripToSave);

      toast({
        title: "Trip Saved Successfully!",
        description: "Your trip has been saved to your dashboard. You can access it from 'My Trips' section.",
      });

      // Show success message with navigation options
      setTimeout(() => {
        const shouldGoToDashboard = window.confirm("Trip saved! Would you like to go to your dashboard to view all saved trips?");
        if (shouldGoToDashboard) {
          navigate('/my-trips');
        } else {
          navigate(`/trip-details/${savedTrip.id}`, { 
            state: { trip: savedTrip } 
          });
        }
      }, 1000);

    } catch (error) {
      console.error('Error saving trip:', error);
      toast({
        title: "Error",
        description: "Failed to save trip. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="mb-8">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-600 border-t-transparent mx-auto mb-6"></div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Creating Your Perfect Trip to {formData.to_locations}</h2>
              <p className="text-xl text-gray-600 mb-6">Our AI is analyzing the best options for your {formData.budget_preference} budget...</p>
              
              <div className="max-w-md mx-auto mb-6">
                <Progress value={generationProgress} className="h-3" />
                <p className="text-sm text-gray-500 mt-2">{Math.round(generationProgress)}% Complete</p>
              </div>
            </div>
            
            <div className="max-w-lg mx-auto">
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div 
                    key={index}
                    className={`flex items-center space-x-3 p-4 rounded-xl transition-all duration-700 transform ${
                      index <= currentStep 
                        ? 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 scale-105 shadow-md' 
                        : 'bg-gray-100 text-gray-500 scale-100'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500 ${
                      index < currentStep 
                        ? 'bg-green-500 text-white animate-bounce' 
                        : index === currentStep 
                        ? 'bg-blue-500 text-white animate-pulse' 
                        : 'bg-gray-300 text-gray-600'
                    }`}>
                      {index < currentStep ? '✓' : index + 1}
                    </div>
                    <span className="font-medium text-left">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Your Perfect Trip to {formData.to_locations}
          </h1>
          <p className="text-2xl text-gray-600 mb-4">
            {formData.duration_days} days of amazing experiences • {formData.budget_preference} budget
          </p>
          <div className="flex justify-center items-center space-x-6 text-sm text-gray-500">
            <span className="flex items-center"><Users className="h-4 w-4 mr-1" />{formData.travelers_count} travelers</span>
            <span className="flex items-center"><Calendar className="h-4 w-4 mr-1" />{formData.duration_days} days</span>
            <span className="flex items-center"><Wallet className="h-4 w-4 mr-1" />{formData.budget_preference} budget</span>
          </div>
        </div>

        {/* Quick Actions Bar */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-full shadow-lg p-2 flex space-x-2">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setExpandedDay(expandedDay === null ? 0 : null)}
              className="rounded-full"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Itinerary
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => document.getElementById('hotels')?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-full"
            >
              <Bed className="h-4 w-4 mr-2" />
              Hotels
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => document.getElementById('crowd-info')?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-full"
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Crowd Info
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsChatOpen(true)}
              className="rounded-full"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              AI Assistant
            </Button>
          </div>
        </div>

        {/* Destinations Overview with Enhanced Animation */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 flex items-center animate-slide-up">
            <MapPin className="h-10 w-10 text-blue-600 mr-4" />
            Your Destination
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {destinations.map((destination, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105 animate-scale-in">
                <div className="relative h-80">
                  <img 
                    src={destination.image_url} 
                    alt={destination.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="text-3xl font-bold mb-2">{destination.name}</h3>
                    <p className="text-lg opacity-90 mb-3">{destination.description}</p>
                    {destination.altitude && (
                      <Badge className="bg-blue-600 text-white mb-2">
                        Altitude: {destination.altitude}
                      </Badge>
                    )}
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>Best time: {destination.best_time}</span>
                    </div>
                    {destination.weather_info && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Cloud className="h-4 w-4" />
                        <span>{destination.weather_info}</span>
                      </div>
                    )}
                  </div>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Highlights:</h4>
                    <div className="flex flex-wrap gap-2">
                      {destination.highlights?.map((highlight, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {destination.famous_for && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Famous for:</h4>
                      <div className="flex flex-wrap gap-2">
                        {destination.famous_for.map((item, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Enhanced Hotels Section */}
        <section id="hotels" className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 flex items-center">
            <Bed className="h-10 w-10 text-green-600 mr-4" />
            Budget-Matched Hotels
            <Badge className="ml-4 bg-green-100 text-green-800">
              {formData.budget_preference} Category
            </Badge>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {hotels.map((hotel, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105">
                <div className="relative h-72">
                  <img 
                    src={hotel.image_url} 
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <Badge className="bg-green-600 text-white">
                      ⭐ {hotel.rating}
                    </Badge>
                    {hotel.budget_category && (
                      <Badge className="bg-blue-600 text-white">
                        {hotel.budget_category}
                      </Badge>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3 text-white">
                      <h3 className="text-xl font-bold">{hotel.name}</h3>
                      <p className="text-sm opacity-90 flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {hotel.location}
                      </p>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <div className="text-right">
                      <p className="text-3xl font-bold text-blue-600">₹{hotel.price_per_night?.toLocaleString()}</p>
                      <p className="text-sm text-gray-500">per night</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-gray-700">
                        Total: ₹{(hotel.price_per_night * formData.duration_days)?.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500">for {formData.duration_days} nights</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4">{hotel.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {hotel.amenities?.map((amenity, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex space-x-3">
                    <Button 
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                      onClick={() => handleHotelSelect(index, hotel)}
                    >
                      {selectedHotels[hotel.location] ? 'Selected ✓' : 'Select Hotel'}
                    </Button>
                    <Button variant="outline" className="px-4">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Enhanced Save Trip Section */}
        <div className="text-center mb-16">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 border border-green-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Save Your Trip?</h3>
            <p className="text-gray-600 mb-6">
              Save this personalized itinerary to your dashboard and access it anytime. 
              You can also share it with your travel companions!
            </p>
            <div className="flex justify-center space-x-4">
              <Button 
                size="lg"
                onClick={handleSaveTrip}
                disabled={isSaving}
                className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-4 text-lg rounded-xl shadow-lg"
              >
                {isSaving ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Saving Trip...</span>
                  </div>
                ) : (
                  <>
                    <Save className="h-5 w-5 mr-2" />
                    Save Trip to Dashboard
                  </>
                )}
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => navigate('/my-trips')}
                className="px-8 py-4 text-lg rounded-xl"
              >
                View My Trips
              </Button>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              💡 Tip: After saving, you can access all your trips from the "My Trips" section in the navigation menu
            </p>
          </div>
        </div>
      </div>

      {/* Enhanced AI Chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isChatOpen ? (
          <Button
            onClick={() => setIsChatOpen(true)}
            className="rounded-full w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-xl animate-bounce"
          >
            <MessageCircle className="h-8 w-8" />
          </Button>
        ) : (
          <Card className="w-80 h-96 shadow-2xl border-2 border-blue-200">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-lg">AI Travel Assistant</CardTitle>
                  <p className="text-xs opacity-90">Ask me about {formData.to_locations}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsChatOpen(false)}
                  className="text-white hover:bg-white/20 rounded-full"
                >
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0 flex flex-col h-80">
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
                {chatMessages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs p-3 rounded-2xl shadow-sm ${
                        msg.type === 'user'
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                          : 'bg-white text-gray-900 border'
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t bg-white">
                <div className="flex space-x-2">
                  <Input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about hotels, attractions, budget..."
                    onKeyPress={(e) => e.key === 'Enter' && handleChatSend()}
                    className="flex-1 rounded-full"
                  />
                  <Button onClick={handleChatSend} size="sm" className="rounded-full bg-blue-600 hover:bg-blue-700">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default TripGeneration;