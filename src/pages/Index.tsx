import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MapPin, Compass, Star, Users, Clock, Shield } from 'lucide-react';
import { auth } from '@/lib/firebase';

const Index = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setIsAuthenticated(!!user);
    });
    return () => unsubscribe();
  }, []);

  const handlePlanTrip = () => {
    if (isAuthenticated) {
      navigate('/trip-planner');
    } else {
      navigate('/login', { state: { returnTo: '/trip-planner' } });
    }
  };

  const features = [
    {
      icon: <Compass className="h-8 w-8 text-blue-600" />,
      title: "AI-Powered Planning",
      description: "Our intelligent system creates personalized itineraries based on your preferences and interests."
    },
    {
      icon: <MapPin className="h-8 w-8 text-green-600" />,
      title: "Local Expertise",
      description: "Discover hidden gems and authentic experiences with insights from local experts across India."
    },
    {
      icon: <Users className="h-8 w-8 text-purple-600" />,
      title: "Group Travel",
      description: "Plan perfect trips for solo travelers, couples, families, or large groups with customized recommendations."
    },
    {
      icon: <Clock className="h-8 w-8 text-orange-600" />,
      title: "Real-time Updates",
      description: "Get live updates on weather, traffic, and local events to make the most of your journey."
    },
    {
      icon: <Star className="h-8 w-8 text-yellow-600" />,
      title: "Curated Experiences",
      description: "Access handpicked experiences, from cultural tours to adventure activities across India."
    },
    {
      icon: <Shield className="h-8 w-8 text-red-600" />,
      title: "Safe & Secure",
      description: "Travel with confidence using our verified accommodations and trusted local partners."
    }
  ];

  const popularDestinations = [
    {
      name: "Golden Triangle",
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400",
      description: "Delhi, Agra & Jaipur"
    },
    {
      name: "Kerala Backwaters",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400",
      description: "Serene waterways & houseboats"
    },
    {
      name: "Rajasthan Royal",
      image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400",
      description: "Palaces & desert adventures"
    },
    {
      name: "Himalayan Trek",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
      description: "Mountain peaks & spiritual journeys"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Discover Incredible India with SAFAR AI
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Let our intelligent travel assistant plan your perfect journey across India's diverse landscapes, 
            rich culture, and unforgettable experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3"
              onClick={handlePlanTrip}
            >
              Plan Your Trip
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-3"
              onClick={() => navigate('/explore-trips')}
            >
              Explore Trips
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose SAFAR AI?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of travel planning with our AI-powered platform designed specifically for India.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    {feature.icon}
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Destinations
            </h2>
            <p className="text-xl text-gray-600">
              Explore India's most beloved travel experiences
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularDestinations.map((destination, index) => (
              <Card 
                key={index} 
                className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                onClick={() => navigate('/explore-trips')}
              >
                <div className="relative h-48">
                  <img 
                    src={destination.image} 
                    alt={destination.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-lg font-bold">{destination.name}</h3>
                    <p className="text-sm opacity-90">{destination.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of travelers who have discovered amazing experiences across India with SAFAR AI.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3"
            onClick={() => navigate('/signup')}
          >
            Get Started Today
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;