import { NextResponse } from 'next/server';
import { db } from '@/lib/db/drizzle';
import { reviews, instructors, users, guestReviews } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';
import { getUser } from '@/lib/db/queries';

export async function POST(request: Request) {
  try {
    const user = await getUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    console.log('Received student review data:', body);

    const { instructorId, rating, comment } = body;

    // Validate required fields
    if (!instructorId || !rating) {
      return NextResponse.json(
        { error: 'Instructor and rating are required' },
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

    // Check if instructor exists
    const instructor = await db
      .select()
      .from(instructors)
      .where(eq(instructors.id, parseInt(instructorId)))
      .limit(1);

    if (instructor.length === 0) {
      return NextResponse.json(
        { error: 'Instructor not found' },
        { status: 404 }
      );
    }

    // Check if user already reviewed this instructor
    const existingReview = await db
      .select()
      .from(reviews)
      .where(
        and(
          eq(reviews.studentId, user.id),
          eq(reviews.instructorId, parseInt(instructorId))
        )
      )
      .limit(1);

    if (existingReview.length > 0) {
      return NextResponse.json(
        { error: 'You have already reviewed this instructor' },
        { status: 409 }
      );
    }

    // Insert student review
    const newReview = await db.insert(reviews).values({
      studentId: user.id,
      instructorId: parseInt(instructorId),
      rating: parseInt(rating),
      comment: comment?.trim() || null,
      isPublic: true,
      createdAt: new Date()
    }).returning();

    console.log('Created student review:', newReview[0]);

    // Update instructor rating
    try {
      await updateInstructorRating(parseInt(instructorId));
    } catch (ratingError) {
      console.warn('Failed to update instructor rating:', ratingError);
    }

    return NextResponse.json({
      success: true,
      message: 'Review submitted successfully',
      review: newReview[0]
    });

  } catch (error) {
    console.error('Student review submission error:', error);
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
    // Get all reviews for this instructor (both student and guest)
    const studentReviews = await db
      .select({ rating: reviews.rating })
      .from(reviews)
      .where(eq(reviews.instructorId, instructorId));

    const guestReviewsList = await db
      .select({ rating: guestReviews.rating })
      .from(guestReviews)
      .where(eq(guestReviews.instructorId, instructorId));

    const allRatings = [...studentReviews, ...guestReviewsList].map(r => r.rating);

    if (allRatings.length > 0) {
      const averageRating = allRatings.reduce((sum, rating) => sum + rating, 0) / allRatings.length;
      
      await db
        .update(instructors)
        .set({ 
          rating: averageRating.toFixed(2),
          totalReviews: allRatings.length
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
    const user = await getUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const userReviews = await db
      .select({
        id: reviews.id,
        instructorId: reviews.instructorId,
        rating: reviews.rating,
        comment: reviews.comment,
        createdAt: reviews.createdAt
      })
      .from(reviews)
      .where(eq(reviews.studentId, user.id))
      .orderBy(reviews.createdAt);

    return NextResponse.json(userReviews);
  } catch (error) {
    console.error('Error fetching student reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}