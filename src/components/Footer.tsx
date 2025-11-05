import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <MapPin className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold">SAFAR AI</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Plan personalized trips with our intelligent travel assistant.
            </p>
            <div className="flex space-x-4">
              <div className="h-6 w-6 bg-blue-400 rounded cursor-pointer hover:bg-blue-300 transition-colors"></div>
              <div className="h-6 w-6 bg-blue-400 rounded cursor-pointer hover:bg-blue-300 transition-colors"></div>
              <div className="h-6 w-6 bg-blue-400 rounded cursor-pointer hover:bg-blue-300 transition-colors"></div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="/trip-planner" className="text-gray-300 hover:text-white transition-colors">Plan Trip</a></li>
              <li><a href="/explore-trips" className="text-gray-300 hover:text-white transition-colors">Explore Trips</a></li>
              <li><a href="/my-trips" className="text-gray-300 hover:text-white transition-colors">My Trips</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">support@safarai.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300">Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 SAFAR AI. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};