import { NextRequest, NextResponse } from 'next/server';

interface BookingAnalytics {
  totalBookings: number;
  bookingsByStatus: Record<string, number>;
  bookingsByMonth: Record<string, number>;
  revenueByMonth: Record<string, number>;
  topInstructors: Array<{
    instructorId: number;
    instructorName: string;
    bookings: number;
    revenue: number;
    rating: number;
  }>;
  topCourses: Array<{
    courseId: number;
    courseTitle: string;
    bookings: number;
    revenue: number;
  }>;
  completionRates: {
    overall: number;
    byInstructor: Record<string, number>;
    byCourse: Record<string, number>;
  };
  averageBookingValue: number;
  peakHours: Record<string, number>;
  cancellationRate: number;
  reschedulingRate: number;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const instructorId = searchParams.get('instructorId');
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');
  const period = searchParams.get('period') || '30days'; // 7days, 30days, 90days, year

  try {
    // Mock analytics data - replace with actual database queries
    const mockAnalytics: BookingAnalytics = {
      totalBookings: 247,
      bookingsByStatus: {
        pending: 15,
        confirmed: 89,
        completed: 132,
        cancelled: 8,
        rescheduled: 3
      },
      bookingsByMonth: {
        '2024-01': 45,
        '2024-02': 52,
        '2024-03': 68,
        '2024-04': 82
      },
      revenueByMonth: {
        '2024-01': 1125,
        '2024-02': 1300,
        '2024-03': 1700,
        '2024-04': 2050
      },
      topInstructors: [
        {
          instructorId: 1,
          instructorName: 'Sarah Wilson',
          bookings: 89,
          revenue: 2225,
          rating: 4.9
        },
        {
          instructorId: 2,
          instructorName: 'David Brown',
          bookings: 76,
          revenue: 1900,
          rating: 4.7
        },
        {
          instructorId: 3,
          instructorName: 'Emma Davis',
          bookings: 52,
          revenue: 1300,
          rating: 4.8
        }
      ],
      topCourses: [
        {
          courseId: 1,
          courseTitle: 'Complete Beginner Course',
          bookings: 98,
          revenue: 2450
        },
        {
          courseId: 2,
          courseTitle: 'Highway Confidence Builder',
          bookings: 67,
          revenue: 1675
        },
        {
          courseId: 3,
          courseTitle: 'Test Preparation Intensive',
          bookings: 45,
          revenue: 1125
        }
      ],
      completionRates: {
        overall: 87.2,
        byInstructor: {
          'Sarah Wilson': 92.1,
          'David Brown': 85.5,
          'Emma Davis': 89.3
        },
        byCourse: {
          'Complete Beginner Course': 89.8,
          'Highway Confidence Builder': 91.2,
          'Test Preparation Intensive': 95.6
        }
      },
      averageBookingValue: 25.50,
      peakHours: {
        '09:00': 45,
        '10:00': 52,
        '11:00': 38,
        '14:00': 67,
        '15:00': 71,
        '16:00': 49
      },
      cancellationRate: 3.2,
      reschedulingRate: 1.2
    };

    // Filter analytics by instructor if specified
    if (instructorId) {
      const instructor = mockAnalytics.topInstructors.find(i => 
        i.instructorId === parseInt(instructorId)
      );
      
      if (instructor) {
        // Return instructor-specific analytics
        return NextResponse.json({
          success: true,
          analytics: {
            instructor,
            bookings: instructor.bookings,
            revenue: instructor.revenue,
            rating: instructor.rating,
            completionRate: mockAnalytics.completionRates.byInstructor[instructor.instructorName] || 0
          }
        });
      }
    }

    return NextResponse.json({
      success: true,
      analytics: mockAnalytics,
      period,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching booking analytics:', error);
      return NextResponse.json(
        { error: 'Failed to fetch analytics' },
        { status: 500 }
      );
    }
  }