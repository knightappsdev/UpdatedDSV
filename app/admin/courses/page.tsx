'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Users,
  UserCheck,
  Pause,
  Play,
  MessageSquare,
  Star,
  Calendar,
  Clock,
  MapPin,
  DollarSign,
  BookOpen,
  AlertCircle,
  CheckCircle,
  X
} from 'lucide-react';

interface Course {
  id: number;
  title: string;
  description: string;
  level: 'absolute-beginner' | 'beginner' | 'intermediate' | 'advanced';
  category: string;
  totalHours: number;
  price: number;
  maxStudents: number;
  enrolled: number;
  startDate: string;
  endDate: string;
  duration: string;
  location: string;
  instructorId: number;
  instructorName: string;
  isActive: boolean;
  isSuspended: boolean;
  rating: number;
  totalReviews: number;
  createdAt: string;
  updatedAt: string;
}

interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  enrollmentDate: string;
  progress: number;
  status: 'active' | 'completed' | 'dropped';
}

interface Review {
  id: number;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
  courseRating: number;
  instructorRating: number;
}

interface CourseFormData {
  title: string;
  description: string;
  level: string;
  category: string;
  totalHours: number;
  price: number;
  maxStudents: number;
  startDate: string;
  endDate: string;
  location: string;
  instructorId: number;
  features: string[];
}

