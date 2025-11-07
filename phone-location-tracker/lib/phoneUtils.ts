import { parsePhoneNumber, CountryCode } from 'libphonenumber-js';

export interface PhoneNumberInfo {
  isValid: boolean;
  country?: string;
  countryCode?: string;
  nationalNumber?: string;
  internationalFormat?: string;
  type?: string;
}

export function validateAndParsePhone(phoneNumber: string): PhoneNumberInfo {
  try {
    const parsed = parsePhoneNumber(phoneNumber);
    
    if (!parsed) {
      return { isValid: false };
    }

    return {
      isValid: parsed.isValid(),
      country: parsed.country,
      countryCode: `+${parsed.countryCallingCode}`,
      nationalNumber: parsed.nationalNumber,
      internationalFormat: parsed.formatInternational(),
      type: parsed.getType() || 'UNKNOWN',
    };
  } catch (error) {
    return { isValid: false };
  }
}

export const countryCoordinates: Record<string, { lat: number; lng: number; name: string }> = {
  US: { lat: 37.0902, lng: -95.7129, name: 'United States' },
  GB: { lat: 55.3781, lng: -3.4360, name: 'United Kingdom' },
  CA: { lat: 56.1304, lng: -106.3468, name: 'Canada' },
  AU: { lat: -25.2744, lng: 133.7751, name: 'Australia' },
  DE: { lat: 51.1657, lng: 10.4515, name: 'Germany' },
  FR: { lat: 46.2276, lng: 2.2137, name: 'France' },
  IN: { lat: 20.5937, lng: 78.9629, name: 'India' },
  CN: { lat: 35.8617, lng: 104.1954, name: 'China' },
  JP: { lat: 36.2048, lng: 138.2529, name: 'Japan' },
  BR: { lat: -14.2350, lng: -51.9253, name: 'Brazil' },
  MX: { lat: 23.6345, lng: -102.5528, name: 'Mexico' },
  IT: { lat: 41.8719, lng: 12.5674, name: 'Italy' },
  ES: { lat: 40.4637, lng: -3.7492, name: 'Spain' },
  RU: { lat: 61.5240, lng: 105.3188, name: 'Russia' },
  KR: { lat: 35.9078, lng: 127.7669, name: 'South Korea' },
  NL: { lat: 52.1326, lng: 5.2913, name: 'Netherlands' },
  SE: { lat: 60.1282, lng: 18.6435, name: 'Sweden' },
  NO: { lat: 60.4720, lng: 8.4689, name: 'Norway' },
  PL: { lat: 51.9194, lng: 19.1451, name: 'Poland' },
  ZA: { lat: -30.5595, lng: 22.9375, name: 'South Africa' },
  AR: { lat: -38.4161, lng: -63.6167, name: 'Argentina' },
  CL: { lat: -35.6751, lng: -71.5430, name: 'Chile' },
  CO: { lat: 4.5709, lng: -74.2973, name: 'Colombia' },
  PE: { lat: -9.1900, lng: -75.0152, name: 'Peru' },
  VE: { lat: 6.4238, lng: -66.5897, name: 'Venezuela' },
  EG: { lat: 26.8206, lng: 30.8025, name: 'Egypt' },
  NG: { lat: 9.0820, lng: 8.6753, name: 'Nigeria' },
  KE: { lat: -0.0236, lng: 37.9062, name: 'Kenya' },
  SA: { lat: 23.8859, lng: 45.0792, name: 'Saudi Arabia' },
  AE: { lat: 23.4241, lng: 53.8478, name: 'United Arab Emirates' },
  TR: { lat: 38.9637, lng: 35.2433, name: 'Turkey' },
  GR: { lat: 39.0742, lng: 21.8243, name: 'Greece' },
  PT: { lat: 39.3999, lng: -8.2245, name: 'Portugal' },
  BE: { lat: 50.5039, lng: 4.4699, name: 'Belgium' },
  CH: { lat: 46.8182, lng: 8.2275, name: 'Switzerland' },
  AT: { lat: 47.5162, lng: 14.5501, name: 'Austria' },
  DK: { lat: 56.2639, lng: 9.5018, name: 'Denmark' },
  FI: { lat: 61.9241, lng: 25.7482, name: 'Finland' },
  IE: { lat: 53.4129, lng: -8.2439, name: 'Ireland' },
  NZ: { lat: -40.9006, lng: 174.8860, name: 'New Zealand' },
  SG: { lat: 1.3521, lng: 103.8198, name: 'Singapore' },
  MY: { lat: 4.2105, lng: 101.9758, name: 'Malaysia' },
  TH: { lat: 15.8700, lng: 100.9925, name: 'Thailand' },
  PH: { lat: 12.8797, lng: 121.7740, name: 'Philippines' },
  ID: { lat: -0.7893, lng: 113.9213, name: 'Indonesia' },
  VN: { lat: 14.0583, lng: 108.2772, name: 'Vietnam' },
  PK: { lat: 30.3753, lng: 69.3451, name: 'Pakistan' },
  BD: { lat: 23.6850, lng: 90.3563, name: 'Bangladesh' },
  IL: { lat: 31.0461, lng: 34.8516, name: 'Israel' },
  UA: { lat: 48.3794, lng: 31.1656, name: 'Ukraine' },
  RO: { lat: 45.9432, lng: 24.9668, name: 'Romania' },
  CZ: { lat: 49.8175, lng: 15.4730, name: 'Czech Republic' },
  HU: { lat: 47.1625, lng: 19.5033, name: 'Hungary' },
};

export function getCountryLocation(countryCode: string) {
  return countryCoordinates[countryCode] || null;
}

export function generateMockPreciseLocation(countryCode: string) {
  const baseLocation = countryCoordinates[countryCode];
  
  if (!baseLocation) {
    return null;
  }

  const latOffset = (Math.random() - 0.5) * 2;
  const lngOffset = (Math.random() - 0.5) * 2;

  return {
    lat: baseLocation.lat + latOffset,
    lng: baseLocation.lng + lngOffset,
    accuracy: Math.floor(Math.random() * 1000) + 100,
    timestamp: new Date().toISOString(),
    city: 'Mock City',
    region: 'Mock Region',
    country: baseLocation.name,
  };
}
