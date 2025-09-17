import { NextResponse } from 'next/server';
import { db } from '@/lib/db/drizzle';
import { notifications } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { isRead } = await request.json();
    const notificationId = parseInt(params.id);

    const updatedNotification = await db
      .update(notifications)
      .set({ 
        isRead,
        readAt: isRead ? new Date() : null
      })
      .where(eq(notifications.id, notificationId))
      .returning();

    return NextResponse.json({
      success: true,
      notification: updatedNotification[0]
    });
  } catch (error) {
    console.error('Update notification error:', error);
    return NextResponse.json(
      { error: 'Failed to update notification' },
      { status: 500 }
    );
  }
}