export default function CourseManagementPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  
  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState<CourseFormData>({
    title: '',
    description: '',
    level: 'beginner',
    category: 'Basic Driving',
    totalHours: 20,
    price: 299,
    maxStudents: 20,
    startDate: '',
    endDate: '',
    location: '',
    instructorId: 0,
    features: []
  });

  // Additional data for course details
  const [courseStudents, setCourseStudents] = useState<Student[]>([]);
  const [courseReviews, setCourseReviews] = useState<Review[]>([]);
  const [instructors, setInstructors] = useState<{id: number, name: string}[]>([]);

  useEffect(() => {
    loadCourses();
    loadInstructors();
  }, []);

  useEffect(() => {
    filterCourses();
  }, [courses, searchTerm, statusFilter]);

  const loadCourses = async () => {
    try {
      // Mock data - replace with actual API call
      const mockCourses: Course[] = [
        {
          id: 1,
          title: 'Urban Driving Mastery',
          description: 'Master urban and suburban driving with comprehensive city navigation, parking techniques, and traffic management skills.',
          level: 'beginner',
          category: 'Basic Driving',
          totalHours: 20,
          price: 299,
          maxStudents: 20,
          enrolled: 15,
          startDate: '2024-04-01',
          endDate: '2024-04-29',
          duration: '4 weeks',
          location: 'City Centre',
          instructorId: 1,
          instructorName: 'Sarah Johnson',
          isActive: true,
          isSuspended: false,
          rating: 4.8,
          totalReviews: 127,
          createdAt: '2024-01-15',
          updatedAt: '2024-02-10'
        },
        {
          id: 2,
          title: 'Highway Confidence Builder',
          description: 'Build confidence on highways and motorways with advanced techniques for safe high-speed driving.',
          level: 'intermediate',
          category: 'Advanced Skills',
          totalHours: 15,
          price: 199,
          maxStudents: 20,
          enrolled: 8,
          startDate: '2024-04-08',
          endDate: '2024-04-29',
          duration: '3 weeks',
          location: 'North Region',
          instructorId: 2,
          instructorName: 'Mike Chen',
          isActive: true,
          isSuspended: false,
          rating: 4.6,
          totalReviews: 89,
          createdAt: '2024-01-20',
          updatedAt: '2024-02-15'
        },
        {
          id: 3,
          title: 'Complete Beginner Package',
          description: 'Perfect for absolute beginners - learn driving fundamentals from the ground up.',
          level: 'absolute-beginner',
          category: 'Basic Driving',
          totalHours: 30,
          price: 399,
          maxStudents: 20,
          enrolled: 18,
          startDate: '2024-04-15',
          endDate: '2024-05-27',
          duration: '6 weeks',
          location: 'South District',
          instructorId: 3,
          instructorName: 'Emma Wilson',
          isActive: true,
          isSuspended: false,
          rating: 4.9,
          totalReviews: 156,
          createdAt: '2024-01-10',
          updatedAt: '2024-02-05'
        },
        {
          id: 4,
          title: 'Test Preparation Intensive',
          description: 'Focused preparation for your practical driving test with mock tests and examiner tips.',
          level: 'intermediate',
          category: 'Test Preparation',
          totalHours: 10,
          price: 179,
          maxStudents: 15,
          enrolled: 12,
          startDate: '2024-04-22',
          endDate: '2024-05-06',
          duration: '2 weeks',
          location: 'East Side',
          instructorId: 4,
          instructorName: 'David Brown',
          isActive: false,
          isSuspended: true,
          rating: 4.7,
          totalReviews: 94,
          createdAt: '2024-02-01',
          updatedAt: '2024-03-01'
        }
      ];
      
      setCourses(mockCourses);
    } catch (error) {
      console.error('Failed to load courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadInstructors = async () => {
    // Mock instructors data
    const mockInstructors = [
      { id: 1, name: 'Sarah Johnson' },
      { id: 2, name: 'Mike Chen' },
      { id: 3, name: 'Emma Wilson' },
      { id: 4, name: 'David Brown' },
      { id: 5, name: 'Lisa Zhang' }
    ];
    setInstructors(mockInstructors);
  };

  const loadCourseDetails = async (courseId: number) => {
    // Mock students data for the course
    const mockStudents: Student[] = [
      {
        id: 1,
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@email.com',
        phone: '+44 123 456 7890',
        enrollmentDate: '2024-03-15',
        progress: 75,
        status: 'active'
      },
      {
        id: 2,
        firstName: 'Jane',
        lastName: 'Doe',
        email: 'jane.doe@email.com',
        phone: '+44 123 456 7891',
        enrollmentDate: '2024-03-10',
        progress: 100,
        status: 'completed'
      },
      {
        id: 3,
        firstName: 'Bob',
        lastName: 'Wilson',
        email: 'bob.wilson@email.com',
        phone: '+44 123 456 7892',
        enrollmentDate: '2024-03-20',
        progress: 45,
        status: 'active'
      }
    ];

    // Mock reviews data
    const mockReviews: Review[] = [
      {
        id: 1,
        studentName: 'John Smith',
        rating: 5,
        comment: 'Excellent course! The instructor was very patient and knowledgeable. I passed my test first time!',
        date: '2024-03-25',
        courseRating: 5,
        instructorRating: 5
      },
      {
        id: 2,
        studentName: 'Jane Doe',
        rating: 5,
        comment: 'Great structured approach to learning. The practical sessions were very helpful.',
        date: '2024-03-22',
        courseRating: 5,
        instructorRating: 4
      },
      {
        id: 3,
        studentName: 'Mike Johnson',
        rating: 4,
        comment: 'Good course overall. Would recommend to beginners. Some areas could be improved.',
        date: '2024-03-18',
        courseRating: 4,
        instructorRating: 4
      }
    ];

    setCourseStudents(mockStudents);
    setCourseReviews(mockReviews);
  };

  const filterCourses = () => {
    let filtered = [...courses];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    switch (statusFilter) {
      case 'active':
        filtered = filtered.filter(course => course.isActive && !course.isSuspended);
        break;
      case 'inactive':
        filtered = filtered.filter(course => !course.isActive);
        break;
      case 'suspended':
        filtered = filtered.filter(course => course.isSuspended);
        break;
    }

    setFilteredCourses(filtered);
  };

  const handleFormChange = (field: keyof CourseFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      level: 'beginner',
      category: 'Basic Driving',
      totalHours: 20,
      price: 299,
      maxStudents: 20,
      startDate: '',
      endDate: '',
      location: '',
      instructorId: 0,
      features: []
    });
  };

  const handleAddCourse = async () => {
    try {
      // Validate form
      if (!formData.title || !formData.description || !formData.instructorId) {
        alert('Please fill in all required fields');
        return;
      }

      // Mock API call
      const newCourse: Course = {
        id: Date.now(),
        ...formData,
        level: formData.level as Course['level'],
        instructorName: instructors.find(i => i.id === formData.instructorId)?.name || '',
        enrolled: 0,
        isActive: true,
        isSuspended: false,
        rating: 0,
        totalReviews: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        duration: `${Math.ceil(formData.totalHours / 5)} weeks`
      };

      setCourses(prev => [newCourse, ...prev]);
      setIsAddModalOpen(false);
      resetForm();
      alert('Course added successfully!');
    } catch (error) {
      console.error('Failed to add course:', error);
      alert('Failed to add course. Please try again.');
    }
  };

  const handleEditCourse = async () => {
    if (!selectedCourse) return;

    try {
      // Mock API call
      const updatedCourse: Course = {
        ...selectedCourse,
        ...formData,
        level: formData.level as Course['level'],
        instructorName: instructors.find(i => i.id === formData.instructorId)?.name || selectedCourse.instructorName,
        updatedAt: new Date().toISOString()
      };

      setCourses(prev => prev.map(course => 
        course.id === selectedCourse.id ? updatedCourse : course
      ));
      
      setIsEditModalOpen(false);
      setSelectedCourse(null);
      resetForm();
      alert('Course updated successfully!');
    } catch (error) {
      console.error('Failed to update course:', error);
      alert('Failed to update course. Please try again.');
    }
  };

  const handleDeleteCourse = async () => {
    if (!selectedCourse) return;

    try {
      // Check if course has enrolled students
      if (selectedCourse.enrolled > 0) {
        const confirmDelete = confirm(
          `This course has ${selectedCourse.enrolled} enrolled students. Are you sure you want to delete it? This action cannot be undone.`
        );
        if (!confirmDelete) return;
      }

      // Mock API call
      setCourses(prev => prev.filter(course => course.id !== selectedCourse.id));
      setIsDeleteModalOpen(false);
      setSelectedCourse(null);
      alert('Course deleted successfully!');
    } catch (error) {
      console.error('Failed to delete course:', error);
      alert('Failed to delete course. Please try again.');
    }
  };

  const handleToggleStatus = async (course: Course) => {
    try {
      const updatedCourse = {
        ...course,
        isActive: !course.isActive,
        updatedAt: new Date().toISOString()
      };

      setCourses(prev => prev.map(c => c.id === course.id ? updatedCourse : c));
      alert(`Course ${updatedCourse.isActive ? 'activated' : 'deactivated'} successfully!`);
    } catch (error) {
      console.error('Failed to toggle course status:', error);
      alert('Failed to update course status. Please try again.');
    }
  };

  const handleToggleSuspension = async (course: Course) => {
    try {
      const updatedCourse = {
        ...course,
        isSuspended: !course.isSuspended,
        updatedAt: new Date().toISOString()
      };

      setCourses(prev => prev.map(c => c.id === course.id ? updatedCourse : c));
      alert(`Course ${updatedCourse.isSuspended ? 'suspended' : 'resumed'} successfully!`);
    } catch (error) {
      console.error('Failed to toggle course suspension:', error);
      alert('Failed to update course suspension. Please try again.');
    }
  };

  const openEditModal = (course: Course) => {
    setSelectedCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      level: course.level,
      category: course.category,
      totalHours: course.totalHours,
      price: course.price,
      maxStudents: course.maxStudents,
      startDate: course.startDate,
      endDate: course.endDate,
      location: course.location,
      instructorId: course.instructorId,
      features: []
    });
    setIsEditModalOpen(true);
  };

  const openViewModal = async (course: Course) => {
    setSelectedCourse(course);
    await loadCourseDetails(course.id);
    setIsViewModalOpen(true);
  };

  const openDeleteModal = (course: Course) => {
    setSelectedCourse(course);
    setIsDeleteModalOpen(true);
  };

  const getStatusBadge = (course: Course) => {
    if (course.isSuspended) {
      return <Badge variant="destructive">Suspended</Badge>;
    }
    if (!course.isActive) {
      return <Badge variant="secondary">Inactive</Badge>;
    }
    return <Badge className="bg-green-100 text-green-800">Active</Badge>;
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading courses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Course Management</h1>
          <p className="text-gray-600">Manage all driving courses and enrollments</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add New Course
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Courses</p>
                <p className="text-3xl font-bold text-gray-900">{courses.length}</p>
              </div>
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Courses</p>
                <p className="text-3xl font-bold text-green-600">
                  {courses.filter(c => c.isActive && !c.isSuspended).length}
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
                <p className="text-sm font-medium text-gray-600">Total Students</p>
                <p className="text-3xl font-bold text-purple-600">
                  {courses.reduce((sum, c) => sum + c.enrolled, 0)}
                </p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Suspended</p>
                <p className="text-3xl font-bold text-red-600">
                  {courses.filter(c => c.isSuspended).length}
                </p>
              </div>
              <Pause className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search courses, instructors, or categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Courses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Courses Table */}
      <Card>
        <CardHeader>
          <CardTitle>Courses ({filteredCourses.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-medium text-gray-600">Course</th>
                  <th className="text-left p-4 font-medium text-gray-600">Instructor</th>
                  <th className="text-left p-4 font-medium text-gray-600">Students</th>
                  <th className="text-left p-4 font-medium text-gray-600">Price</th>
                  <th className="text-left p-4 font-medium text-gray-600">Rating</th>
                  <th className="text-left p-4 font-medium text-gray-600">Status</th>
                  <th className="text-left p-4 font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCourses.map((course) => (
                  <tr key={course.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      <div>
                        <div className="font-medium text-gray-900">{course.title}</div>
                        <div className="text-sm text-gray-500">{course.category} • {course.level}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                          <Clock className="w-3 h-3" />
                          {course.totalHours}h • {course.duration}
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-gray-900">{course.instructorName}</div>
                      <div className="text-xs text-gray-500">{course.location}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-gray-900">
                        {course.enrolled}/{course.maxStudents}
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(course.enrolled / course.maxStudents) * 100}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-gray-900">£{course.price}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        {renderStars(Math.floor(course.rating))}
                        <span className="text-sm text-gray-600 ml-1">
                          {course.rating} ({course.totalReviews})
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      {getStatusBadge(course)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openViewModal(course)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEditModal(course)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleToggleSuspension(course)}
                          className={course.isSuspended ? 'text-green-600' : 'text-yellow-600'}
                        >
                          {course.isSuspended ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openDeleteModal(course)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredCourses.length === 0 && (
            <div className="text-center py-8">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Course Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-2xl font-bold">Add New Course</h2>
              <Button variant="outline" size="sm" onClick={() => setIsAddModalOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Course Title *</label>
                  <Input
                    value={formData.title}
                    onChange={(e) => handleFormChange('title', e.target.value)}
                    placeholder="Enter course title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleFormChange('category', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Basic Driving">Basic Driving</option>
                    <option value="Advanced Skills">Advanced Skills</option>
                    <option value="Test Preparation">Test Preparation</option>
                    <option value="Specialized Training">Specialized Training</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleFormChange('description', e.target.value)}
                  placeholder="Enter course description"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 h-20 resize-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Level *</label>
                  <select
                    value={formData.level}
                    onChange={(e) => handleFormChange('level', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="absolute-beginner">Absolute Beginner</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Total Hours *</label>
                  <Input
                    type="number"
                    value={formData.totalHours}
                    onChange={(e) => handleFormChange('totalHours', parseInt(e.target.value))}
                    placeholder="20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Price (£) *</label>
                  <Input
                    type="number"
                    value={formData.price}
                    onChange={(e) => handleFormChange('price', parseInt(e.target.value))}
                    placeholder="299"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Max Students *</label>
                  <Input
                    type="number"
                    value={formData.maxStudents}
                    onChange={(e) => handleFormChange('maxStudents', parseInt(e.target.value))}
                    placeholder="20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Location *</label>
                  <Input
                    value={formData.location}
                    onChange={(e) => handleFormChange('location', e.target.value)}
                    placeholder="Enter location"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Start Date *</label>
                  <Input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleFormChange('startDate', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">End Date *</label>
                  <Input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => handleFormChange('endDate', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Instructor *</label>
                <select
                  value={formData.instructorId}
                  onChange={(e) => handleFormChange('instructorId', parseInt(e.target.value))}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                >
                  <option value={0}>Select an instructor</option>
                  {instructors.map(instructor => (
                    <option key={instructor.id} value={instructor.id}>
                      {instructor.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="border-t p-6">
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddCourse}>
                  Add Course
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Course Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-2xl font-bold">Edit Course</h2>
              <Button variant="outline" size="sm" onClick={() => setIsEditModalOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Course Title *</label>
                  <Input
                    value={formData.title}
                    onChange={(e) => handleFormChange('title', e.target.value)}
                    placeholder="Enter course title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleFormChange('category', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Basic Driving">Basic Driving</option>
                    <option value="Advanced Skills">Advanced Skills</option>
                    <option value="Test Preparation">Test Preparation</option>
                    <option value="Specialized Training">Specialized Training</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleFormChange('description', e.target.value)}
                  placeholder="Enter course description"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 h-20 resize-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Level *</label>
                  <select
                    value={formData.level}
                    onChange={(e) => handleFormChange('level', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="absolute-beginner">Absolute Beginner</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Total Hours *</label>
                  <Input
                    type="number"
                    value={formData.totalHours}
                    onChange={(e) => handleFormChange('totalHours', parseInt(e.target.value))}
                    placeholder="20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Price (£) *</label>
                  <Input
                    type="number"
                    value={formData.price}
                    onChange={(e) => handleFormChange('price', parseInt(e.target.value))}
                    placeholder="299"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Max Students *</label>
                  <Input
                    type="number"
                    value={formData.maxStudents}
                    onChange={(e) => handleFormChange('maxStudents', parseInt(e.target.value))}
                    placeholder="20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Location *</label>
                  <Input
                    value={formData.location}
                    onChange={(e) => handleFormChange('location', e.target.value)}
                    placeholder="Enter location"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Start Date *</label>
                  <Input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleFormChange('startDate', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">End Date *</label>
                  <Input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => handleFormChange('endDate', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Instructor *</label>
                <select
                  value={formData.instructorId}
                  onChange={(e) => handleFormChange('instructorId', parseInt(e.target.value))}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                >
                  <option value={0}>Select an instructor</option>
                  {instructors.map(instructor => (
                    <option key={instructor.id} value={instructor.id}>
                      {instructor.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="border-t p-6">
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleEditCourse}>
                  Update Course
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Course Details Modal */}
      {isViewModalOpen && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b">
              <div>
                <h2 className="text-2xl font-bold">{selectedCourse.title}</h2>
                <div className="flex items-center gap-2 mt-2">
                  {getStatusBadge(selectedCourse)}
                  <Badge variant="outline">{selectedCourse.category}</Badge>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => setIsViewModalOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="p-6 max-h-[75vh] overflow-y-auto">
              {/* Course Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Enrolled Students</p>
                        <p className="text-2xl font-bold text-blue-600">
                          {selectedCourse.enrolled}/{selectedCourse.maxStudents}
                        </p>
                      </div>
                      <Users className="w-8 h-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Course Rating</p>
                        <div className="flex items-center gap-1">
                          <p className="text-2xl font-bold text-yellow-600">{selectedCourse.rating}</p>
                          <div className="flex">
                            {renderStars(Math.floor(selectedCourse.rating))}
                          </div>
                        </div>
                      </div>
                      <Star className="w-8 h-8 text-yellow-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Revenue</p>
                        <p className="text-2xl font-bold text-green-600">
                          £{selectedCourse.enrolled * selectedCourse.price}
                        </p>
                      </div>
                      <DollarSign className="w-8 h-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Course Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Course Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span><strong>Duration:</strong> {selectedCourse.totalHours} hours ({selectedCourse.duration})</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span><strong>Location:</strong> {selectedCourse.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span><strong>Start Date:</strong> {new Date(selectedCourse.startDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span><strong>Price:</strong> £{selectedCourse.price}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <UserCheck className="w-4 h-4 text-gray-400" />
                      <span><strong>Instructor:</strong> {selectedCourse.instructorName}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {selectedCourse.description}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Enrolled Students */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Enrolled Students ({courseStudents.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-3 text-sm font-medium text-gray-600">Student</th>
                          <th className="text-left p-3 text-sm font-medium text-gray-600">Contact</th>
                          <th className="text-left p-3 text-sm font-medium text-gray-600">Enrollment Date</th>
                          <th className="text-left p-3 text-sm font-medium text-gray-600">Progress</th>
                          <th className="text-left p-3 text-sm font-medium text-gray-600">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {courseStudents.map((student) => (
                          <tr key={student.id} className="border-b hover:bg-gray-50">
                            <td className="p-3">
                              <div>
                                <div className="font-medium text-sm">{student.firstName} {student.lastName}</div>
                              </div>
                            </td>
                            <td className="p-3">
                              <div className="text-sm text-gray-600">
                                <div>{student.email}</div>
                                <div>{student.phone}</div>
                              </div>
                            </td>
                            <td className="p-3">
                              <div className="text-sm text-gray-600">
                                {new Date(student.enrollmentDate).toLocaleDateString()}
                              </div>
                            </td>
                            <td className="p-3">
                              <div className="flex items-center gap-2">
                                <div className="w-16 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-blue-600 h-2 rounded-full" 
                                    style={{ width: `${student.progress}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm text-gray-600">{student.progress}%</span>
                              </div>
                            </td>
                            <td className="p-3">
                              <Badge className={
                                student.status === 'active' ? 'bg-green-100 text-green-800' :
                                student.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                                'bg-red-100 text-red-800'
                              }>
                                {student.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Student Reviews */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Student Reviews & Comments ({courseReviews.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courseReviews.map((review) => (
                      <div key={review.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="font-medium text-sm">{review.studentName}</div>
                            <div className="flex items-center gap-4 mt-1">
                              <div className="flex items-center gap-1">
                                <span className="text-xs text-gray-600">Course:</span>
                                {renderStars(review.courseRating)}
                                <span className="text-xs text-gray-600">({review.courseRating})</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="text-xs text-gray-600">Instructor:</span>
                                {renderStars(review.instructorRating)}
                                <span className="text-xs text-gray-600">({review.instructorRating})</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(review.date).toLocaleDateString()}
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="w-8 h-8 text-red-600" />
                <h2 className="text-xl font-bold text-gray-900">Delete Course</h2>
              </div>
              
              <p className="text-gray-600 mb-4">
                Are you sure you want to delete "<strong>{selectedCourse.title}</strong>"?
              </p>
              
              {selectedCourse.enrolled > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-red-800">
                      <strong>Warning:</strong> This course has {selectedCourse.enrolled} enrolled student(s). 
                      Deleting this course will affect their enrollment status.
                    </div>
                  </div>
                </div>
              )}
              
              <p className="text-sm text-gray-500 mb-6">
                This action cannot be undone.
              </p>
              
              <div className="flex gap-3 justify-end">
                <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
                  Cancel
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={handleDeleteCourse}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Delete Course
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 