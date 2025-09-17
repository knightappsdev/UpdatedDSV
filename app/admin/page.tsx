'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import {
  Users, Car, Calendar, BookOpen, TrendingUp, Clock, 
  CheckCircle, AlertTriangle, Plus, RefreshCw, UserPlus,
  Settings, BarChart3, Navigation, X, Edit, Trash2, 
  UserCheck, GraduationCap, Award, Mail, Phone, MapPin
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'instructor' | 'student' | 'staff';
  status: 'active' | 'inactive' | 'pending';
  createdDate: string;
  lastActive: string;
}

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  instructor: string;
  progress: number;
  status: 'active' | 'completed' | 'suspended';
  course: string;
}

interface Instructor {
  id: string;
  name: string;
  email: string;
  specializations: string[];
  students: number;
  rating: number;
  status: 'active' | 'inactive';
}

interface DashboardStats {
  totalStudents: number;
  activeStudents: number;
  completedStudents: number;
  totalInstructors: number;
  activeInstructors: number;
  pendingApprovals: number;
  todayLessons: number;
  weekRevenue: number;
}
export default function AdminDashboard() {
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  
  // Modal states
  const [showQuickAddModal, setShowQuickAddModal] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showAllocationModal, setShowAllocationModal] = useState(false);
  
  // Form states
  const [quickAddType, setQuickAddType] = useState<'student' | 'instructor'>('student');
  const [selectedStudent, setSelectedStudent] = useState<string>('');
  const [selectedInstructor, setSelectedInstructor] = useState<string>('');
  
  // Dashboard stats
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 245,
    activeStudents: 189,
    completedStudents: 56,
    totalInstructors: 12,
    activeInstructors: 10,
    pendingApprovals: 8,
    todayLessons: 24,
    weekRevenue: 4250
  });

  // Mock data
  const mockStudents: Student[] = [
    { id: '1', name: 'Emma Johnson', email: 'emma@email.com', phone: '+44 7456 123789', instructor: 'Sarah Wilson', progress: 60, status: 'active', course: 'Beginner' },
    { id: '2', name: 'Michael Chen', email: 'michael@email.com', phone: '+44 7456 456789', instructor: 'David Brown', progress: 83, status: 'active', course: 'Intensive' },
    { id: '3', name: 'Sophie Williams', email: 'sophie@email.com', phone: '+44 7456 789123', instructor: 'Emma Davis', progress: 20, status: 'active', course: 'Beginner' }
  ];

  const mockInstructors: Instructor[] = [
    { id: '1', name: 'Sarah Wilson', email: 'sarah@driveschool.com', specializations: ['Beginner', 'Highway'], students: 15, rating: 4.9, status: 'active' },
    { id: '2', name: 'David Brown', email: 'david@driveschool.com', specializations: ['Advanced', 'Motorway'], students: 12, rating: 4.7, status: 'active' },
    { id: '3', name: 'Emma Davis', email: 'emma@driveschool.com', specializations: ['Automatic', 'Elderly'], students: 8, rating: 4.8, status: 'active' }
  ];

  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [instructors, setInstructors] = useState<Instructor[]>(mockInstructors);
  
  // New user form state
  const [newUser, setNewUser] = useState({
    name: '', email: '', phone: '', role: 'student' as User['role'], password: ''
  });

  // Quick add form state
  const [quickAddData, setQuickAddData] = useState({
    name: '', email: '', phone: '', course: 'beginner', instructor: '', specialization: ''
  });
  // Refresh dashboard data
  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      // Simulate API calls
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Update stats with simulated new data
      setStats(prev => ({
        ...prev,
        activeStudents: prev.activeStudents + Math.floor(Math.random() * 5),
        todayLessons: Math.floor(Math.random() * 30) + 20,
        pendingApprovals: Math.floor(Math.random() * 10) + 2
      }));
      
      console.log('Dashboard refreshed successfully');
    } catch (error) {
      console.error('Failed to refresh dashboard:', error);
    } finally {
      setRefreshing(false);
    }
  };

  // Quick add functionality
  const handleQuickAdd = async () => {
    try {
      if (quickAddType === 'student') {
        const newStudent: Student = {
          id: Date.now().toString(),
          name: quickAddData.name,
          email: quickAddData.email,
          phone: quickAddData.phone,
          instructor: quickAddData.instructor,
          progress: 0,
          status: 'active',
          course: quickAddData.course
        };
        setStudents(prev => [...prev, newStudent]);
        setStats(prev => ({ ...prev, activeStudents: prev.activeStudents + 1, totalStudents: prev.totalStudents + 1 }));
      } else {
        const newInstructor: Instructor = {
          id: Date.now().toString(),
          name: quickAddData.name,
          email: quickAddData.email,
          specializations: [quickAddData.specialization],
          students: 0,
          rating: 0,
          status: 'active'
        };
        setInstructors(prev => [...prev, newInstructor]);
        setStats(prev => ({ ...prev, activeInstructors: prev.activeInstructors + 1, totalInstructors: prev.totalInstructors + 1 }));
      }
      
      setShowQuickAddModal(false);
      resetQuickAddForm();
    } catch (error) {
      console.error('Failed to add:', error);
    }
  };

  // Allocate student to instructor
  const handleStudentAllocation = async () => {
    try {
      setStudents(prev => 
        prev.map(student => 
          student.id === selectedStudent 
            ? { ...student, instructor: instructors.find(i => i.id === selectedInstructor)?.name || '' }
            : student
        )
      );
      setShowAllocationModal(false);
      setSelectedStudent('');
      setSelectedInstructor('');
    } catch (error) {
      console.error('Failed to allocate student:', error);
    }
  };

  // Create new user with role
  const handleCreateUser = async () => {
    try {
      const user: User = {
        id: Date.now().toString(),
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        status: 'active',
        createdDate: new Date().toISOString().split('T')[0],
        lastActive: new Date().toISOString().split('T')[0]
      };
      
      // Add to appropriate list based on role
      if (newUser.role === 'student') {
        const studentData: Student = {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          instructor: '',
          progress: 0,
          status: 'active',
          course: 'Beginner'
        };
        setStudents(prev => [...prev, studentData]);
        setStats(prev => ({ ...prev, totalStudents: prev.totalStudents + 1, activeStudents: prev.activeStudents + 1 }));
      } else if (newUser.role === 'instructor') {
        const instructorData: Instructor = {
          id: user.id,
          name: user.name,
          email: user.email,
          specializations: [],
          students: 0,
          rating: 0,
          status: 'active'
        };
        setInstructors(prev => [...prev, instructorData]);
        setStats(prev => ({ ...prev, totalInstructors: prev.totalInstructors + 1, activeInstructors: prev.activeInstructors + 1 }));
      }
      
      setShowUserModal(false);
      resetUserForm();
    } catch (error) {
      console.error('Failed to create user:', error);
    }
  };

  // Helper functions
  const resetQuickAddForm = () => {
    setQuickAddData({ name: '', email: '', phone: '', course: 'beginner', instructor: '', specialization: '' });
  };

  const resetUserForm = () => {
    setNewUser({ name: '', email: '', phone: '', role: 'student', password: '' });
  };

  const getUpcomingLessons = () => [
    { id: '1', student: 'Emma Johnson', instructor: 'Sarah Wilson', time: '09:00 AM', type: 'Practical' },
    { id: '2', student: 'Michael Chen', instructor: 'David Brown', time: '10:30 AM', type: 'Theory Review' },
    { id: '3', student: 'Sophie Williams', instructor: 'Emma Davis', time: '02:00 PM', type: 'Parking Practice' },
    { id: '4', student: 'James Wilson', instructor: 'Sarah Wilson', time: '03:30 PM', type: 'Highway Driving' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Enhanced Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's what's happening at DriveSchool Pro.</p>
          </div>
          
          <div className="flex gap-3">
            <Button 
              onClick={handleRefresh} 
              variant="outline" 
              disabled={refreshing}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </Button>
            
            <Button 
              onClick={() => setShowQuickAddModal(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" />
              Quick Add
            </Button>
            
            <Button 
              onClick={() => setShowUserModal(true)}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
            >
              <UserPlus className="w-4 h-4" />
              New User
            </Button>
            
            <Button 
              onClick={() => setShowAllocationModal(true)}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700"
            >
              <UserCheck className="w-4 h-4" />
              Allocate Student
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Students</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.totalStudents}</p>
                  <p className="text-sm text-green-600 mt-1">↗ {stats.activeStudents} active</p>
                </div>
                <Users className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Instructors</p>
                  <p className="text-3xl font-bold text-green-600">{stats.activeInstructors}</p>
                  <p className="text-sm text-gray-600 mt-1">of {stats.totalInstructors} total</p>
                </div>
                <Car className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-yellow-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Today's Lessons</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats.todayLessons}</p>
                  <p className="text-sm text-blue-600 mt-1">{getUpcomingLessons().length} upcoming</p>
                </div>
                <Calendar className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-red-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Approvals</p>
                  <p className="text-3xl font-bold text-red-600">{stats.pendingApprovals}</p>
                  <p className="text-sm text-red-600 mt-1">Requires attention</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Management Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Link href="/admin/students">
            <Card className="bg-white hover:shadow-lg transition-shadow duration-300 cursor-pointer border-2 hover:border-blue-200">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  Student Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Manage student enrollments, track progress, and handle test results.</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Active Students:</span>
                    <span className="font-semibold">{stats.activeStudents}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Completed:</span>
                    <span className="font-semibold text-green-600">{stats.completedStudents}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/instructors">
            <Card className="bg-white hover:shadow-lg transition-shadow duration-300 cursor-pointer border-2 hover:border-green-200">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Car className="w-6 h-6 text-green-600" />
                  </div>
                  Instructor Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Handle instructor profiles, schedules, and performance metrics.</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Total Instructors:</span>
                    <span className="font-semibold">{stats.totalInstructors}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Average Rating:</span>
                    <span className="font-semibold text-yellow-600">4.8/5.0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Card className="bg-white border-2 border-gray-200">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-3 text-lg">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                </div>
                Analytics & Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">View performance metrics, revenue reports, and insights.</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>This Week Revenue:</span>
                  <span className="font-semibold text-green-600">£{stats.weekRevenue}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Pass Rate:</span>
                  <span className="font-semibold text-blue-600">87%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                Today's Upcoming Lessons
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {getUpcomingLessons().map((lesson) => (
                  <div key={lesson.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{lesson.student}</p>
                      <p className="text-sm text-gray-600">{lesson.instructor} • {lesson.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-blue-600">{lesson.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Recent Activities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">Michael Chen passed practical test</p>
                    <p className="text-sm text-gray-600">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <UserPlus className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">New student enrollment: Sophie Williams</p>
                    <p className="text-sm text-gray-600">4 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="font-medium">Instructor approval pending: John Smith</p>
                    <p className="text-sm text-gray-600">1 day ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Add Modal */}
        {showQuickAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => setShowQuickAddModal(false)}></div>
            <div className="relative bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Quick Add</h2>
                <button onClick={() => setShowQuickAddModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="mb-4">
                <Label>Add Type</Label>
                <div className="flex gap-4 mt-2">
                  <button
                    onClick={() => setQuickAddType('student')}
                    className={`px-4 py-2 rounded-md border ${quickAddType === 'student' ? 'bg-blue-100 border-blue-300 text-blue-700' : 'bg-white border-gray-300'}`}
                  >
                    Student
                  </button>
                  <button
                    onClick={() => setQuickAddType('instructor')}
                    className={`px-4 py-2 rounded-md border ${quickAddType === 'instructor' ? 'bg-blue-100 border-blue-300 text-blue-700' : 'bg-white border-gray-300'}`}
                  >
                    Instructor
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="quick-name">Name *</Label>
                  <Input
                    id="quick-name"
                    value={quickAddData.name}
                    onChange={(e) => setQuickAddData(prev => ({...prev, name: e.target.value}))}
                    placeholder="Enter full name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="quick-email">Email *</Label>
                  <Input
                    id="quick-email"
                    type="email"
                    value={quickAddData.email}
                    onChange={(e) => setQuickAddData(prev => ({...prev, email: e.target.value}))}
                    placeholder="Enter email"
                  />
                </div>
                
                <div>
                  <Label htmlFor="quick-phone">Phone *</Label>
                  <Input
                    id="quick-phone"
                    value={quickAddData.phone}
                    onChange={(e) => setQuickAddData(prev => ({...prev, phone: e.target.value}))}
                    placeholder="Enter phone"
                  />
                </div>

                {quickAddType === 'student' ? (
                  <>
                    <div>
                      <Label htmlFor="quick-course">Course</Label>
                      <select 
                        value={quickAddData.course} 
                        onChange={(e) => setQuickAddData(prev => ({...prev, course: e.target.value}))}
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intensive">Intensive</option>
                        <option value="refresher">Refresher</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="quick-instructor">Instructor</Label>
                      <select 
                        value={quickAddData.instructor} 
                        onChange={(e) => setQuickAddData(prev => ({...prev, instructor: e.target.value}))}
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select Instructor</option>
                        {instructors.map(inst => (
                          <option key={inst.id} value={inst.name}>{inst.name}</option>
                        ))}
                      </select>
                    </div>
                  </>
                ) : (
                  <div>
                    <Label htmlFor="quick-specialization">Specialization</Label>
                    <Input
                      id="quick-specialization"
                      value={quickAddData.specialization}
                      onChange={(e) => setQuickAddData(prev => ({...prev, specialization: e.target.value}))}
                      placeholder="e.g., Beginner Lessons"
                    />
                  </div>
                )}
              </div>
              
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" onClick={() => setShowQuickAddModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleQuickAdd} disabled={!quickAddData.name || !quickAddData.email || !quickAddData.phone}>
                  Add {quickAddType === 'student' ? 'Student' : 'Instructor'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* New User Modal */}
        {showUserModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => setShowUserModal(false)}></div>
            <div className="relative bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Create New User</h2>
                <button onClick={() => setShowUserModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-sm text-gray-600 mb-6">Create a new user account and assign their role in the system.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="user-name">Full Name *</Label>
                  <Input
                    id="user-name"
                    value={newUser.name}
                    onChange={(e) => setNewUser(prev => ({...prev, name: e.target.value}))}
                    placeholder="Enter full name"
                  />
                </div>
                
                <div>
                  <Label htmlFor="user-email">Email Address *</Label>
                  <Input
                    id="user-email"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser(prev => ({...prev, email: e.target.value}))}
                    placeholder="Enter email address"
                  />
                </div>
                
                <div>
                  <Label htmlFor="user-phone">Phone Number</Label>
                  <Input
                    id="user-phone"
                    value={newUser.phone}
                    onChange={(e) => setNewUser(prev => ({...prev, phone: e.target.value}))}
                    placeholder="Enter phone number"
                  />
                </div>
                
                <div>
                  <Label htmlFor="user-role">Role *</Label>
                  <select 
                    value={newUser.role} 
                    onChange={(e) => setNewUser(prev => ({...prev, role: e.target.value as User['role']}))}
                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="student">Student</option>
                    <option value="instructor">Instructor</option>
                    <option value="staff">Staff Member</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <Label htmlFor="user-password">Temporary Password *</Label>
                  <Input
                    id="user-password"
                    type="password"
                    value={newUser.password}
                    onChange={(e) => setNewUser(prev => ({...prev, password: e.target.value}))}
                    placeholder="Enter temporary password"
                  />
                  <p className="text-xs text-gray-500 mt-1">User will be required to change password on first login</p>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-md mt-4">
                <h4 className="font-medium text-gray-900 mb-2">Role Permissions:</h4>
                <div className="text-sm text-gray-600">
                  {newUser.role === 'student' && "• Access to personal dashboard, lesson booking, progress tracking"}
                  {newUser.role === 'instructor' && "• Manage assigned students, update lesson plans, view schedule"}
                  {newUser.role === 'staff' && "• Access to student records, scheduling, basic reporting"}
                  {newUser.role === 'admin' && "• Full system access, user management, financial reports"}
                </div>
              </div>
              
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" onClick={() => setShowUserModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateUser} disabled={!newUser.name || !newUser.email || !newUser.password}>
                  Create User
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Student Allocation Modal */}
        {showAllocationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => setShowAllocationModal(false)}></div>
            <div className="relative bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Allocate Student to Instructor</h2>
                <button onClick={() => setShowAllocationModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-sm text-gray-600 mb-6">Assign or reassign a student to a specific driving instructor.</p>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="select-student">Select Student *</Label>
                  <select 
                    value={selectedStudent} 
                    onChange={(e) => setSelectedStudent(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Choose a student...</option>
                    {students.map(student => (
                      <option key={student.id} value={student.id}>
                        {student.name} - {student.course} ({student.instructor || 'Unassigned'})
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="select-instructor">Assign to Instructor *</Label>
                  <select 
                    value={selectedInstructor} 
                    onChange={(e) => setSelectedInstructor(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Choose an instructor...</option>
                    {instructors.filter(inst => inst.status === 'active').map(instructor => (
                      <option key={instructor.id} value={instructor.id}>
                        {instructor.name} - {instructor.specializations.join(', ')} ({instructor.students} students)
                      </option>
                    ))}
                  </select>
                </div>

                {selectedStudent && selectedInstructor && (
                  <div className="bg-blue-50 p-4 rounded-md">
                    <h4 className="font-medium text-blue-900 mb-2">Allocation Summary:</h4>
                    <p className="text-sm text-blue-800">
                      <strong>{students.find(s => s.id === selectedStudent)?.name}</strong> will be assigned to{' '}
                      <strong>{instructors.find(i => i.id === selectedInstructor)?.name}</strong>
                    </p>
                  </div>
                )}
              </div>
              
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="outline" onClick={() => setShowAllocationModal(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleStudentAllocation} 
                  disabled={!selectedStudent || !selectedInstructor}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  Allocate Student
                </Button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}