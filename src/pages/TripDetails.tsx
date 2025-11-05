import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Trip, PrebuiltTrip, User } from '@/entities';
import { MapPin, Calendar, Users, Heart, ArrowLeft, Download, Share2, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const TripDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [trip, setTrip] = useState(location.state?.trip || null);
  const [isPrebuilt, setIsPrebuilt] = useState(location.state?.isPrebuilt || false);
  const [isLoading, setIsLoading] = useState(!trip);
  const [user, setUser] = useState(null);

  useEffect(() => {
    checkUser();
    if (!trip) {
      loadTrip();
    }
  }, [id]);

  const checkUser = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
    } catch (error) {
      // User not logged in
    }
  };

  const loadTrip = async () => {
    try {
      setIsLoading(true);
      
      // Try loading as regular trip first
      let tripData = null;
      try {
        tripData = await Trip.get(id);
        setIsPrebuilt(false);
      } catch (error) {
        // If not found, try prebuilt trip
        try {
          tripData = await PrebuiltTrip.get(id);
          setIsPrebuilt(true);
        } catch (prebuiltError) {
          throw new Error('Trip not found');
        }
      }
      
      setTrip(tripData);
    } catch (error) {
      console.error('Error loading trip:', error);
      toast({
        title: "Trip Not Found",
        description: "The requested trip could not be found.",
        variant: "destructive",
      });
      navigate('/my-trips');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleFavorite = async () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to save trips to favorites.",
        variant: "destructive",
      });
      return;
    }

    if (isPrebuilt) {
      // For prebuilt trips, create a new trip in user's collection
      try {
        const newTrip = {
          title: trip.title,
          user_id: user.id,
          from_location: "Various",
          to_locations: trip.destinations || [],
          duration_days: trip.duration_days,
          travelers_count: 2,
          transport_mode: "mixed",
          interests: [trip.category],
          itinerary: trip.detailed_itinerary,
          estimated_budget: trip.estimated_cost,
          hotels: [],
          attractions: trip.highlights || [],
          local_cuisine: [],
          is_favorite: true
        };

        await Trip.create(newTrip);
        toast({
          title: "Trip Saved!",
          description: "This trip has been added to your collection.",
        });
      } catch (error) {
        console.error('Error saving trip:', error);
        toast({
          title: "Error",
          description: "Failed to save trip.",
          variant: "destructive",
        });
      }
    } else {
      // For user trips, toggle favorite status
      try {
        const updatedTrip = await Trip.update(trip.id, { 
          is_favorite: !trip.is_favorite 
        });
        
        setTrip({ ...trip, is_favorite: !trip.is_favorite });
        
        toast({
          title: trip.is_favorite ? "Removed from Favorites" : "Added to Favorites",
          description: trip.is_favorite ? 
            "Trip removed from your favorites." : 
            "Trip added to your favorites.",
        });
      } catch (error) {
        console.error('Error updating favorite:', error);
        toast({
          title: "Error",
          description: "Failed to update favorite status.",
          variant: "destructive",
        });
      }
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: trip.title,
          text: `Check out this amazing trip: ${trip.title}`,
          url: window.location.href,
        });
      } catch (error) {
        // Fallback to clipboard
        copyToClipboard();
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copied!",
      description: "Trip link has been copied to clipboard.",
    });
  };

  const handleCustomizeTrip = () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to customize trips.",
        variant: "destructive",
      });
      navigate('/login');
      return;
    }

    // Navigate to trip planner with pre-filled data
    navigate('/trip-planner', { 
      state: { 
        prefillData: {
          to_locations: isPrebuilt ? trip.destinations?.join(', ') : trip.to_locations?.join(', '),
          duration_days: trip.duration_days,
          interests: isPrebuilt ? [trip.category] : trip.interests
        }
      }
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading trip details...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Trip Not Found</h2>
            <Button onClick={() => navigate('/my-trips')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to My Trips
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button 
            variant="outline" 
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Button>
          
          <div className="flex space-x-2">
            <Button variant="outline" onClick={handleShare}>
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            {user && (
              <Button variant="outline" onClick={handleToggleFavorite}>
                <Heart 
                  className={`h-4 w-4 mr-2 ${
                    (!isPrebuilt && trip.is_favorite) 
                      ? 'fill-red-500 text-red-500' 
                      : 'text-gray-400'
                  }`} 
                />
                {isPrebuilt ? 'Save Trip' : (trip.is_favorite ? 'Unfavorite' : 'Favorite')}
              </Button>
            )}
          </div>
        </div>

        {/* Trip Header */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <CardTitle className="text-3xl mb-2">{trip.title}</CardTitle>
                {trip.description && (
                  <CardDescription className="text-lg">
                    {trip.description}
                  </CardDescription>
                )}
              </div>
              {trip.image_url && (
                <img 
                  src={trip.image_url} 
                  alt={trip.title}
                  className="w-32 h-32 object-cover rounded-lg ml-6"
                />
              )}
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Destinations</p>
                  <p className="text-gray-600">
                    {isPrebuilt 
                      ? trip.destinations?.join(', ') 
                      : `${trip.from_location} → ${trip.to_locations?.join(', ')}`
                    }
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium">Duration</p>
                  <p className="text-gray-600">{trip.duration_days} days</p>
                </div>
              </div>
              
              {trip.travelers_count && (
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="font-medium">Travelers</p>
                    <p className="text-gray-600">{trip.travelers_count} people</p>
                  </div>
                </div>
              )}
            </div>
            
            {/* Additional Info for Prebuilt Trips */}
            {isPrebuilt && (
              <div className="mt-6 pt-6 border-t">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {trip.category && (
                    <Badge className="w-fit">
                      {trip.category}
                    </Badge>
                  )}
                  {trip.difficulty_level && (
                    <Badge variant="outline" className="w-fit">
                      {trip.difficulty_level}
                    </Badge>
                  )}
                  {trip.best_season && (
                    <div className="text-sm">
                      <span className="font-medium">Best Season: </span>
                      <span className="text-gray-600">{trip.best_season}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {/* Estimated Cost */}
            {(trip.estimated_budget || trip.estimated_cost) && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="font-medium text-blue-900">Estimated Cost</p>
                <p className="text-2xl font-bold text-blue-600">
                  ₹{(trip.estimated_budget || trip.estimated_cost)?.toLocaleString()}
                  <span className="text-sm font-normal text-blue-500"> per person</span>
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Highlights */}
        {((isPrebuilt && trip.highlights) || (!isPrebuilt && trip.attractions)) && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Highlights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(isPrebuilt ? trip.highlights : trip.attractions)?.map((highlight, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{typeof highlight === 'string' ? highlight : highlight.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Detailed Itinerary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Detailed Itinerary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-gray-700">
                {trip.itinerary || trip.detailed_itinerary || 'Detailed itinerary will be available soon.'}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Interests/Categories */}
        {trip.interests && trip.interests.length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Travel Interests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {trip.interests.map((interest, index) => (
                  <Badge key={index} variant="secondary">
                    {interest}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            onClick={handleCustomizeTrip}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isPrebuilt ? 'Customize This Trip' : 'Edit Trip'}
          </Button>
          
          {isPrebuilt && (
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => navigate('/trip-planner')}
            >
              Plan Similar Trip
            </Button>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TripDetails;