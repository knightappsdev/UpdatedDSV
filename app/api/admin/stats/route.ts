import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // In a real application, you would fetch this data from your database
    // For now, we'll return mock data
    const stats = {
      totalUsers: 259, // totalStudents + totalInstructors
      totalInstructors: 12,
      totalStudents: 247,
      totalCourses: 8,
      totalBookings: 89,
      pendingBookings: 15,
      completedLessons: 156,
      totalRevenue: 45250,
      avgRating: 4.8,
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Failed to fetch admin stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}