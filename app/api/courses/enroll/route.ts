import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // Validate required fields
    const requiredFields = ['courseId', 'firstName', 'lastName', 'email', 'phone'];
    for (const field of requiredFields) {
      if (!data[field]) {
        return NextResponse.json(
          { success: false, error: `${field} is required` },
          { status: 400 }
        );
      }
    }

    // Simulate enrollment process
    // In a real application, you would:
    // 1. Validate course availability
    // 2. Process payment
    // 3. Create enrollment record
    // 4. Send confirmation email
    // 5. Update course availability

    console.log('Enrollment data:', data);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    return NextResponse.json({
      success: true,
      message: 'Enrollment successful',
      enrollmentId: `ENR-${Date.now()}`,
      confirmationNumber: `CONF-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
    });
  } catch (error) {
    console.error('Error processing enrollment:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process enrollment' },
      { status: 500 }
    );
  }
}