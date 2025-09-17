'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, MessageSquare, Eye, Trash2 } from 'lucide-react';

interface Review {
  id: number;
  studentName: string;
  instructorName: string;
  rating: number;
  comment: string;
  date: string;
  isPublic: boolean;
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    setReviews([
      {
        id: 1,
        studentName: 'John Smith',
        instructorName: 'Sarah Johnson',
        rating: 5,
        comment: 'Excellent instructor! Very patient and knowledgeable.',
        date: '2024-03-15',
        isPublic: true
      },
      {
        id: 2,
        studentName: 'Emily Davis', 
        instructorName: 'Mike Chen',
        rating: 4,
        comment: 'Good lessons, learned a lot about highway driving.',
        date: '2024-03-14',
        isPublic: true
      }
    ]);
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Review Management</h1>
        <p className="text-gray-600">Moderate and manage student reviews</p>
      </div>

      <div className="grid gap-4">
        {reviews.map((review) => (
          <Card key={review.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MessageSquare className="w-5 h-5" />
                  Review #{review.id}
                </CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{review.studentName}</p>
                    <p className="text-sm text-gray-600">for {review.instructorName}</p>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="text-gray-700">{review.comment}</p>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-sm ${
                    review.isPublic ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {review.isPublic ? 'Public' : 'Private'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}