import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PrebuiltTrip } from '@/entities';
import { MapPin, Calendar, Users, Star, Heart, Camera, Mountain, Waves } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ExploreTrips = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Trips', icon: <MapPin className="h-4 w-4" /> },
    { id: 'cultural', label: 'Cultural', icon: <Heart className="h-4 w-4" /> },
    { id: 'adventure', label: 'Adventure', icon: <Mountain className="h-4 w-4" /> },
    { id: 'spiritual', label: 'Spiritual', icon: <Star className="h-4 w-4" /> },
    { id: 'beach', label: 'Beach', icon: <Waves className="h-4 w-4" /> },
    { id: 'photography', label: 'Photography', icon: <Camera className="h-4 w-4" /> }
  ];

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      setIsLoading(true);
      const prebuiltTrips = await PrebuiltTrip.list('-created_at', 20);
      setTrips(prebuiltTrips);
    } catch (error) {
      console.error('Error loading trips:', error);
      // Create sample trips if none exist
      await createSampleTrips();
    } finally {
      setIsLoading(false);
    }
  };

  const createSampleTrips = async () => {
    const sampleTrips = [
      {
        title: "Golden Triangle Classic",
        description: "Explore Delhi, Agra, and Jaipur in this iconic Indian journey",
        destinations: ["Delhi", "Agra", "Jaipur"],
        duration_days: 7,
        category: "cultural",
        difficulty_level: "easy",
        best_season: "October to March",
        highlights: ["Taj Mahal", "Red Fort", "Hawa Mahal", "Amber Fort"],
        estimated_cost: 25000,
        image_url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600",
        detailed_itinerary: "Day 1-2: Delhi exploration, Day 3-4: Agra and Taj Mahal, Day 5-7: Jaipur palaces and markets"
      },
      {
        title: "Kerala Backwaters Bliss",
        description: "Serene houseboat journey through Kerala's enchanting backwaters",
        destinations: ["Kochi", "Alleppey", "Kumarakom"],
        duration_days: 5,
        category: "beach",
        difficulty_level: "easy",
        best_season: "November to February",
        highlights: ["Houseboat stay", "Spice plantations", "Chinese fishing nets", "Ayurvedic treatments"],
        estimated_cost: 18000,
        image_url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600",
        detailed_itinerary: "Day 1: Kochi arrival, Day 2-3: Alleppey houseboat, Day 4-5: Kumarakom bird sanctuary"
      },
      {
        title: "Rajasthan Royal Heritage",
        description: "Experience the grandeur of Rajasthan's palaces and desert landscapes",
        destinations: ["Jaipur", "Udaipur", "Jodhpur", "Jaisalmer"],
        duration_days: 10,
        category: "cultural",
        difficulty_level: "moderate",
        best_season: "October to March",
        highlights: ["City Palace", "Lake Pichola", "Mehrangarh Fort", "Thar Desert safari"],
        estimated_cost: 35000,
        image_url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600",
        detailed_itinerary: "Day 1-3: Jaipur, Day 4-6: Udaipur, Day 7-8: Jodhpur, Day 9-10: Jaisalmer desert"
      },
      {
        title: "Himalayan Adventure Trek",
        description: "Challenging trek through the majestic Himalayas with breathtaking views",
        destinations: ["Manali", "Kasol", "Tosh", "Kheerganga"],
        duration_days: 8,
        category: "adventure",
        difficulty_level: "challenging",
        best_season: "May to October",
        highlights: ["Mountain peaks", "Hot springs", "Valley views", "Local culture"],
        estimated_cost: 22000,
        image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600",
        detailed_itinerary: "Day 1-2: Manali acclimatization, Day 3-4: Kasol exploration, Day 5-6: Tosh village, Day 7-8: Kheerganga trek"
      },
      {
        title: "Spiritual Varanasi Journey",
        description: "Immerse yourself in the spiritual heart of India along the sacred Ganges",
        destinations: ["Varanasi", "Sarnath", "Allahabad"],
        duration_days: 4,
        category: "spiritual",
        difficulty_level: "easy",
        best_season: "October to March",
        highlights: ["Ganga Aarti", "Ancient temples", "Boat rides", "Buddhist sites"],
        estimated_cost: 12000,
        image_url: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=600",
        detailed_itinerary: "Day 1-2: Varanasi ghats and temples, Day 3: Sarnath Buddhist sites, Day 4: Allahabad confluence"
      },
      {
        title: "Goa Beach Paradise",
        description: "Relax on pristine beaches and enjoy vibrant nightlife in tropical Goa",
        destinations: ["North Goa", "South Goa", "Old Goa"],
        duration_days: 6,
        category: "beach",
        difficulty_level: "easy",
        best_season: "November to February",
        highlights: ["Beach parties", "Portuguese architecture", "Water sports", "Seafood cuisine"],
        estimated_cost: 20000,
        image_url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600",
        detailed_itinerary: "Day 1-2: North Goa beaches, Day 3-4: South Goa relaxation, Day 5-6: Old Goa heritage sites"
      }
    ];

    try {
      await PrebuiltTrip.bulkCreate(sampleTrips);
      const createdTrips = await PrebuiltTrip.list('-created_at', 20);
      setTrips(createdTrips);
      toast({
        title: "Trips Loaded",
        description: "Explore our curated trip collections!",
      });
    } catch (error) {
      console.error('Error creating sample trips:', error);
    }
  };

  const filteredTrips = selectedCategory === 'all' 
    ? trips 
    : trips.filter(trip => trip.category === selectedCategory);

  const handleTripSelect = (trip) => {
    navigate(`/trip-details/${trip.id}`, { state: { trip, isPrebuilt: true } });
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'challenging': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore Amazing Trips
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover handcrafted itineraries for India's most incredible destinations. 
            Each trip is carefully designed to give you the perfect travel experience.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className="flex items-center space-x-2"
            >
              {category.icon}
              <span>{category.label}</span>
            </Button>
          ))}
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading amazing trips...</p>
          </div>
        ) : (
          /* Trips Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTrips.map((trip) => (
              <Card 
                key={trip.id} 
                className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => handleTripSelect(trip)}
              >
                <div className="relative h-48">
                  <img 
                    src={trip.image_url} 
                    alt={trip.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className={getDifficultyColor(trip.difficulty_level)}>
                      {trip.difficulty_level}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-blue-600 text-white">
                      ₹{trip.estimated_cost?.toLocaleString()}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl">{trip.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {trip.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{trip.destinations?.join(', ')}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>{trip.duration_days} days</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Star className="h-4 w-4" />
                      <span>Best: {trip.best_season}</span>
                    </div>
                    
                    {trip.highlights && trip.highlights.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {trip.highlights.slice(0, 3).map((highlight, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {highlight}
                          </Badge>
                        ))}
                        {trip.highlights.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{trip.highlights.length - 3} more
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredTrips.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No trips found</h3>
            <p className="text-gray-600 mb-6">
              No trips available in this category. Try selecting a different category.
            </p>
            <Button onClick={() => setSelectedCategory('all')}>
              View All Trips
            </Button>
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center mt-16 py-12 bg-blue-600 rounded-2xl text-white">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-xl mb-6 opacity-90">
            Create a custom trip plan tailored to your preferences with our AI assistant
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-gray-100"
            onClick={() => navigate('/trip-planner')}
          >
            Plan Custom Trip
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ExploreTrips;