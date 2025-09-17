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
  Phone,
  Mail,
  CheckCircle,
  XCircle,
  AlertCircle,
  MessageSquare,
  MapPin,
  Star,
  Filter,
  Search,
  Download,
  Eye,
  Edit,
  Navigation,
  DollarSign,
  TrendingUp,
  Users,
  BookOpen
} from 'lucide-react';

interface InstructorBooking {
  id: number;
  bookingReference: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  studentPhoto?: string;
  courseTitle: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'rescheduled';
  scheduledDate: string;
  startTime: string;
  endTime: string;
  duration: number;
  location: string;
  transmissionType: 'manual' | 'automatic';
  lessonType: 'first_lesson' | 'regular_lesson' | 'test_preparation' | 'mock_test';
  studentLevel: 'beginner' | 'intermediate' | 'advanced';
  specialRequirements?: string;
  notes?: string;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  lessonNumber: number;
  totalLessons: number;
  studentProgress: number;
  canReschedule: boolean;
  reminderSent: boolean;
  createdAt: string;
}

interface WeeklySchedule {
  date: string;
  lessons: InstructorBooking[];
  totalEarnings: number;
}

export default function InstructorBookingsPage() {
  const [bookings, setBookings] = useState<InstructorBooking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<InstructorBooking[]>([]);
  const [weeklySchedule, setWeeklySchedule] = useState<WeeklySchedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'pending' | 'today' | 'week' | 'all'>('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<InstructorBooking | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  
  const [stats, setStats] = useState({
    pendingRequests: 0,
    todayLessons: 0,
    weeklyEarnings: 0,
    completionRate: 0,
    averageRating: 0
  });
  useEffect(() => {
    loadBookings();
    generateWeeklySchedule();
  }, []);

  useEffect(() => {
    filterBookings();
  }, [bookings, activeTab, searchTerm]);

  const loadBookings = async () => {
    try {
      // Mock data - replace with actual API call
      const mockBookings: InstructorBooking[] = [
        {
          id: 1,
          bookingReference: 'BK-2024-001',
          studentName: 'Emily Johnson',
          studentEmail: 'emily.johnson@email.com',
          studentPhone: '+44 123 456 7890',
          courseTitle: 'Complete Beginner Course',
          status: 'pending',
          scheduledDate: '2024-04-20',
          startTime: '10:00',
          endTime: '12:00',
          duration: 120,
          location: 'City Centre',
          transmissionType: 'manual',
          lessonType: 'first_lesson',
          studentLevel: 'beginner',
          specialRequirements: 'First-time learner, needs extra patience',
          paymentStatus: 'pending',
          lessonNumber: 1,
          totalLessons: 30,
          studentProgress: 0,
          canReschedule: true,
          reminderSent: false,
          createdAt: '2024-04-15T09:00:00Z'
        },
        {
          id: 2,
          bookingReference: 'BK-2024-002',
          studentName: 'Michael Chen',
          studentEmail: 'michael.chen@email.com',
          studentPhone: '+44 123 456 7891',
          courseTitle: 'Highway Confidence Builder',
          status: 'confirmed',
          scheduledDate: '2024-04-20',
          startTime: '14:00',
          endTime: '16:00',
          duration: 120,
          location: 'North Region',
          transmissionType: 'automatic',
          lessonType: 'regular_lesson',
          studentLevel: 'intermediate',
          notes: 'Motorway practice session',
          paymentStatus: 'paid',
          lessonNumber: 8,
          totalLessons: 15,
          studentProgress: 53,
          canReschedule: true,
          reminderSent: true,
          createdAt: '2024-04-10T11:30:00Z'
        },
        {
          id: 3,
          bookingReference: 'BK-2024-003',
          studentName: 'Sarah Thompson',
          studentEmail: 'sarah.thompson@email.com',
          studentPhone: '+44 123 456 7892',
          courseTitle: 'Test Preparation Intensive',
          status: 'confirmed',
          scheduledDate: '2024-04-20',
          startTime: '09:00',
          endTime: '11:00',
          duration: 120,
          location: 'Test Centre Area',
          transmissionType: 'manual',
          lessonType: 'test_preparation',
          studentLevel: 'advanced',
          notes: 'Final lesson before test next week',
          paymentStatus: 'paid',
          lessonNumber: 10,
          totalLessons: 10,
          studentProgress: 90,
          canReschedule: false,
          reminderSent: true,
          createdAt: '2024-04-12T14:20:00Z'
        },
        {
          id: 4,
          bookingReference: 'BK-2024-004',
          studentName: 'David Rodriguez',
          studentEmail: 'david.rodriguez@email.com',
          studentPhone: '+44 123 456 7893',
          courseTitle: 'Mock Test Session',
          status: 'pending',
          scheduledDate: '2024-04-21',
          startTime: '11:00',
          endTime: '12:00',
          duration: 60,
          location: 'Test Route Practice',
          transmissionType: 'manual',
          lessonType: 'mock_test',
          studentLevel: 'advanced',
          specialRequirements: 'Nervous about test, needs encouragement',
          paymentStatus: 'pending',
          lessonNumber: 1,
          totalLessons: 3,
          studentProgress: 0,
          canReschedule: true,
          reminderSent: false,
          createdAt: '2024-04-18T16:45:00Z'
        },
        {
          id: 5,
          bookingReference: 'BK-2024-005',
          studentName: 'Lisa Wang',
          studentEmail: 'lisa.wang@email.com',
          studentPhone: '+44 123 456 7894',
          courseTitle: 'Refresher Course',
          status: 'completed',
          scheduledDate: '2024-04-19',
          startTime: '15:00',
          endTime: '17:00',
          duration: 120,
          location: 'City Centre',
          transmissionType: 'automatic',
          lessonType: 'regular_lesson',
          studentLevel: 'intermediate',
          notes: 'Excellent progress, very confident driver',
          paymentStatus: 'paid',
          lessonNumber: 5,
          totalLessons: 5,
          studentProgress: 100,
          canReschedule: false,
          reminderSent: true,
          createdAt: '2024-04-05T10:15:00Z'
        }
      ];

      setBookings(mockBookings);
      
      // Calculate stats
      const today = new Date().toDateString();
      const todayBookings = mockBookings.filter(b => 
        new Date(b.scheduledDate).toDateString() === today && b.status === 'confirmed'
      );
      
      const stats = {
        pendingRequests: mockBookings.filter(b => b.status === 'pending').length,
        todayLessons: todayBookings.length,
        weeklyEarnings: mockBookings
          .filter(b => b.status === 'completed' || b.status === 'confirmed')
          .reduce((sum, b) => sum + (b.duration / 60 * 25), 0), // £25 per hour
        completionRate: Math.round(
          (mockBookings.filter(b => b.status === 'completed').length / mockBookings.length) * 100
        ),
        averageRating: 4.8
      };
      setStats(stats);
    } catch (error) {
      console.error('Failed to load bookings:', error);
    } finally {
      setLoading(false);
    }
  };
  const generateWeeklySchedule = () => {
    // Generate next 7 days schedule
    const schedule: WeeklySchedule[] = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayLessons = bookings.filter(b => b.scheduledDate === dateStr && b.status === 'confirmed');
      const dailyEarnings = dayLessons.reduce((sum, lesson) => sum + (lesson.duration / 60 * 25), 0);
      
      schedule.push({
        date: dateStr,
        lessons: dayLessons,
        totalEarnings: dailyEarnings
      });
    }
    setWeeklySchedule(schedule);
  };

  const filterBookings = () => {
    let filtered = [...bookings];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(booking =>
        booking.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.courseTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.bookingReference.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Tab filter
    const today = new Date().toDateString();
    switch (activeTab) {
      case 'pending':
        filtered = filtered.filter(b => b.status === 'pending');
        break;
      case 'today':
        filtered = filtered.filter(b => 
          new Date(b.scheduledDate).toDateString() === today && 
          (b.status === 'confirmed' || b.status === 'pending')
        );
        break;
      case 'week':
        const weekStart = new Date();
        const weekEnd = new Date();
        weekEnd.setDate(weekEnd.getDate() + 7);
        filtered = filtered.filter(b => {
          const bookingDate = new Date(b.scheduledDate);
          return bookingDate >= weekStart && bookingDate <= weekEnd && b.status === 'confirmed';
        });
        break;
    }

    setFilteredBookings(filtered);
  };

  const handleAcceptBooking = async (bookingId: number) => {
    try {
      setBookings(prev => prev.map(booking =>
        booking.id === bookingId ? { ...booking, status: 'confirmed' } : booking
      ));
      alert('Booking accepted successfully!');
    } catch (error) {
      alert('Failed to accept booking');
    }
  };

  const handleDeclineBooking = async (bookingId: number) => {
    const reason = prompt('Please provide a reason for declining this booking:');
    if (reason) {
      try {
        setBookings(prev => prev.map(booking =>
          booking.id === bookingId ? { ...booking, status: 'cancelled' } : booking
        ));
        alert('Booking declined');
      } catch (error) {
        alert('Failed to decline booking');
      }
    }
  };

  const handleCompleteLesson = async (bookingId: number) => {
    try {
      setBookings(prev => prev.map(booking =>
        booking.id === bookingId ? { ...booking, status: 'completed' } : booking
      ));
      alert('Lesson marked as completed');
    } catch (error) {
      alert('Failed to complete lesson');
    }
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-green-100 text-green-800',
      completed: 'bg-blue-100 text-blue-800',
      cancelled: 'bg-red-100 text-red-800',
      rescheduled: 'bg-purple-100 text-purple-800'
    };
    return <Badge className={colors[status as keyof typeof colors]}>{status}</Badge>;
  };

  const getLessonTypeBadge = (type: string) => {
    const colors = {
      first_lesson: 'bg-green-100 text-green-800',
      regular_lesson: 'bg-blue-100 text-blue-800',
      test_preparation: 'bg-orange-100 text-orange-800',
      mock_test: 'bg-purple-100 text-purple-800'
    };
    const labels = {
      first_lesson: 'First Lesson',
      regular_lesson: 'Regular',
      test_preparation: 'Test Prep',
      mock_test: 'Mock Test'
    };
    return (
      <Badge className={colors[type as keyof typeof colors]}>
        {labels[type as keyof typeof labels]}
      </Badge>
    );
  };

  const openViewModal = (booking: InstructorBooking) => {
    setSelectedBooking(booking);
    setIsViewModalOpen(true);
  };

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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-600">Manage your lesson requests and schedule</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Schedule
          </Button>
          <Button onClick={() => setIsScheduleModalOpen(true)}>
            <Calendar className="w-4 h-4 mr-2" />
            Set Availability
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Requests</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pendingRequests}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today's Lessons</p>
                <p className="text-3xl font-bold text-green-600">{stats.todayLessons}</p>
              </div>
              <Calendar className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Weekly Earnings</p>
                <p className="text-3xl font-bold text-purple-600">£{stats.weeklyEarnings}</p>
              </div>
              <DollarSign className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                <p className="text-3xl font-bold text-blue-600">{stats.completionRate}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Rating</p>
                <p className="text-3xl font-bold text-orange-600">{stats.averageRating}</p>
              </div>
              <Star className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {[
          { id: 'pending', label: 'Pending Requests', count: stats.pendingRequests },
          { id: 'today', label: "Today's Lessons", count: stats.todayLessons },
          { id: 'week', label: 'This Week', count: 0 },
          { id: 'all', label: 'All Bookings', count: 0 }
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
              <span className="ml-2 px-2 py-1 text-xs bg-red-100 text-red-600 rounded-full">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search bookings, students, or courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>
      {/* Bookings Content */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {activeTab === 'pending' ? 'No Pending Requests' : 'No Bookings Found'}
              </h3>
              <p className="text-gray-600">
                {activeTab === 'pending' 
                  ? 'All caught up! No new lesson requests at the moment.'
                  : 'No bookings match your current filter criteria.'
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredBookings.map(booking => (
            <Card key={booking.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{booking.studentName}</h3>
                      <p className="text-gray-600">{booking.courseTitle}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {getStatusBadge(booking.status)}
                        {getLessonTypeBadge(booking.lessonType)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{booking.bookingReference}</p>
                    <p className="text-sm text-gray-500">
                      Lesson {booking.lessonNumber}/{booking.totalLessons}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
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
                    <h4 className="font-medium text-gray-900 mb-2">Student Info</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        {booking.studentEmail}
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        {booking.studentPhone}
                      </div>
                      <div>
                        <Badge className="text-xs">
                          {booking.studentLevel} level
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Lesson Details</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div>Duration: {booking.duration} minutes</div>
                      <div>Transmission: {booking.transmissionType}</div>
                      <div>Progress: {booking.studentProgress}%</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Payment</h4>
                    <div className="space-y-1 text-sm">
                      <Badge className={
                        booking.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                        booking.paymentStatus === 'pending' ? 'bg-orange-100 text-orange-800' :
                        'bg-gray-100 text-gray-800'
                      }>
                        {booking.paymentStatus}
                      </Badge>
                      <div className="text-gray-600">
                        £{(booking.duration / 60 * 25).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Special Requirements or Notes */}
                {(booking.specialRequirements || booking.notes) && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-1">
                      {booking.specialRequirements ? 'Special Requirements' : 'Notes'}
                    </h4>
                    <p className="text-sm text-blue-800">
                      {booking.specialRequirements || booking.notes}
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex justify-between items-center pt-4 border-t">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => openViewModal(booking)}>
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message Student
                    </Button>
                    <Button variant="outline" size="sm">
                      <Phone className="w-4 h-4 mr-2" />
                      Call Student
                    </Button>
                  </div>
                  
                  <div className="flex gap-2">
                    {booking.status === 'pending' && (
                      <>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeclineBooking(booking.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Decline
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => handleAcceptBooking(booking.id)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Accept
                        </Button>
                      </>
                    )}
                    
                    {booking.status === 'confirmed' && (
                      <>
                        {booking.canReschedule && (
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4 mr-2" />
                            Reschedule
                          </Button>
                        )}
                        <Button 
                          size="sm"
                          onClick={() => handleCompleteLesson(booking.id)}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Complete Lesson
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
      {/* View Booking Details Modal */}
      {isViewModalOpen && selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b">
              <div>
                <h2 className="text-2xl font-bold">Lesson Details</h2>
                <p className="text-gray-600">{selectedBooking.bookingReference}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setIsViewModalOpen(false)}>
                <XCircle className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
              {/* Student Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Student Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-600">Name</label>
                      <p className="text-gray-900">{selectedBooking.studentName}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Email</label>
                      <p className="text-gray-900">{selectedBooking.studentEmail}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Phone</label>
                      <p className="text-gray-900">{selectedBooking.studentPhone}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Experience Level</label>
                      <Badge>{selectedBooking.studentLevel}</Badge>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Progress</label>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${selectedBooking.studentProgress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600">{selectedBooking.studentProgress}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Lesson Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-600">Course</label>
                      <p className="text-gray-900">{selectedBooking.courseTitle}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Lesson Type</label>
                      {getLessonTypeBadge(selectedBooking.lessonType)}
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Date & Time</label>
                      <p className="text-gray-900">
                        {new Date(selectedBooking.scheduledDate).toLocaleDateString()} 
                        {' '}{selectedBooking.startTime} - {selectedBooking.endTime}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Duration</label>
                      <p className="text-gray-900">{selectedBooking.duration} minutes</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Location</label>
                      <p className="text-gray-900">{selectedBooking.location}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Transmission</label>
                      <p className="text-gray-900">{selectedBooking.transmissionType}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Special Requirements */}
              {selectedBooking.specialRequirements && (
                <Card>
                  <CardHeader>
                    <CardTitle>Special Requirements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{selectedBooking.specialRequirements}</p>
                  </CardContent>
                </Card>
              )}

              {/* Lesson Notes */}
              <Card>
                <CardHeader>
                  <CardTitle>Lesson Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <textarea
                    className="w-full p-3 border border-gray-300 rounded-md h-24 resize-none"
                    placeholder="Add notes about this lesson, student progress, areas to work on..."
                    defaultValue={selectedBooking.notes}
                  />
                  <div className="flex justify-end mt-2">
                    <Button size="sm">Save Notes</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}