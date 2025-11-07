import { NextRequest, NextResponse } from 'next/server';
import { validateAndParsePhone, getCountryLocation, generateMockPreciseLocation } from '@/lib/phoneUtils';

export async function POST(request: NextRequest) {
  try {
    const { phoneNumber } = await request.json();

    if (!phoneNumber) {
      return NextResponse.json(
        { error: 'Phone number is required' },
        { status: 400 }
      );
    }

    const phoneInfo = validateAndParsePhone(phoneNumber);

    if (!phoneInfo.isValid || !phoneInfo.country) {
      return NextResponse.json(
        { error: 'Invalid phone number or unable to determine country' },
        { status: 400 }
      );
    }

    const countryLocation = getCountryLocation(phoneInfo.country);

    if (!countryLocation) {
      return NextResponse.json(
        { error: 'Country location data not available' },
        { status: 404 }
      );
    }

    const mockPreciseLocation = generateMockPreciseLocation(phoneInfo.country);

    return NextResponse.json({
      phoneInfo,
      countryLocation,
      mockPreciseLocation,
      disclaimer: 'This is mock data for educational purposes only. Real location tracking requires legal authorization and user consent.',
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process location request' },
      { status: 500 }
    );
  }
}
