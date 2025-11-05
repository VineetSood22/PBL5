import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MapPin, Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        {/* Logo */}
        <Link to="/" className="inline-flex items-center space-x-2 mb-8">
          <MapPin className="h-10 w-10 text-blue-600" />
          <span className="text-3xl font-bold text-gray-900">SAFAR AI</span>
        </Link>

        {/* 404 Content */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-blue-600 mb-4">404</h1>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h2>
          <p className="text-gray-600 mb-8">
            Oops! The page you're looking for seems to have wandered off on its own adventure.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button 
            onClick={() => navigate('/')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
          >
            <Home className="h-4 w-4 mr-2" />
            Go Home
          </Button>
          
          <Button 
            onClick={() => navigate(-1)}
            variant="outline"
            className="w-full py-3"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>

        {/* Quick Links */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-gray-600 mb-4">Or explore these popular sections:</p>
          <div className="space-y-2">
            <Link to="/trip-planner" className="block text-blue-600 hover:text-blue-700">
              Plan a Trip
            </Link>
            <Link to="/explore-trips" className="block text-blue-600 hover:text-blue-700">
              Explore Trips
            </Link>
            <Link to="/my-trips" className="block text-blue-600 hover:text-blue-700">
              My Trips
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;