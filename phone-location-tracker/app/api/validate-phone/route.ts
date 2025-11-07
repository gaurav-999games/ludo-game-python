import { NextRequest, NextResponse } from 'next/server';
import { validateAndParsePhone } from '@/lib/phoneUtils';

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

    return NextResponse.json(phoneInfo);
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}
