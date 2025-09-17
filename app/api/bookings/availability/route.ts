import { NextRequest, NextResponse } from 'next/server';

interface AvailabilitySlot {
  date: string;
  startTime: string;
  endTime: string;
  available: boolean;
  instructorId?: number;
  reason?: string; // 'booked', 'personal', 'maintenance', etc.
}

interface AvailabilityRequest {
  instructorId: number;
  date: string;
  slots: {
    startTime: string;
    endTime: string;
    available: boolean;
  }[];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const instructorId = searchParams.get('instructorId');
  const date = searchParams.get('date');
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

  try {
    // Mock availability data - replace with actual database queries
    const mockAvailability: AvailabilitySlot[] = [];
    
    // Generate availability for next 30 days
    for (let i = 0; i < 30; i++) {
      const currentDate = new Date();
      currentDate.setDate(currentDate.getDate() + i);
      const dateStr = currentDate.toISOString().split('T')[0];
      
      // Skip weekends (basic business logic)
      if (currentDate.getDay() === 0 || currentDate.getDay() === 6) {
        continue;
      }
      
      // Generate time slots (9 AM to 6 PM, 2-hour slots)
      const timeSlots = [
        { start: '09:00', end: '11:00' },
        { start: '11:00', end: '13:00' },
        { start: '14:00', end: '16:00' },
        { start: '16:00', end: '18:00' }
      ];
      
      timeSlots.forEach(slot => {
        // Randomly mark some slots as unavailable for demo
        const isAvailable = Math.random() > 0.3;
        const reason = isAvailable ? undefined : 
          ['booked', 'personal', 'maintenance'][Math.floor(Math.random() * 3)];
        
        mockAvailability.push({
          date: dateStr,
          startTime: slot.start,
          endTime: slot.end,
          available: isAvailable,
          instructorId: instructorId ? parseInt(instructorId) : 1,
          reason
        });
      });
    }

    // Filter by instructor if specified
    let filteredAvailability = mockAvailability;
    if (instructorId) {
      filteredAvailability = filteredAvailability.filter(slot => 
        slot.instructorId === parseInt(instructorId)
      );
    }

    // Filter by date range
    if (dateFrom && dateTo) {
      filteredAvailability = filteredAvailability.filter(slot => 
        slot.date >= dateFrom && slot.date <= dateTo
      );
    } else if (date) {
      filteredAvailability = filteredAvailability.filter(slot => 
        slot.date === date
      );
    }

    // Group by date for easier frontend consumption
    const groupedAvailability = filteredAvailability.reduce((acc, slot) => {
      if (!acc[slot.date]) {
        acc[slot.date] = [];
      }
      acc[slot.date].push(slot);
      return acc;
    }, {} as Record<string, AvailabilitySlot[]>);

    return NextResponse.json({
      success: true,
      availability: groupedAvailability,
      summary: {
        totalSlots: filteredAvailability.length,
        availableSlots: filteredAvailability.filter(s => s.available).length,
        bookedSlots: filteredAvailability.filter(s => !s.available && s.reason === 'booked').length
      }
    });
  } catch (error) {
    console.error('Error fetching availability:', error);
    return NextResponse.json(
      { error: 'Failed to fetch availability' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const availabilityData: AvailabilityRequest = await request.json();
    
    // Validate required fields
    if (!availabilityData.instructorId || !availabilityData.date || !availabilityData.slots) {
      return NextResponse.json(
        { error: 'Missing required fields: instructorId, date, and slots' },
        { status: 400 }
      );
    }

    // Validate date format
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(availabilityData.date)) {
      return NextResponse.json(
        { error: 'Invalid date format. Use YYYY-MM-DD' },
        { status: 400 }
      );
    }

    // Validate time slots
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    for (const slot of availabilityData.slots) {
      if (!timeRegex.test(slot.startTime) || !timeRegex.test(slot.endTime)) {
        return NextResponse.json(
          { error: 'Invalid time format. Use HH:MM' },
          { status: 400 }
        );
      }
    }

    // In a real application, you would:
    // 1. Verify instructor has permission to set availability
    // 2. Check for conflicts with existing bookings
    // 3. Save availability to database
    // 4. Update instructor schedule
    // 5. Notify students of new availability if needed

    console.log('Setting availability:', availabilityData);

    return NextResponse.json({
      success: true,
      message: 'Availability updated successfully',
      instructorId: availabilityData.instructorId,
      date: availabilityData.date,
      slotsUpdated: availabilityData.slots.length,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error setting availability:', error);
    return NextResponse.json(
      { error: 'Failed to update availability' },
      { status: 500 }
    );
  }
}