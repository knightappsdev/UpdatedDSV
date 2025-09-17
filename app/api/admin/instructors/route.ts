import { NextResponse } from 'next/server';
import { db } from '@/lib/db/drizzle';
import { instructors, users } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function GET() {
  try {
    const instructorList = await db
      .select({
        id: instructors.id,
        name: users.name,
        email: users.email,
        location: instructors.location,
        rating: instructors.rating,
        totalReviews: instructors.totalReviews,
        isApproved: instructors.isApproved,
        experience: instructors.experience,
        specialties: instructors.specialties,
      })
      .from(instructors)
      .innerJoin(users, eq(instructors.userId, users.id));

    return NextResponse.json(instructorList);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch instructors' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { instructorId, isApproved } = await request.json();
    
    await db
      .update(instructors)
      .set({ isApproved })
      .where(eq(instructors.id, instructorId));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update instructor' },
      { status: 500 }
    );
  }
}