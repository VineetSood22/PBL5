import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { User, Trip } from '@/entities';
import { invokeLLM } from '@/integrations/core';
import { MapPin, Calendar, Users, Plane, Train, Bus, Car, Heart, Mountain, Camera, Utensils, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function TripPlanner() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { user: firebaseUser } = useAuth();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    from_location: '',
    to_locations: '',
    duration_days: '',
    travelers_count: '2',
    transport_mode: '',
    interests: [],
    budget_preference: 'mid-range',
    accommodation_type: 'hotels',
    trip_type: 'leisure'
  });

  useEffect(() => {
    if (firebaseUser) {
      setUser({
        id: firebaseUser.uid,
        email: firebaseUser.email,
        full_name: firebaseUser.displayName,
        photo_url: firebaseUser.photoURL
      });
    } else {
      setUser(null);
      toast({
        title: "Please Login",
        description: "You need to be logged in to plan a trip.",
        variant: "destructive",
      });
      navigate('/login', { state: { returnTo: '/trip-planner' } });
    }

    if (location.state?.prefillData) {
      const prefillData = location.state.prefillData;
      setFormData(prev => ({
        ...prev,
        ...prefillData
      }));
    }
  }, [firebaseUser, location.state, navigate, toast]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const generateTripPlan = async () => {
    if (!formData.from_location || !formData.to_locations || !formData.duration_days) {
      toast({
        title: "Missing Information",
        description: "Please fill in the starting location, destinations, and duration.",
        variant: "destructive",
      });
      return;
    }
    navigate('/trip-generation', {
      state: { formData }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Plan Your Perfect Trip with AI
          </h1>
          <p className="text-xl text-gray-600">
            Tell us your preferences and let our AI create an amazing itinerary for you
          </p>
        </div>

        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl font-bold text-gray-900">Trip Planning Form</CardTitle>
            <CardDescription className="text-gray-600">
              Fill in the details below to generate your personalized travel plan
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-8">
            {/* Basic Trip Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                  Starting Location
                </label>
                <Input
                  placeholder="e.g., Delhi, Mumbai, Bangalore"
                  value={formData.from_location}
                  onChange={(e) => handleInputChange('from_location', e.target.value)}
                  className="border-gray-300 focus:border-blue-500"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-green-600" />
                  Destination(s)
                </label>
                <Input
                  placeholder="e.g., Manali, Goa, Kerala"
                  value={formData.to_locations}
                  onChange={(e) => handleInputChange('to_locations', e.target.value)}
                  className="border-gray-300 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-purple-600" />
                  Duration (Days)
                </label>
                <Input
                  type="number"
                  placeholder="e.g., 7"
                  min="1"
                  max="30"
                  value={formData.duration_days}
                  onChange={(e) => handleInputChange('duration_days', e.target.value)}
                  className="border-gray-300 focus:border-blue-500"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center">
                  <Users className="h-4 w-4 mr-2 text-orange-600" />
                  Number of Travelers
                </label>
                <select
                  value={formData.travelers_count}
                  onChange={(e) => handleInputChange('travelers_count', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                >
                  {[1,2,3,4,5,6,7,8].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                  ))}
                </select>
              </div>

              {/* Budget Preference */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center">
                  <Star className="h-4 w-4 mr-2 text-yellow-600" />
                  Budget Preference
                </label>
                <select
                  value={formData.budget_preference}
                  onChange={(e) => handleInputChange('budget_preference', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                >
                  <option value="budget">Budget (₹1,000-3,000/day)</option>
                  <option value="mid-range">Mid-range (₹3,000-8,000/day)</option>
                  <option value="luxury">Luxury (₹8,000+/day)</option>
                </select>
              </div>
            </div>

            {/* Transport Mode */}
            <div className="space-y-4">
              <label className="text-sm font-medium text-gray-700">
                Preferred Transport Mode
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { id: 'flight', label: 'Flight', icon: Plane },
                  { id: 'train', label: 'Train', icon: Train },
                  { id: 'bus', label: 'Bus', icon: Bus },
                  { id: 'car', label: 'Car', icon: Car }
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleInputChange('transport_mode', id)}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 flex flex-col items-center space-y-2 ${
                      formData.transport_mode === id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-600'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                    <span className="text-sm font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="space-y-4">
              <label className="text-sm font-medium text-gray-700">
                What are you interested in? (Select multiple)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { id: 'adventure', label: 'Adventure', icon: '🏔️' },
                  { id: 'culture', label: 'Culture', icon: '🏛️' },
                  { id: 'food', label: 'Food', icon: '🍽️' },
                  { id: 'nature', label: 'Nature', icon: '🌿' },
                  { id: 'photography', label: 'Photography', icon: '📸' },
                  { id: 'relaxation', label: 'Relaxation', icon: '🧘' },
                  { id: 'shopping', label: 'Shopping', icon: '🛍️' },
                  { id: 'nightlife', label: 'Nightlife', icon: '🌃' }
                ].map(({ id, label, icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleInterestToggle(id)}
                    className={`p-3 rounded-lg border-2 transition-all duration-200 flex items-center space-x-2 ${
                      formData.interests.includes(id)
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-600'
                    }`}
                  >
                    <span>{icon}</span>
                    <span className="text-sm font-medium">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <div className="pt-6">
              <Button
                onClick={generateTripPlan}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 text-lg font-semibold rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Creating Your Perfect Trip...</span>
                  </div>
                ) : (
                  <>
                    <Star className="h-5 w-5 mr-2" />
                    Generate AI Trip Plan
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}