import { NextResponse } from 'next/server';
import { db } from '@/lib/db/drizzle';
import { guestReviews, instructors } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log('Received guest review data:', body);

    const { name, email, rating, comment, instructorId } = body;

    // Validate required fields
    if (!name || !email || !rating || !comment) {
      return NextResponse.json(
        { 
          error: 'Missing required fields',
          details: { name: !name, email: !email, rating: !rating, comment: !comment }
        },
        { status: 400 }
      );
    }

    // Validate rating range
    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Insert guest review
    const newReview = await db.insert(guestReviews).values({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      rating: parseInt(rating),
      comment: comment.trim(),
      instructorId: instructorId ? parseInt(instructorId) : null,
      isPublic: true,
      createdAt: new Date()
    }).returning();

    console.log('Created review:', newReview[0]);

    // Update instructor rating if instructorId provided
    if (instructorId) {
      try {
        await updateInstructorRating(parseInt(instructorId));
      } catch (ratingError) {
        console.warn('Failed to update instructor rating:', ratingError);
        // Don't fail the whole request if rating update fails
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Review submitted successfully',
      review: newReview[0]
    });

  } catch (error) {
    console.error('Guest review submission error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to submit review',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

async function updateInstructorRating(instructorId: number) {
  try {
    // Calculate new average rating for instructor
    const reviews = await db
      .select()
      .from(guestReviews)
      .where(eq(guestReviews.instructorId, instructorId));

    if (reviews.length > 0) {
      const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
      
      await db
        .update(instructors)
        .set({ 
          rating: averageRating.toFixed(2),
          totalReviews: reviews.length
        })
        .where(eq(instructors.id, instructorId));

      console.log(`Updated instructor ${instructorId} rating to ${averageRating.toFixed(2)}`);
    }
  } catch (error) {
    console.error('Error updating instructor rating:', error);
    throw error;
  }
}

export async function GET() {
  try {
    const reviews = await db
      .select({
        id: guestReviews.id,
        name: guestReviews.name,
        rating: guestReviews.rating,
        comment: guestReviews.comment,
        createdAt: guestReviews.createdAt,
        instructorId: guestReviews.instructorId
      })
      .from(guestReviews)
      .where(eq(guestReviews.isPublic, true))
      .orderBy(guestReviews.createdAt);

    return NextResponse.json(reviews);
  } catch (error) {
    console.error('Error fetching guest reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}