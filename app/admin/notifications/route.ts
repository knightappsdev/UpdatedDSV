import { NextResponse } from 'next/server';
import { db } from '@/lib/db/drizzle';
import { notifications } from '@/lib/db/schema';
import { eq, desc } from 'drizzle-orm';

export async function POST(request: Request) {
  try {
    const { instructorId, type, title, message, priority = 'medium' } = await request.json();

    const notification = await db.insert(notifications).values({
      userId: instructorId,
      type,
      title,
      message,
      priority,
      isRead: false,
      createdAt: new Date()
    }).returning();

    return NextResponse.json({ 
      success: true, 
      notification: notification[0] 
    });
  } catch (error) {
    console.error('Notification creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create notification' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const userNotifications = await db
      .select()
      .from(notifications)
      .where(eq(notifications.userId, parseInt(userId)))
      .orderBy(desc(notifications.createdAt));

    return NextResponse.json(userNotifications);
  } catch (error) {
    console.error('Fetch notifications error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch notifications' },
      { status: 500 }
    );
  }
}