import React from 'react';
import { storeLocations } from '../data/mockData';
import { MapPin, Phone } from 'lucide-react';

const Stores = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">OUR STORES</h1>
        <p className="text-gray-600 max-w-2xl">
          Visit our physical store to experience the BLUORNG collection in person. 
          Our team is ready to help you find the perfect pieces.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {storeLocations.map((store, index) => (
          <div key={index} className="bg-white border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-64">
              <img
                src={store.image}
                alt={store.city}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-xl font-bold">{store.city}</h3>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                <p className="text-sm text-gray-600">{store.address}</p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <a href={`tel:${store.phone}`} className="text-sm font-medium hover:underline">
                  {store.phone}
                </a>
              </div>
              <button className="w-full mt-4 bg-black text-white py-3 font-medium hover:bg-gray-800 transition-colors">
                GET DIRECTIONS
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Store Hours */}
      <div className="mt-16 bg-gray-50 p-8">
        <h2 className="text-2xl font-bold mb-6">STORE HOURS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold mb-2">Monday - Saturday</h3>
            <p className="text-gray-600">11:00 AM - 9:00 PM</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">Sunday</h3>
            <p className="text-gray-600">11:00 AM - 8:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stores;
