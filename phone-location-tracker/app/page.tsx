"use client";

import { useState } from 'react';
import dynamic from 'next/dynamic';

const MapComponent = dynamic(() => import('@/components/MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg">
      <p className="text-gray-500">Loading map...</p>
    </div>
  ),
});

interface LocationData {
  phoneInfo: {
    isValid: boolean;
    country?: string;
    countryCode?: string;
    nationalNumber?: string;
    internationalFormat?: string;
    type?: string;
  };
  countryLocation: {
    lat: number;
    lng: number;
    name: string;
  };
  mockPreciseLocation: {
    lat: number;
    lng: number;
    accuracy: number;
    timestamp: string;
    city: string;
    region: string;
    country: string;
  };
  disclaimer: string;
}

export default function Home() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [locationData, setLocationData] = useState<LocationData | null>(null);

  const handleLocate = async () => {
    if (!phoneNumber.trim()) {
      setError('Please enter a phone number');
      return;
    }

    setLoading(true);
    setError('');
    setLocationData(null);

    try {
      const response = await fetch('/api/locate-phone', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to locate phone number');
        return;
      }

      setLocationData(data);
    } catch (err) {
      setError('An error occurred while processing your request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Phone Location Tracker
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Educational demonstration of phone number geolocation technology
          </p>
        </header>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8 rounded-r-lg">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <strong>Privacy Notice:</strong> This is a demonstration using mock data. Real location tracking requires legal authorization, user consent, and access to restricted telecom APIs.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Enter Phone Number
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number (with country code)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+1 234 567 8900"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  />
                  <p className="mt-2 text-xs text-gray-500">
                    Examples: +1 555 123 4567 (US), +44 20 7946 0958 (UK), +91 98765 43210 (India)
                  </p>
                </div>

                <button
                  onClick={handleLocate}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105 disabled:transform-none"
                >
                  {loading ? 'Locating...' : 'Locate Phone Number'}
                </button>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                    {error}
                  </div>
                )}
              </div>
            </div>

            {locationData && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Location Information
                </h3>
                
                <div className="space-y-3">
                  <div className="border-b pb-3">
                    <p className="text-sm text-gray-500">Phone Number</p>
                    <p className="text-lg font-medium text-gray-900">
                      {locationData.phoneInfo.internationalFormat}
                    </p>
                  </div>

                  <div className="border-b pb-3">
                    <p className="text-sm text-gray-500">Country</p>
                    <p className="text-lg font-medium text-gray-900">
                      {locationData.mockPreciseLocation.country}
                    </p>
                  </div>

                  <div className="border-b pb-3">
                    <p className="text-sm text-gray-500">Region</p>
                    <p className="text-lg font-medium text-gray-900">
                      {locationData.mockPreciseLocation.region}
                    </p>
                  </div>

                  <div className="border-b pb-3">
                    <p className="text-sm text-gray-500">City</p>
                    <p className="text-lg font-medium text-gray-900">
                      {locationData.mockPreciseLocation.city}
                    </p>
                  </div>

                  <div className="border-b pb-3">
                    <p className="text-sm text-gray-500">Coordinates</p>
                    <p className="text-lg font-medium text-gray-900">
                      {locationData.mockPreciseLocation.lat.toFixed(4)}, {locationData.mockPreciseLocation.lng.toFixed(4)}
                    </p>
                  </div>

                  <div className="border-b pb-3">
                    <p className="text-sm text-gray-500">Accuracy</p>
                    <p className="text-lg font-medium text-gray-900">
                      ±{locationData.mockPreciseLocation.accuracy} meters
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Phone Type</p>
                    <p className="text-lg font-medium text-gray-900">
                      {locationData.phoneInfo.type}
                    </p>
                  </div>
                </div>

                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-xs text-blue-800">
                    {locationData.disclaimer}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Location Map
            </h2>
            
            <div className="h-[600px] rounded-lg overflow-hidden">
              {locationData ? (
                <MapComponent
                  lat={locationData.mockPreciseLocation.lat}
                  lng={locationData.mockPreciseLocation.lng}
                  locationName={locationData.mockPreciseLocation.country}
                  accuracy={locationData.mockPreciseLocation.accuracy}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg">
                  <div className="text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="mt-2 text-gray-500">Enter a phone number to see location</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            How It Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Parse Number</h3>
              <p className="text-sm text-gray-600">
                Extract country code and validate phone number format
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Lookup Location</h3>
              <p className="text-sm text-gray-600">
                Determine country and region from phone number prefix
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Display Map</h3>
              <p className="text-sm text-gray-600">
                Show approximate location on interactive map
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-red-50 border-l-4 border-red-400 p-6 rounded-r-lg">
          <h3 className="text-lg font-semibold text-red-800 mb-2">
            Legal & Privacy Information
          </h3>
          <ul className="list-disc list-inside space-y-2 text-sm text-red-700">
            <li>Real-time phone location tracking is <strong>illegal</strong> without proper authorization</li>
            <li>This application uses <strong>mock data</strong> for educational purposes only</li>
            <li>Actual location tracking requires consent from the phone owner</li>
            <li>Law enforcement requires warrants to access real location data</li>
            <li>Telecom APIs for location services are restricted and regulated</li>
            <li>Unauthorized tracking violates privacy laws in most jurisdictions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
