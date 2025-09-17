'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Calendar,
  Clock,
  User,
  MapPin,
  Star,
  CheckCircle,
  AlertCircle,
  Plus,
  Filter,
  MessageSquare,
  Phone,
  Video,
  Download,
  Edit,
  XCircle
} from 'lucide-react';

interface StudentBooking {
  id: number;
  bookingReference: string;
  courseTitle: string;
  instructorName: string;
  instructorPhoto?: string;
  instructorRating: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  scheduledDate: string;
  startTime: string;
  endTime: string;
  location: string;
  transmissionType: 'manual' | 'automatic';
  totalCost: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  completedLessons: number;
  totalLessons: number;
  progress: number;
  nextLesson?: string;
  canReschedule: boolean;
  canCancel: boolean;
}

interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
  totalHours: number;
  level: string;
  features: string[];
}

export default function StudentBookingsPage() {
  const [bookings, setBookings] = useState<StudentBooking[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'current' | 'history' | 'new'>('current');
  const [selectedBooking, setSelectedBooking] = useState<StudentBooking | null>(null);
  const [isRescheduleModalOpen, setIsRescheduleModalOpen] = useState(false);
  const [isNewBookingModalOpen, setIsNewBookingModalOpen] = useState(false);

  useEffect(() => {
    loadBookings();
    loadCourses();
  }, []);

  const loadBookings = async () => {
    try {
      // Mock data - replace with actual API call
      const mockBookings: StudentBooking[] = [
        {
          id: 1,
          bookingReference: 'BK-2024-001',
          courseTitle: 'Complete Beginner Course',
          instructorName: 'Sarah Wilson',
          instructorRating: 4.9,
          status: 'confirmed',
          scheduledDate: '2024-04-20',
          startTime: '10:00',
          endTime: '12:00',
          location: 'City Centre',
          transmissionType: 'manual',
          totalCost: 399,
          paymentStatus: 'paid',
          completedLessons: 8,
          totalLessons: 30,
          progress: 27,
          nextLesson: '2024-04-22T10:00:00Z',
          canReschedule: true,
          canCancel: true
        },
        {
          id: 2,
          bookingReference: 'BK-2024-002',
          courseTitle: 'Highway Confidence Builder',
          instructorName: 'Michael Chen',
          instructorRating: 4.7,
          status: 'pending',
          scheduledDate: '2024-04-25',
          startTime: '14:00',
          endTime: '16:00',
          location: 'North Region',
          transmissionType: 'automatic',
          totalCost: 199,
          paymentStatus: 'pending',
          completedLessons: 0,
          totalLessons: 15,
          progress: 0,
          canReschedule: false,
          canCancel: true
        },
        {
          id: 3,
          bookingReference: 'BK-2024-003',
          courseTitle: 'Test Preparation Intensive',
          instructorName: 'Emma Davis',
          instructorRating: 4.8,
          status: 'completed',
          scheduledDate: '2024-03-15',
          startTime: '09:00',
          endTime: '11:00',
          location: 'South District',
          transmissionType: 'manual',
          totalCost: 179,
          paymentStatus: 'paid',
          completedLessons: 10,
          totalLessons: 10,
          progress: 100,
          canReschedule: false,
          canCancel: false
        }
      ];

      setBookings(mockBookings);
    } catch (error) {
      console.error('Failed to load bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCourses = async () => {
    try {
      const mockCourses: Course[] = [
        {
          id: 1,
          title: 'Complete Beginner Course',
          description: 'Perfect for absolute beginners - learn driving fundamentals from the ground up.',
          price: 399,
          totalHours: 30,
          level: 'Beginner',
          features: ['30 hours of instruction', 'Theory test preparation', 'Mock practical tests', 'Highway training']
        },
        {
          id: 2,
          title: 'Highway Confidence Builder',
          description: 'Build confidence on highways and motorways with advanced techniques.',
          price: 199,
          totalHours: 15,
          level: 'Intermediate',
          features: ['15 hours of instruction', 'Motorway training', 'High-speed maneuvering', 'Weather conditions']
        }
      ];
      setCourses(mockCourses);
    } catch (error) {
      console.error('Failed to load courses:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-green-100 text-green-800',
      completed: 'bg-blue-100 text-blue-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[status as keyof typeof colors]}>{status}</Badge>;
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  const handleReschedule = (booking: StudentBooking) => {
    setSelectedBooking(booking);
    setIsRescheduleModalOpen(true);
  };

  const handleCancelBooking = async (bookingId: number) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      try {
        // Mock API call
        setBookings(prev => prev.map(booking =>
          booking.id === bookingId ? { ...booking, status: 'cancelled' } : booking
        ));
        alert('Booking cancelled successfully');
      } catch (error) {
        alert('Failed to cancel booking');
      }
    }
  };

  const currentBookings = bookings.filter(b => b.status === 'confirmed' || b.status === 'pending');
  const historyBookings = bookings.filter(b => b.status === 'completed' || b.status === 'cancelled');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-600">Manage your driving lesson bookings and schedule</p>
        </div>
        <Button onClick={() => setIsNewBookingModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Book New Course
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Bookings</p>
                <p className="text-3xl font-bold text-blue-600">{currentBookings.length}</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-green-600">
                  {bookings.filter(b => b.status === 'completed').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Lessons</p>
                <p className="text-3xl font-bold text-purple-600">
                  {bookings.reduce((sum, b) => sum + b.completedLessons, 0)}
                </p>
              </div>
              <User className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Next Lesson</p>
                <p className="text-lg font-bold text-orange-600">
                  {currentBookings.length > 0 && currentBookings[0].nextLesson
                    ? new Date(currentBookings[0].nextLesson).toLocaleDateString()
                    : 'None'
                  }
                </p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {[
          { id: 'current', label: 'Current Bookings', count: currentBookings.length },
          { id: 'history', label: 'History', count: historyBookings.length },
          { id: 'new', label: 'Book New Course', count: 0 }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            {tab.label}
            {tab.count > 0 && (
              <span className="ml-2 px-2 py-1 text-xs bg-blue-100 text-blue-600 rounded-full">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Current Bookings Tab */}
      {activeTab === 'current' && (
        <div className="space-y-6">
          {currentBookings.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Bookings</h3>
                <p className="text-gray-600 mb-4">You don't have any active lesson bookings at the moment.</p>
                <Button onClick={() => setActiveTab('new')}>
                  Book Your First Course
                </Button>
              </CardContent>
            </Card>
          ) : (
            currentBookings.map(booking => (
              <Card key={booking.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{booking.courseTitle}</h3>
                        <p className="text-gray-600">with {booking.instructorName}</p>
                        <div className="flex items-center gap-1 mt-1">
                          {renderStars(Math.floor(booking.instructorRating))}
                          <span className="text-sm text-gray-600 ml-1">({booking.instructorRating})</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(booking.status)}
                      <p className="text-sm text-gray-600 mt-1">Ref: {booking.bookingReference}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Schedule</h4>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(booking.scheduledDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {booking.startTime} - {booking.endTime}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {booking.location}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Progress</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Completed Lessons</span>
                          <span>{booking.completedLessons}/{booking.totalLessons}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className="bg-blue-600 h-3 rounded-full transition-all duration-300" 
                            style={{ width: `${booking.progress}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-600 text-center">{booking.progress}% Complete</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Payment</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Total Cost:</span>
                          <span className="font-medium">£{booking.totalCost}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Status:</span>
                          <Badge className={
                            booking.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                            booking.paymentStatus === 'pending' ? 'bg-orange-100 text-orange-800' :
                            'bg-gray-100 text-gray-800'
                          }>
                            {booking.paymentStatus}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Message Instructor
                      </Button>
                      <Button variant="outline" size="sm">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Instructor
                      </Button>
                    </div>
                    <div className="flex gap-2">
                      {booking.canReschedule && (
                        <Button variant="outline" size="sm" onClick={() => handleReschedule(booking)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Reschedule
                        </Button>
                      )}
                      {booking.canCancel && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleCancelBooking(booking.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          {historyBookings.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <CheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Booking History</h3>
                <p className="text-gray-600">Your completed and cancelled bookings will appear here.</p>
              </CardContent>
            </Card>
          ) : (
            historyBookings.map(booking => (
              <Card key={booking.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        booking.status === 'completed' ? 'bg-green-100' : 'bg-red-100'
                      }`}>
                        {booking.status === 'completed' ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold">{booking.courseTitle}</h3>
                        <p className="text-gray-600">with {booking.instructorName}</p>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                          <span>{new Date(booking.scheduledDate).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>{booking.completedLessons}/{booking.totalLessons} lessons</span>
                          <span>•</span>
                          <span>£{booking.totalCost}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(booking.status)}
                      {booking.status === 'completed' && (
                        <Button variant="outline" size="sm" className="mt-2">
                          <Star className="w-4 h-4 mr-2" />
                          Rate & Review
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* New Booking Tab */}
      {activeTab === 'new' && (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Course</h2>
            <p className="text-gray-600">Select a course that matches your experience level and goals</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map(course => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{course.title}</CardTitle>
                      <Badge className="mt-2">{course.level}</Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">£{course.price}</div>
                      <div className="text-sm text-gray-500">{course.totalHours} hours</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700">{course.description}</p>
                  
                  <div>
                    <h4 className="font-medium mb-2">What's Included:</h4>
                    <ul className="space-y-1">
                      {course.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full" onClick={() => setIsNewBookingModalOpen(true)}>
                    Book This Course
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {isRescheduleModalOpen && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">Reschedule Booking</h2>
              <p className="text-gray-600 mb-4">
                Reschedule your lesson for <strong>{selectedBooking.courseTitle}</strong>
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">New Date</label>
                  <Input type="date" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">New Time</label>
                  <select className="w-full p-2 border border-gray-300 rounded-md">
                    <option value="09:00">9:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="16:00">4:00 PM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Reason for Reschedule</label>
                  <textarea 
                    className="w-full p-2 border border-gray-300 rounded-md h-20 resize-none"
                    placeholder="Optional: Let us know why you need to reschedule"
                  />
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <Button variant="outline" onClick={() => setIsRescheduleModalOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={() => setIsRescheduleModalOpen(false)} className="flex-1">
                  Confirm Reschedule
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Booking Modal */}
      {isNewBookingModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">Book New Course</h2>
              
              <div className="space-y-6">
                {/* Course Selection */}
                <div>
                  <label className="block text-sm font-medium mb-2">Select Course</label>
                  <select className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500">
                    <option value="">Choose a course...</option>
                    {courses.map(course => (
                      <option key={course.id} value={course.id}>
                        {course.title} - £{course.price} ({course.totalHours} hours)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Instructor Preference */}
                <div>
                  <label className="block text-sm font-medium mb-2">Instructor Preference</label>
                  <select className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500">
                    <option value="">Any available instructor</option>
                    <option value="1">Sarah Wilson (4.9★)</option>
                    <option value="2">Michael Chen (4.7★)</option>
                    <option value="3">Emma Davis (4.8★)</option>
                  </select>
                </div>

                {/* Transmission Type */}
                <div>
                  <label className="block text-sm font-medium mb-2">Transmission Type</label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex items-center p-3 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50">
                      <input type="radio" name="transmission" value="manual" className="mr-2" />
                      Manual
                    </label>
                    <label className="flex items-center p-3 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50">
                      <input type="radio" name="transmission" value="automatic" className="mr-2" />
                      Automatic
                    </label>
                  </div>
                </div>

                {/* Schedule Preference */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Preferred Start Date</label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Preferred Time</label>
                    <select className="w-full p-2 border border-gray-300 rounded-md">
                      <option value="morning">Morning (9am - 12pm)</option>
                      <option value="afternoon">Afternoon (12pm - 5pm)</option>
                      <option value="evening">Evening (5pm - 8pm)</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Location</label>
                  <Input placeholder="e.g., City Centre, North Region..." />
                </div>

                {/* Special Requirements */}
                <div>
                  <label className="block text-sm font-medium mb-2">Special Requirements or Notes</label>
                  <textarea 
                    className="w-full p-3 border border-gray-300 rounded-md h-24 resize-none"
                    placeholder="Any special requirements, medical conditions, or preferences..."
                  />
                </div>

                {/* Emergency Contact */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Emergency Contact Name</label>
                    <Input placeholder="Full name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Emergency Contact Phone</label>
                    <Input placeholder="Phone number" />
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-8">
                <Button variant="outline" onClick={() => setIsNewBookingModalOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={() => setIsNewBookingModalOpen(false)} className="flex-1">
                  Submit Booking Request
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}