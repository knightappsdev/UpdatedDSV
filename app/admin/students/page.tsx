'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Users, Plus, Search, Edit, Trash2, Phone, Mail, MapPin, 
  Calendar, CheckCircle, XCircle, Clock, Award, BookOpen,
  AlertCircle, RefreshCw, X, GraduationCap, User, Car
} from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  licenseType: 'learner' | 'provisional' | 'full' | 'none';
  enrollmentDate: string;
  status: 'active' | 'inactive' | 'completed' | 'suspended';
  course: 'beginner' | 'intensive' | 'refresher' | 'advanced';
  instructor: string;
  lessonsCompleted: number;
  totalLessonsBooked: number;
  testResults: {
    theory: 'passed' | 'failed' | 'pending' | 'not_taken';
    practical: 'passed' | 'failed' | 'pending' | 'not_taken';
  };
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  medicalConditions: string[];
  progress: number; // percentage 0-100
  nextLesson: string; // date
  notes: string;
}

export default function StudentManagement() {
  // State for students data
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  
  // State for search and filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [courseFilter, setCourseFilter] = useState<string>('all');
  
  // State for modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  
  // State for form data
  const [formData, setFormData] = useState<Partial<Student>>({
    name: '', email: '', phone: '', address: '', dateOfBirth: '',
    licenseType: 'none', course: 'beginner', instructor: '',
    lessonsCompleted: 0, totalLessonsBooked: 0,
    testResults: { theory: 'not_taken', practical: 'not_taken' },
    emergencyContact: { name: '', relationship: '', phone: '' },
    medicalConditions: [], progress: 0, nextLesson: '', notes: ''
  });

  // Mock data
  const mockStudents: Student[] = [
    {
      id: '1', name: 'Emma Johnson', email: 'emma.johnson@email.com',
      phone: '+44 7456 123789', address: '123 Oak Street, London, SW1A 1AA',
      dateOfBirth: '2000-05-15', licenseType: 'learner', enrollmentDate: '2024-01-15',
      status: 'active', course: 'beginner', instructor: 'Sarah Wilson',
      lessonsCompleted: 12, totalLessonsBooked: 20,
      testResults: { theory: 'passed', practical: 'pending' },
      emergencyContact: { name: 'John Johnson', relationship: 'Father', phone: '+44 7456 999888' },
      medicalConditions: [], progress: 60, nextLesson: '2024-02-15',
      notes: 'Good progress with parking. Needs more practice on roundabouts.'
    },
    {
      id: '2', name: 'Michael Chen', email: 'michael.chen@email.com',
      phone: '+44 7456 456789', address: '456 Pine Avenue, Manchester, M1 2BB',
      dateOfBirth: '1999-11-22', licenseType: 'provisional', enrollmentDate: '2024-01-08',
      status: 'active', course: 'intensive', instructor: 'David Brown',
      lessonsCompleted: 25, totalLessonsBooked: 30,
      testResults: { theory: 'passed', practical: 'failed' },
      emergencyContact: { name: 'Li Chen', relationship: 'Mother', phone: '+44 7456 777666' },
      medicalConditions: ['Glasses required'], progress: 83, nextLesson: '2024-02-16',
      notes: 'Failed first practical test. Retaking next week. Very determined student.'
    },
    {
      id: '3', name: 'Sophie Williams', email: 'sophie.williams@email.com',
      phone: '+44 7456 789123', address: '789 Elm Road, Birmingham, B1 3CC',
      dateOfBirth: '2001-03-08', licenseType: 'none', enrollmentDate: '2024-02-01',
      status: 'active', course: 'beginner', instructor: 'Emma Davis',
      lessonsCompleted: 3, totalLessonsBooked: 15,
      testResults: { theory: 'not_taken', practical: 'not_taken' },
      emergencyContact: { name: 'Robert Williams', relationship: 'Father', phone: '+44 7456 555444' },
      medicalConditions: [], progress: 20, nextLesson: '2024-02-18',
      notes: 'Just started. Very enthusiastic and learns quickly.'
    }
  ];

  // Effect hooks
  useEffect(() => { loadStudents(); }, []);
  useEffect(() => { filterStudents(); }, [students, searchTerm, statusFilter, courseFilter]);

  // Utility functions
  const getStatusBadge = (status: Student['status']) => {
    const config = {
      active: { color: 'bg-green-100 text-green-800', label: 'Active' },
      inactive: { color: 'bg-gray-100 text-gray-800', label: 'Inactive' },
      completed: { color: 'bg-blue-100 text-blue-800', label: 'Completed' },
      suspended: { color: 'bg-red-100 text-red-800', label: 'Suspended' }
    };
    return <Badge className={`${config[status].color} border`}>{config[status].label}</Badge>;
  };

  const getCourseBadge = (course: Student['course']) => {
    const config = {
      beginner: { color: 'bg-yellow-100 text-yellow-800', label: 'Beginner' },
      intensive: { color: 'bg-red-100 text-red-800', label: 'Intensive' },
      refresher: { color: 'bg-purple-100 text-purple-800', label: 'Refresher' },
      advanced: { color: 'bg-indigo-100 text-indigo-800', label: 'Advanced' }
    };
    return <Badge className={`${config[course].color} border`}>{config[course].label}</Badge>;
  };

  const getTestResultBadge = (
    result: 'passed' | 'failed' | 'pending' | 'not_taken'
  ) => {
    const config = {
      passed: { color: 'bg-green-100 text-green-800', label: 'Passed' },
      failed: { color: 'bg-red-100 text-red-800', label: 'Failed' },
      pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
      not_taken: { color: 'bg-gray-100 text-gray-800', label: 'Not Taken' }
    };
    return <Badge className={`${config[result].color} border text-xs`}>{config[result].label}</Badge>;
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const loadStudents = async () => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStudents(mockStudents);
    } catch (error) {
      console.error('Failed to load students:', error);
    } finally {
      setLoading(false);
    }
  };

  const createStudent = async () => {
    try {
      const newStudent: Student = {
        ...formData,
        id: Date.now().toString(),
        enrollmentDate: new Date().toISOString().split('T')[0],
        status: 'active',
        lessonsCompleted: 0,
        totalLessonsBooked: formData.totalLessonsBooked || 0,
        testResults: formData.testResults || { theory: 'not_taken', practical: 'not_taken' },
        emergencyContact: formData.emergencyContact || { name: '', relationship: '', phone: '' },
        medicalConditions: formData.medicalConditions || [],
        progress: 0
      } as Student;

      setStudents(prev => [...prev, newStudent]);
      setIsCreateModalOpen(false);
      resetForm();
    } catch (error) {
      console.error('Failed to create student:', error);
    }
  };

  const updateStudent = async () => {
    if (!selectedStudent) return;
    try {
      const updatedStudent = { ...selectedStudent, ...formData };
      setStudents(prev => prev.map(s => s.id === selectedStudent.id ? updatedStudent : s));
      setIsEditModalOpen(false);
      setSelectedStudent(null);
      resetForm();
    } catch (error) {
      console.error('Failed to update student:', error);
    }
  };

  const deleteStudent = async (id: string) => {
    try {
      setStudents(prev => prev.filter(s => s.id !== id));
      setDeleteConfirmId(null);
    } catch (error) {
      console.error('Failed to delete student:', error);
    }
  };

  const updateStudentStatus = async (id: string, status: Student['status']) => {
    try {
      setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s));
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const filterStudents = () => {
    let filtered = students;
    
    if (searchTerm) {
      filtered = filtered.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.phone.includes(searchTerm) ||
        s.instructor.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(s => s.status === statusFilter);
    }
    
    if (courseFilter !== 'all') {
      filtered = filtered.filter(s => s.course === courseFilter);
    }
    
    setFilteredStudents(filtered);
  };

  const resetForm = () => {
    setFormData({
      name: '', email: '', phone: '', address: '', dateOfBirth: '',
      licenseType: 'none', course: 'beginner', instructor: '',
      lessonsCompleted: 0, totalLessonsBooked: 0,
      testResults: { theory: 'not_taken', practical: 'not_taken' },
      emergencyContact: { name: '', relationship: '', phone: '' },
      medicalConditions: [], progress: 0, nextLesson: '', notes: ''
    });
  };

  const openEditModal = (student: Student) => {
    setSelectedStudent(student);
    setFormData(student);
    setIsEditModalOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700">Loading Students...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Management</h1>
            <p className="text-gray-600">Manage student enrollments, progress, and test results</p>
          </div>
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="w-5 h-5 mr-2" />
            Add Student
          </Button>
        </div>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Students</p>
                  <p className="text-3xl font-bold text-blue-600">{students.length}</p>
                </div>
                <Users className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Students</p>
                  <p className="text-3xl font-bold text-green-600">
                    {students.filter(s => s.status === 'active').length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-3xl font-bold text-purple-600">
                    {students.filter(s => s.status === 'completed').length}
                  </p>
                </div>
                <GraduationCap className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-yellow-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Progress</p>
                  <p className="text-3xl font-bold text-yellow-600">
                    {Math.round(students.reduce((acc, s) => acc + s.progress, 0) / students.length)}%
                  </p>
                </div>
                <BookOpen className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="mb-8 bg-white">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search by name, email, phone, or instructor..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="sm:w-48">
                <select 
                  value={statusFilter} 
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
              <div className="sm:w-48">
                <select 
                  value={courseFilter} 
                  onChange={(e) => setCourseFilter(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Courses</option>
                  <option value="beginner">Beginner</option>
                  <option value="intensive">Intensive</option>
                  <option value="refresher">Refresher</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Students Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredStudents.map((student) => (
            <Card key={student.id} className="bg-white hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{student.name}</CardTitle>
                      <p className="text-sm text-gray-600">{student.course} course</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    {getStatusBadge(student.status)}
                    {getCourseBadge(student.course)}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700 truncate">{student.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{student.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Car className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">Instructor: {student.instructor}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">{student.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(student.progress)}`}
                      style={{ width: `${student.progress}%` }}
                    ></div>
                  </div>
                </div>

                {/* Test Results */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-700">Test Results:</p>
                  <div className="flex gap-2">
                    <div className="text-xs">
                      <span className="text-gray-600">Theory: </span>
                      {getTestResultBadge(student.testResults.theory)}
                    </div>
                    <div className="text-xs">
                      <span className="text-gray-600">Practical: </span>
                      {getTestResultBadge(student.testResults.practical)}
                    </div>
                  </div>
                </div>

                {/* Lessons Progress */}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Lessons:</span>
                  <span className="font-medium">{student.lessonsCompleted}/{student.totalLessonsBooked}</span>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => openEditModal(student)}>
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-red-600 border-red-300 hover:bg-red-50"
                      onClick={() => setDeleteConfirmId(student.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                  
                  {student.status === 'active' && (
                    <Button
                      size="sm"
                      onClick={() => updateStudentStatus(student.id, 'completed')}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <Award className="w-4 h-4 mr-1" />
                      Graduate
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredStudents.length === 0 && (
          <Card className="bg-white">
            <CardContent className="p-12 text-center">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No students found</h3>
              <p className="text-gray-500 mb-4">Get started by enrolling your first student.</p>
              <Button onClick={() => setIsCreateModalOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Student
              </Button>
            </CardContent>
          </Card>
        )}
        <p className="text-sm text-gray-600 mb-6">Fill in the student details to enroll them in the driving school.</p>

        {/* Create Student Modal */}
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => setIsCreateModalOpen(false)}></div>
            <div className="relative bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto mx-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Enroll New Student</h2>
                <button 
                  onClick={() => setIsCreateModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-sm text-gray-600 mb-6">Fill in the student details to enroll them in the driving school.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                      placeholder="Enter student's full name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                      placeholder="Enter email address"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                      placeholder="Enter phone number"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData(prev => ({...prev, dateOfBirth: e.target.value}))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="licenseType">License Type</Label>
                    <select 
                      value={formData.licenseType} 
                      onChange={(e) => setFormData(prev => ({...prev, licenseType: e.target.value as any}))}
                      className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="none">No License</option>
                      <option value="learner">Learner's Permit</option>
                      <option value="provisional">Provisional</option>
                      <option value="full">Full License</option>
                    </select>
                  </div>
                  
                  <div>
                    <Label htmlFor="course">Course Type</Label>
                    <select 
                      value={formData.course} 
                      onChange={(e) => setFormData(prev => ({...prev, course: e.target.value as any}))}
                      className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="beginner">Beginner Course</option>
                      <option value="intensive">Intensive Course</option>
                      <option value="refresher">Refresher Course</option>
                      <option value="advanced">Advanced Course</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="instructor">Assigned Instructor</Label>
                    <Input
                      id="instructor"
                      value={formData.instructor}
                      onChange={(e) => setFormData(prev => ({...prev, instructor: e.target.value}))}
                      placeholder="Enter instructor name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="totalLessons">Total Lessons to Book</Label>
                    <Input
                      id="totalLessons"
                      type="number"
                      min="0"
                      value={formData.totalLessonsBooked}
                      onChange={(e) => setFormData(prev => ({...prev, totalLessonsBooked: parseInt(e.target.value) || 0}))}
                      placeholder="Number of lessons"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData(prev => ({...prev, address: e.target.value}))}
                      placeholder="Enter full address"
                      rows={3}
                      className="w-full p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <Label>Emergency Contact</Label>
                    <div className="space-y-2 mt-2">
                      <Input
                        placeholder="Contact name"
                        value={formData.emergencyContact?.name || ''}
                        onChange={(e) => setFormData(prev => ({
                          ...prev, 
                          emergencyContact: {
                            name: e.target.value,
                            relationship: prev.emergencyContact?.relationship ?? '',
                            phone: prev.emergencyContact?.phone ?? ''
                          }
                        }))}
                      />
                      <Input
                        placeholder="Relationship"
                        value={formData.emergencyContact?.relationship || ''}
                        onChange={(e) => setFormData(prev => ({
                          ...prev, 
                          emergencyContact: {
                            name: prev.emergencyContact?.name ?? '',
                            relationship: e.target.value,
                            phone: prev.emergencyContact?.phone ?? ''
                          }
                        }))}
                      />
                      <Input
                        placeholder="Contact phone"
                        value={formData.emergencyContact?.phone || ''}
                        onChange={(e) => setFormData(prev => ({
                          ...prev, 
                          emergencyContact: {
                            name: prev.emergencyContact?.name ?? '',
                            relationship: prev.emergencyContact?.relationship ?? '',
                            phone: e.target.value
                          }
                        }))}
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-6 border-t">
                <Button variant="outline" onClick={() => {setIsCreateModalOpen(false); resetForm();}}>
                  Cancel
                </Button>
                <Button onClick={createStudent} disabled={!formData.name || !formData.email || !formData.phone}>
                  Enroll Student
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Student Modal */}
        {isEditModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => setIsEditModalOpen(false)}></div>
            <div className="relative bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto mx-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Edit Student</h2>
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-sm text-gray-600 mb-6">Update student information and progress.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="edit-name">Full Name *</Label>
                    <Input
                      id="edit-name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                      placeholder="Enter student's full name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="edit-email">Email Address *</Label>
                    <Input
                      id="edit-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                      placeholder="Enter email address"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="edit-phone">Phone Number *</Label>
                    <Input
                      id="edit-phone"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                      placeholder="Enter phone number"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="edit-progress">Progress (%)</Label>
                    <Input
                      id="edit-progress"
                      type="number"
                      min="0"
                      max="100"
                      value={formData.progress}
                      onChange={(e) => setFormData(prev => ({...prev, progress: parseInt(e.target.value) || 0}))}
                      placeholder="Progress percentage"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="edit-lessonsCompleted">Lessons Completed</Label>
                    <Input
                      id="edit-lessonsCompleted"
                      type="number"
                      min="0"
                      value={formData.lessonsCompleted}
                      onChange={(e) => setFormData(prev => ({...prev, lessonsCompleted: parseInt(e.target.value) || 0}))}
                      placeholder="Number of completed lessons"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="edit-totalLessons">Total Lessons Booked</Label>
                    <Input
                      id="edit-totalLessons"
                      type="number"
                      min="0"
                      value={formData.totalLessonsBooked}
                      onChange={(e) => setFormData(prev => ({...prev, totalLessonsBooked: parseInt(e.target.value) || 0}))}
                      placeholder="Total lessons booked"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Test Results</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div>
                        <Label className="text-xs">Theory Test</Label>
                        <select 
                          value={formData.testResults?.theory || 'not_taken'} 
                          onChange={(e) => setFormData(prev => ({
                            ...prev, 
                            testResults: {
                              theory: e.target.value as any,
                              practical: prev.testResults?.practical ?? 'not_taken'
                            }
                          }))}
                          className="w-full p-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="not_taken">Not Taken</option>
                          <option value="pending">Pending</option>
                          <option value="passed">Passed</option>
                          <option value="failed">Failed</option>
                        </select>
                      </div>
                      <div>
                        <Label className="text-xs">Practical Test</Label>
                        <select 
                          value={formData.testResults?.practical || 'not_taken'} 
                          onChange={(e) => setFormData(prev => ({
                            ...prev, 
                            testResults: {
                              theory: prev.testResults?.theory ?? 'not_taken',
                              practical: e.target.value as 'passed' | 'failed' | 'pending' | 'not_taken'
                            }
                          }))}
                          className="w-full p-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="not_taken">Not Taken</option>
                          <option value="pending">Pending</option>
                          <option value="passed">Passed</option>
                          <option value="failed">Failed</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="edit-instructor">Assigned Instructor</Label>
                    <Input
                      id="edit-instructor"
                      value={formData.instructor}
                      onChange={(e) => setFormData(prev => ({...prev, instructor: e.target.value}))}
                      placeholder="Enter instructor name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="edit-nextLesson">Next Lesson Date</Label>
                    <Input
                      id="edit-nextLesson"
                      type="date"
                      value={formData.nextLesson}
                      onChange={(e) => setFormData(prev => ({...prev, nextLesson: e.target.value}))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="edit-notes">Notes</Label>
                    <textarea
                      id="edit-notes"
                      value={formData.notes}
                      onChange={(e) => setFormData(prev => ({...prev, notes: e.target.value}))}
                      placeholder="Add notes about student's progress"
                      rows={4}
                      className="w-full p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-6 border-t">
                <Button variant="outline" onClick={() => {setIsEditModalOpen(false); setSelectedStudent(null); resetForm();}}>
                  Cancel
                </Button>
                <Button onClick={updateStudent}>
                  Update Student
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation */}
        {deleteConfirmId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => setDeleteConfirmId(null)}></div>
            <div className="relative bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Student</h3>
              <p className="text-sm text-gray-600 mb-6">
                Are you sure you want to delete this student? This action cannot be undone and will remove all associated data.
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
                  Cancel
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={() => deleteStudent(deleteConfirmId)}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Delete Student
                </Button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}