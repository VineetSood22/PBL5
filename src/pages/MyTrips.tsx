import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { User, Trip } from '@/entities';
import { MapPin, Calendar, Users, Star, Heart, Trash2, Eye, Plus, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const MyTrips = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState(null);
  const [trips, setTrips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkUserAndLoadTrips();
  }, []);

  const checkUserAndLoadTrips = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
      await loadTrips(currentUser.id);
    } catch (error) {
      console.error('User not logged in:', error);
      navigate('/login');
    }
  };

  const loadTrips = async (userId) => {
    try {
      setIsLoading(true);
      const userTrips = await Trip.filter({ user_id: userId }, '-created_at', 50);
      setTrips(userTrips);
    } catch (error) {
      console.error('Error loading trips:', error);
      toast({
        title: "Error",
        description: "Failed to load your trips. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteTrip = async (tripId) => {
    if (!confirm('Are you sure you want to delete this trip?')) return;

    try {
      await Trip.delete(tripId);
      setTrips(prev => prev.filter(trip => trip.id !== tripId));
      toast({
        title: "Trip Deleted",
        description: "Your trip has been successfully deleted.",
      });
    } catch (error) {
      console.error('Error deleting trip:', error);
      toast({
        title: "Error",
        description: "Failed to delete trip. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleToggleFavorite = async (tripId, currentFavorite) => {
    try {
      await Trip.update(tripId, { is_favorite: !currentFavorite });
      setTrips(prev => prev.map(trip => 
        trip.id === tripId ? { ...trip, is_favorite: !currentFavorite } : trip
      ));
      toast({
        title: !currentFavorite ? "Added to Favorites" : "Removed from Favorites",
        description: !currentFavorite ? "Trip added to your favorites!" : "Trip removed from favorites.",
      });
    } catch (error) {
      console.error('Error updating favorite:', error);
      toast({
        title: "Error",
        description: "Failed to update favorite status.",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your trips...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            My Trip Plans
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Welcome back, {user?.full_name}! Here are all your saved trips.
          </p>
          <Button
            onClick={() => navigate('/trip-planner')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            <Plus className="h-5 w-5 mr-2" />
            Plan New Trip
          </Button>
        </div>

        {/* Trips Grid */}
        {trips.length === 0 ? (
          <div className="text-center py-16">
            <div className="mb-8">
              <MapPin className="h-24 w-24 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No trips yet!</h3>
              <p className="text-gray-600 mb-6">Start planning your first amazing adventure with our AI travel assistant.</p>
              <Button
                onClick={() => navigate('/trip-planner')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full"
              >
                <Plus className="h-5 w-5 mr-2" />
                Create Your First Trip
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trips.map((trip, index) => (
              <Card key={trip.id} className="overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105 animate-scale-in group">
                <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleFavorite(trip.id, trip.is_favorite)}
                      className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-full p-2"
                    >
                      <Heart className={`h-4 w-4 ${trip.is_favorite ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                  </div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{trip.title}</h3>
                    <p className="text-sm opacity-90 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {Array.isArray(trip.to_locations) ? trip.to_locations.join(', ') : trip.to_locations}
                    </p>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Trip Details */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span>{trip.duration_days} days</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Users className="h-4 w-4" />
                        <span>{trip.travelers_count} travelers</span>
                      </div>
                    </div>

                    {/* Budget */}
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Estimated Budget:</span>
                      <span className="font-bold text-green-600">₹{trip.estimated_budget?.toLocaleString()}</span>
                    </div>

                    {/* Interests */}
                    {trip.interests && trip.interests.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {trip.interests.slice(0, 3).map((interest, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {interest}
                          </Badge>
                        ))}
                        {trip.interests.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{trip.interests.length - 3} more
                          </Badge>
                        )}
                      </div>
                    )}

                    {/* Created Date */}
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <Clock className="h-3 w-3" />
                      <span>Created on {formatDate(trip.created_at)}</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-4">
                      <Button
                        onClick={() => navigate(`/trip-details/${trip.id}`, { state: { trip } })}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                        size="sm"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                      <Button
                        onClick={() => handleDeleteTrip(trip.id)}
                        variant="outline"
                        size="sm"
                        className="text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Stats Section */}
        {trips.length > 0 && (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="text-3xl font-bold text-blue-600 mb-2">{trips.length}</div>
                <div className="text-sm text-gray-600">Total Trips</div>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {trips.filter(trip => trip.is_favorite).length}
                </div>
                <div className="text-sm text-gray-600">Favorite Trips</div>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {trips.reduce((sum, trip) => sum + (trip.duration_days || 0), 0)}
                </div>
                <div className="text-sm text-gray-600">Total Days Planned</div>
              </CardContent>
            </Card>
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="text-3xl font-bold text-orange-600 mb-2">
                  ₹{trips.reduce((sum, trip) => sum + (trip.estimated_budget || 0), 0).toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Total Budget</div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default MyTrips;