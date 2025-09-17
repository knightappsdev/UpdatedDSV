'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Calendar, Clock, Plus, Search, Filter, Edit, Trash2, 
  CheckCircle, XCircle, AlertTriangle, User, Car, Phone,
  Mail, MapPin, Navigation, RefreshCw, X, Eye, BookOpen
} from 'lucide-react';

interface Booking {
  id: string;
  studentId: string;
  studentName: string;
  studentPhone: string;
  instructorId: string;
  instructorName: string;
  date: string;
  time: string;
  duration: number;
  lessonType: 'practical' | 'theory' | 'test_preparation' | 'highway' | 'parking';
  vehicle: 'manual' | 'automatic';
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show';
  location: string;
  notes: string;
  price: number;
  createdDate: string;
}

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
}

interface Instructor {
  id: string;
  name: string;
  email: string;
  specializations: string[];
  vehicleTypes: string[];
}
export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('');
  
  const [showNewBookingModal, setShowNewBookingModal] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [showCreateNewStudent, setShowCreateNewStudent] = useState(false);
  const [creatingNewStudent, setCreatingNewStudent] = useState(false);
  
  const [bookingForm, setBookingForm] = useState({
    studentId: '', instructorId: '', date: '', time: '', duration: 1,
    lessonType: 'practical' as Booking['lessonType'], vehicle: 'manual' as Booking['vehicle'],
    location: '', notes: '', price: 45
  });

  const [newStudentForm, setNewStudentForm] = useState({
    name: '', email: '', phone: '', address: '', dateOfBirth: '',
    course: 'beginner', emergencyContactName: '', emergencyContactPhone: ''
  });

  const mockStudents: Student[] = [
    { id: '1', name: 'Emma Johnson', email: 'emma@email.com', phone: '+44 7456 123789', course: 'Beginner' },
    { id: '2', name: 'Michael Chen', email: 'michael@email.com', phone: '+44 7456 456789', course: 'Intensive' },
    { id: '3', name: 'Sophie Williams', email: 'sophie@email.com', phone: '+44 7456 789123', course: 'Beginner' },
    { id: '4', name: 'James Wilson', email: 'james@email.com', phone: '+44 7456 321654', course: 'Advanced' }
  ];

  const mockInstructors: Instructor[] = [
    { id: '1', name: 'Sarah Wilson', email: 'sarah@driveschool.com', specializations: ['Beginner', 'Highway'], vehicleTypes: ['manual', 'automatic'] },
    { id: '2', name: 'David Brown', email: 'david@driveschool.com', specializations: ['Advanced', 'Test Prep'], vehicleTypes: ['manual'] },
    { id: '3', name: 'Emma Davis', email: 'emma@driveschool.com', specializations: ['Automatic', 'Parking'], vehicleTypes: ['automatic'] },
    { id: '4', name: 'John Smith', email: 'john@driveschool.com', specializations: ['Highway', 'Night'], vehicleTypes: ['manual', 'automatic'] }
  ];

  const mockBookings: Booking[] = [
    {
      id: '1', studentId: '1', studentName: 'Emma Johnson', studentPhone: '+44 7456 123789',
      instructorId: '1', instructorName: 'Sarah Wilson', date: '2024-02-15', time: '09:00',
      duration: 2, lessonType: 'practical', vehicle: 'manual', status: 'scheduled',
      location: 'Central London Test Center', notes: 'Focus on parallel parking', price: 90, createdDate: '2024-02-10'
    },
    {
      id: '2', studentId: '2', studentName: 'Michael Chen', studentPhone: '+44 7456 456789',
      instructorId: '2', instructorName: 'David Brown', date: '2024-02-15', time: '14:00',
      duration: 1, lessonType: 'test_preparation', vehicle: 'manual', status: 'completed',
      location: 'DVLA Test Center', notes: 'Pre-test practice session', price: 55, createdDate: '2024-02-08'
    }
  ];

  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [instructors] = useState<Instructor[]>(mockInstructors);

  useEffect(() => { loadBookings(); }, []);
  useEffect(() => { filterBookings(); }, [bookings, searchTerm, statusFilter, dateFilter]);
  useEffect(() => {
    setBookingForm(prev => ({ ...prev, price: calculatePrice() }));
  }, [bookingForm.duration, bookingForm.lessonType]);

  const loadBookings = async () => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setBookings(mockBookings);
    } catch (error) {
      console.error('Failed to load bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const createNewStudent = async () => {
    try {
      setCreatingNewStudent(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const newStudent: Student = {
        id: Date.now().toString(), name: newStudentForm.name,
        email: newStudentForm.email, phone: newStudentForm.phone, course: newStudentForm.course
      };

      setStudents(prev => [...prev, newStudent]);
      setBookingForm(prev => ({ ...prev, studentId: newStudent.id }));
      setShowCreateNewStudent(false);
      resetNewStudentForm();
    } catch (error) {
      console.error('Failed to create new student:', error);
    } finally {
      setCreatingNewStudent(false);
    }
  };

  const createBooking = async () => {
    try {
      const selectedStudent = students.find(s => s.id === bookingForm.studentId);
      const selectedInstructor = instructors.find(i => i.id === bookingForm.instructorId);
      
      if (!selectedStudent || !selectedInstructor) return;

      const newBooking: Booking = {
        id: Date.now().toString(), studentId: bookingForm.studentId, studentName: selectedStudent.name,
        studentPhone: selectedStudent.phone, instructorId: bookingForm.instructorId, instructorName: selectedInstructor.name,
        date: bookingForm.date, time: bookingForm.time, duration: bookingForm.duration,
        lessonType: bookingForm.lessonType, vehicle: bookingForm.vehicle, status: 'scheduled',
        location: bookingForm.location, notes: bookingForm.notes, price: bookingForm.price,
        createdDate: new Date().toISOString().split('T')[0]
      };

      setBookings(prev => [...prev, newBooking]);
      setShowNewBookingModal(false);
      resetBookingForm();
      resetNewStudentForm();
      setShowCreateNewStudent(false);
    } catch (error) {
      console.error('Failed to create booking:', error);
    }
  };

  const updateBookingStatus = async (id: string, status: Booking['status']) => {
    setBookings(prev => prev.map(booking => booking.id === id ? { ...booking, status } : booking));
  };

  const deleteBooking = async (id: string) => {
    setBookings(prev => prev.filter(booking => booking.id !== id));
    setDeleteConfirmId(null);
  };

  const filterBookings = () => {
    let filtered = bookings;
    if (searchTerm) {
      filtered = filtered.filter(booking =>
        booking.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.instructorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (statusFilter !== 'all') filtered = filtered.filter(booking => booking.status === statusFilter);
    if (dateFilter) filtered = filtered.filter(booking => booking.date === dateFilter);
    setFilteredBookings(filtered);
  };

  const resetBookingForm = () => {
    setBookingForm({
      studentId: '', instructorId: '', date: '', time: '', duration: 1,
      lessonType: 'practical', vehicle: 'manual', location: '', notes: '', price: 45
    });
  };

  const resetNewStudentForm = () => {
    setNewStudentForm({
      name: '', email: '', phone: '', address: '', dateOfBirth: '',
      course: 'beginner', emergencyContactName: '', emergencyContactPhone: ''
    });
  };

  const calculatePrice = () => {
    const baseRate = 45;
    const typeMultiplier = { practical: 1, theory: 0.8, test_preparation: 1.2, highway: 1.1, parking: 0.9 };
    return baseRate * bookingForm.duration * typeMultiplier[bookingForm.lessonType];
  };

  const getStatusBadge = (status: Booking['status']) => {
    const config = {
      scheduled: { color: 'bg-blue-100 text-blue-800', label: 'Scheduled' },
      completed: { color: 'bg-green-100 text-green-800', label: 'Completed' },
      cancelled: { color: 'bg-red-100 text-red-800', label: 'Cancelled' },
      no_show: { color: 'bg-yellow-100 text-yellow-800', label: 'No Show' }
    };
    return <Badge className={`${config[status].color} border`}>{config[status].label}</Badge>;
  };

  const getLessonTypeBadge = (type: Booking['lessonType']) => {
    const config = {
      practical: { color: 'bg-purple-100 text-purple-800', label: 'Practical' },
      theory: { color: 'bg-indigo-100 text-indigo-800', label: 'Theory' },
      test_preparation: { color: 'bg-orange-100 text-orange-800', label: 'Test Prep' },
      highway: { color: 'bg-cyan-100 text-cyan-800', label: 'Highway' },
      parking: { color: 'bg-pink-100 text-pink-800', label: 'Parking' }
    };
    return <Badge className={`${config[type].color} border text-xs`}>{config[type].label}</Badge>;
  };
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700">Loading Bookings...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Lesson Bookings</h1>
            <p className="text-gray-600">Manage driving lesson schedules and appointments</p>
          </div>
          <Button onClick={() => setShowNewBookingModal(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
            <Plus className="w-5 h-5" />
            New Booking
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                  <p className="text-3xl font-bold text-blue-600">{bookings.length}</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Scheduled Today</p>
                  <p className="text-3xl font-bold text-green-600">
                    {bookings.filter(b => b.date === new Date().toISOString().split('T')[0] && b.status === 'scheduled').length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-3xl font-bold text-purple-600">{bookings.filter(b => b.status === 'completed').length}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-orange-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Revenue (Week)</p>
                  <p className="text-3xl font-bold text-orange-600">
                    £{bookings.filter(b => b.status === 'completed').reduce((sum, b) => sum + b.price, 0)}
                  </p>
                </div>
                <BookOpen className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8 bg-white">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search by student, instructor, or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="sm:w-48">
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="all">All Status</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="no_show">No Show</option>
                </select>
              </div>
              <div className="sm:w-48">
                <Input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {filteredBookings.map((booking) => (
            <Card key={booking.id} className="bg-white hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{booking.studentName}</CardTitle>
                    <p className="text-sm text-gray-600">with {booking.instructorName}</p>
                  </div>
                  <div className="flex flex-col gap-2 items-end">
                    {getStatusBadge(booking.status)}
                    {getLessonTypeBadge(booking.lessonType)}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{booking.time} ({booking.duration}h)</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{booking.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Car className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700 capitalize">{booking.vehicle} transmission</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{booking.studentPhone}</span>
                  </div>
                </div>

                {booking.notes && (
                  <div className="bg-gray-50 p-3 rounded-md">
                    <p className="text-sm text-gray-700">{booking.notes}</p>
                  </div>
                )}

                <div className="flex justify-between items-center pt-4 border-t">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-green-600">£{booking.price}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    {booking.status === 'scheduled' && (
                      <>
                        <Button size="sm" onClick={() => updateBookingStatus(booking.id, 'completed')}
                          className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Complete
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                          className="text-red-600 border-red-300 hover:bg-red-50">
                          <XCircle className="w-4 h-4 mr-1" />
                          Cancel
                        </Button>
                      </>
                    )}
                    
                    <Button variant="outline" size="sm" onClick={() => setDeleteConfirmId(booking.id)}
                      className="text-red-600 border-red-300 hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBookings.length === 0 && (
          <Card className="bg-white">
            <CardContent className="p-12 text-center">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
              <p className="text-gray-500 mb-4">
                {searchTerm || statusFilter !== 'all' || dateFilter ? 'Try adjusting your search criteria.' : 'Get started by creating your first booking.'}
              </p>
              {(!searchTerm && statusFilter === 'all' && !dateFilter) && (
                <Button onClick={() => setShowNewBookingModal(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  New Booking
                </Button>
              )}
            </CardContent>
          </Card>
        )}
        {showNewBookingModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => setShowNewBookingModal(false)}></div>
            <div className="relative bg-white rounded-lg p-6 w-full max-w-5xl max-h-[90vh] overflow-y-auto mx-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Create New Booking</h2>
                <button onClick={() => {
                  setShowNewBookingModal(false); setShowCreateNewStudent(false);
                  resetBookingForm(); resetNewStudentForm();
                }} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-sm text-gray-600 mb-6">Schedule a new driving lesson for a student.</p>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <Label htmlFor="student-select">Select Student *</Label>
                      <Button type="button" variant="outline" size="sm"
                        onClick={() => setShowCreateNewStudent(!showCreateNewStudent)} className="text-xs">
                        {showCreateNewStudent ? 'Cancel' : '+ New Student'}
                      </Button>
                    </div>
                    
                    {!showCreateNewStudent ? (
                      <select value={bookingForm.studentId} 
                        onChange={(e) => setBookingForm(prev => ({...prev, studentId: e.target.value}))}
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="">Choose a student...</option>
                        {students.map(student => (
                          <option key={student.id} value={student.id}>{student.name} - {student.course} Course</option>
                        ))}
                      </select>
                    ) : (
                      <div className="border-2 border-dashed border-blue-300 p-4 rounded-lg bg-blue-50">
                        <h4 className="font-medium text-blue-900 mb-3">Create New Student</h4>
                        <div className="space-y-3">
                          <div>
                            <Label htmlFor="new-student-name">Full Name *</Label>
                            <Input id="new-student-name" value={newStudentForm.name}
                              onChange={(e) => setNewStudentForm(prev => ({...prev, name: e.target.value}))}
                              placeholder="Enter student's full name" />
                          </div>
                          
                          <div>
                            <Label htmlFor="new-student-email">Email *</Label>
                            <Input id="new-student-email" type="email" value={newStudentForm.email}
                              onChange={(e) => setNewStudentForm(prev => ({...prev, email: e.target.value}))}
                              placeholder="Enter email address" />
                          </div>
                          
                          <div>
                            <Label htmlFor="new-student-phone">Phone *</Label>
                            <Input id="new-student-phone" value={newStudentForm.phone}
                              onChange={(e) => setNewStudentForm(prev => ({...prev, phone: e.target.value}))}
                              placeholder="Enter phone number" />
                          </div>
                          
                          <div>
                            <Label htmlFor="new-student-course">Course Type</Label>
                            <select value={newStudentForm.course} 
                              onChange={(e) => setNewStudentForm(prev => ({...prev, course: e.target.value}))}
                              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                              <option value="beginner">Beginner Course</option>
                              <option value="intensive">Intensive Course</option>
                              <option value="refresher">Refresher Course</option>
                              <option value="advanced">Advanced Course</option>
                            </select>
                          </div>
                          
                          <Button onClick={createNewStudent}
                            disabled={!newStudentForm.name || !newStudentForm.email || !newStudentForm.phone || creatingNewStudent}
                            className="w-full bg-blue-600 hover:bg-blue-700">
                            {creatingNewStudent ? (
                              <>
                                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                                Creating...
                              </>
                            ) : (
                              <>
                                <Plus className="w-4 h-4 mr-2" />
                                Create Student
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="instructor-select">Select Instructor *</Label>
                    <select value={bookingForm.instructorId} 
                      onChange={(e) => setBookingForm(prev => ({...prev, instructorId: e.target.value}))}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Choose an instructor...</option>
                      {instructors.map(instructor => (
                        <option key={instructor.id} value={instructor.id}>
                          {instructor.name} - {instructor.specializations.join(', ')}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="lesson-date">Date *</Label>
                    <Input id="lesson-date" type="date" value={bookingForm.date}
                      onChange={(e) => setBookingForm(prev => ({...prev, date: e.target.value}))}
                      min={new Date().toISOString().split('T')[0]} />
                  </div>
                  
                  <div>
                    <Label htmlFor="lesson-time">Time *</Label>
                    <select value={bookingForm.time} 
                      onChange={(e) => setBookingForm(prev => ({...prev, time: e.target.value}))}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="">Select time...</option>
                      {Array.from({length: 20}, (_, i) => {
                        const hour = Math.floor(i / 2) + 8;
                        const minute = (i % 2) * 30;
                        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                        return <option key={time} value={time}>{time}</option>;
                      })}
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="duration">Duration (hours) *</Label>
                    <select value={bookingForm.duration} 
                      onChange={(e) => setBookingForm(prev => ({...prev, duration: parseFloat(e.target.value)}))}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value={1}>1 hour</option>
                      <option value={1.5}>1.5 hours</option>
                      <option value={2}>2 hours</option>
                      <option value={2.5}>2.5 hours</option>
                      <option value={3}>3 hours</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="lesson-type">Lesson Type</Label>
                    <select value={bookingForm.lessonType} 
                      onChange={(e) => setBookingForm(prev => ({...prev, lessonType: e.target.value as Booking['lessonType']}))}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="practical">Practical Driving</option>
                      <option value="theory">Theory Review</option>
                      <option value="test_preparation">Test Preparation</option>
                      <option value="highway">Highway Driving</option>
                      <option value="parking">Parking Practice</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="vehicle-type">Vehicle Type</Label>
                    <select value={bookingForm.vehicle} 
                      onChange={(e) => setBookingForm(prev => ({...prev, vehicle: e.target.value as Booking['vehicle']}))}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="manual">Manual Transmission</option>
                      <option value="automatic">Automatic Transmission</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="location">Meeting Location *</Label>
                    <Input id="location" value={bookingForm.location}
                      onChange={(e) => setBookingForm(prev => ({...prev, location: e.target.value}))}
                      placeholder="e.g., Central London Test Center" />
                  </div>
                  
                  <div>
                    <Label htmlFor="lesson-notes">Lesson Notes</Label>
                    <textarea id="lesson-notes" value={bookingForm.notes}
                      onChange={(e) => setBookingForm(prev => ({...prev, notes: e.target.value}))}
                      placeholder="Any specific focus areas or instructions..." rows={3}
                      className="w-full p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-md">
                    <h4 className="font-medium text-blue-900 mb-2">Pricing Summary</h4>
                    <div className="space-y-1 text-sm text-blue-800">
                      <div className="flex justify-between">
                        <span>Base Rate (per hour):</span>
                        <span>£45.00</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Duration:</span>
                        <span>{bookingForm.duration} hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lesson Type Modifier:</span>
                        <span>{bookingForm.lessonType === 'test_preparation' ? '+20%' : bookingForm.lessonType === 'theory' ? '-20%' : 'Standard'}</span>
                      </div>
                      <hr className="border-blue-200 my-2" />
                      <div className="flex justify-between font-semibold">
                        <span>Total Price:</span>
                        <span>£{bookingForm.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {bookingForm.studentId && bookingForm.instructorId && (
                    <div className="bg-green-50 p-4 rounded-md">
                      <h4 className="font-medium text-green-900 mb-2">Booking Summary</h4>
                      <p className="text-sm text-green-800">
                        <strong>{students.find(s => s.id === bookingForm.studentId)?.name}</strong> will have a{' '}
                        <strong>{bookingForm.duration}-hour {bookingForm.lessonType}</strong> lesson with{' '}
                        <strong>{instructors.find(i => i.id === bookingForm.instructorId)?.name}</strong>
                      </p>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex justify-end gap-3 mt-6 pt-6 border-t">
                <Button variant="outline" onClick={() => {
                  setShowNewBookingModal(false); setShowCreateNewStudent(false);
                  resetBookingForm(); resetNewStudentForm();
                }}>
                  Cancel
                </Button>
                <Button onClick={createBooking} 
                  disabled={!bookingForm.studentId || !bookingForm.instructorId || !bookingForm.date || 
                           !bookingForm.time || !bookingForm.location || creatingNewStudent}
                  className="bg-blue-600 hover:bg-blue-700">
                  Create Booking
                </Button>
              </div>
            </div>
          </div>
        )}

        {deleteConfirmId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => setDeleteConfirmId(null)}></div>
            <div className="relative bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Booking</h3>
              <p className="text-sm text-gray-600 mb-6">
                Are you sure you want to delete this booking? This action cannot be undone.
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={() => deleteBooking(deleteConfirmId)}
                  className="bg-red-600 hover:bg-red-700">
                  Delete
                </Button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
} 