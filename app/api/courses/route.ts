import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Mock data - replace with actual database queries
    const courses = [
      {
        id: 1,
        title: 'Urban Driving Mastery',
        description: 'Master urban and suburban driving with comprehensive city navigation, parking techniques, and traffic management skills.',
        level: 'beginner',
        totalHours: 20,
        price: 299,
        features: [
          'City center navigation',
          'Advanced parking techniques',
          'Traffic light management',
          'Roundabout navigation',
          'Rush hour driving',
          'Road signs mastery'
        ],
        color: 'blue',
        isRecommended: true,
        isActive: true,
        instructor: 'Sarah Johnson',
        location: 'City Centre',
        duration: '4 weeks',
        startDate: '2024-04-01',
        availability: 8,
        enrolled: 12,
        maxStudents: 20,
        rating: 4.8,
        reviews: 127,
        category: 'Basic Driving',
        prerequisites: ['Valid provisional license'],
        certification: true
      }
      // Add more courses as needed
    ];

    return NextResponse.json({ 
      success: true, 
      courses 
    });
  } catch (error) {
    console.error('Error fetching courses:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch courses' },
      { status: 500 }
    );
  }
}