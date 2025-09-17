'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Star, MessageSquare, Award, Users, TrendingUp } from 'lucide-react';
import GuestReviewForm from '@/components/driving-school/reviews/guest-review-form';
import StudentReviewForm from '@/components/driving-school/reviews/student-review-form';
import ReviewsDisplay from '@/components/driving-school/reviews/reviews-display';

export default function ReviewsPage() {
  const [activeTab, setActiveTab] = useState('all-reviews');

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Page Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Reviews & Ratings
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Share your experience and help others choose the best driving instructors. 
          Your feedback makes our community stronger.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="flex items-center p-6">
            <div className="p-3 bg-blue-100 rounded-full mr-4">
              <MessageSquare className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">1,247</p>
              <p className="text-sm text-gray-600">Total Reviews</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <div className="p-3 bg-green-100 rounded-full mr-4">
              <Star className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">4.8</p>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <div className="p-3 bg-purple-100 rounded-full mr-4">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">156</p>
              <p className="text-sm text-gray-600">Active Instructors</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <div className="p-3 bg-orange-100 rounded-full mr-4">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">98%</p>
              <p className="text-sm text-gray-600">Pass Rate</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all-reviews" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            All Reviews
          </TabsTrigger>
          <TabsTrigger value="write-guest-review" className="flex items-center gap-2">
            <Star className="h-4 w-4" />
            Guest Review
          </TabsTrigger>
          <TabsTrigger value="write-student-review" className="flex items-center gap-2">
            <Award className="h-4 w-4" />
            Student Review
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all-reviews" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                All Reviews
              </CardTitle>
              <p className="text-muted-foreground">
                See what our students and the community are saying about DriveSchool Pro
              </p>
            </CardHeader>
            <CardContent>
              <ReviewsDisplay />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="write-guest-review" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Write a Guest Review
                </CardTitle>
                <p className="text-muted-foreground">
                  Share your experience with DriveSchool Pro. Your feedback helps us improve our services.
                </p>
              </CardHeader>
              <CardContent>
                <GuestReviewForm />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Why Your Review Matters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Help Others Choose</h4>
                    <p className="text-sm text-muted-foreground">
                      Your honest feedback helps future students make informed decisions
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-100 rounded-full">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Drive Improvements</h4>
                    <p className="text-sm text-muted-foreground">
                      We use your feedback to continuously improve our services
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-purple-100 rounded-full">
                    <Award className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Recognize Excellence</h4>
                    <p className="text-sm text-muted-foreground">
                      Highlight outstanding instructors and exceptional service
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="write-student-review" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Write a Student Review
                </CardTitle>
                <p className="text-muted-foreground">
                  As a registered student, rate your instructor and share your learning experience.
                </p>
              </CardHeader>
              <CardContent>
                <StudentReviewForm />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Student Review Benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">Verified Reviews</h4>
                  <p className="text-sm text-blue-800">
                    As a registered student, your review is verified and carries more weight in our rating system.
                  </p>
                </div>

                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">Detailed Feedback</h4>
                  <p className="text-sm text-green-800">
                    Rate specific aspects like teaching quality, punctuality, and communication skills.
                  </p>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">Impact Instructor Ratings</h4>
                  <p className="text-sm text-purple-800">
                    Your feedback directly impacts instructor ratings and helps improve the overall quality of instruction.
                  </p>
                </div>

                <Badge variant="secondary" className="w-full justify-center">
                  Login Required for Student Reviews
                </Badge>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}