'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Filter,
  BookOpen,
  Clock,
  Users,
  Star,
  CheckCircle,
  ArrowRight,
  MapPin,
  Calendar,
  DollarSign
} from 'lucide-react';
// Make sure the file exists at this path, or update the import path if needed
import CourseDetailModal from '@/components/driving-school/courses/course-detail-modal';
// import EnrollmentModal from '@/components/driving-school/courses/enrollment-modal';
// Update the import path below to the correct location of EnrollmentModal, for example:
// import EnrollmentModal from '@/components/driving-school/courses/EnrollmentModal';
// If the file is named 'enrollment-modal.tsx', use the following import:
import EnrollmentModal from '@/components/driving-school/courses/enrollment-modal';
// Or, if the file does not exist, create 'EnrollmentModal.tsx' in the specified directory.

interface Course {
  id: number;
  title: string;
  description: string;
  level: 'absolute-beginner' | 'beginner' | 'intermediate' | 'advanced';
  totalHours: number;
  price: number;
  features: string[];
  color: string;
  isRecommended: boolean;
  isActive: boolean;
  instructor: string;
  location: string;
  duration: string;
  startDate: string;
  availability: number;
  enrolled: number;
  maxStudents: number;
  rating: number;
  reviews: number;
  category: string;
  prerequisites?: string[];
  certification: boolean;
}

const levelColors = {
  'absolute-beginner': 'bg-green-100 text-green-800',
  'beginner': 'bg-blue-100 text-blue-800',
  'intermediate': 'bg-yellow-100 text-yellow-800',
  'advanced': 'bg-red-100 text-red-800'
};

const categoryFilters = [
  'All Courses',
  'Basic Driving',
  'Advanced Skills',
  'Test Preparation',
  'Specialized Training'
];

const levelFilters = [
  'All Levels',
  'absolute-beginner',
  'beginner', 
  'intermediate',
  'advanced'
];

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Courses');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [sortBy, setSortBy] = useState('recommended');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);

  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    filterAndSortCourses();
  }, [courses, searchTerm, selectedCategory, selectedLevel, priceRange, sortBy]);

  const loadCourses = async () => {
    try {
      // Mock data - replace with API call
      const mockCourses: Course[] = [
        {
          id: 1,
          title: 'Urban Driving Mastery',
          description: 'Master urban and suburban driving with comprehensive city navigation, parking techniques, and traffic management skills.',
          level: 'beginner',
          totalHours: 20,
          price: 299,
          features: [
            'City center navigation',
            'Advanced parking techniques',
            'Traffic light management',
            'Roundabout navigation',
            'Rush hour driving',
            'Road signs mastery'
          ],
          color: 'blue',
          isRecommended: true,
          isActive: true,
          instructor: 'Sarah Johnson',
          location: 'City Centre',
          duration: '4 weeks',
          startDate: '2024-04-01',
          availability: 8,
          enrolled: 12,
          maxStudents: 20,
          rating: 4.8,
          reviews: 127,
          category: 'Basic Driving',
          prerequisites: ['Valid provisional license'],
          certification: true
        },
        {
          id: 2,
          title: 'Highway & Motorway Confidence',
          description: 'Build confidence on highways and motorways with advanced techniques for safe high-speed driving.',
          level: 'intermediate',
          totalHours: 15,
          price: 199,
          features: [
            'Motorway entry and exit',
            'Lane changing techniques',
            'High-speed maneuvering',
            'Weather condition driving',
            'Emergency procedures',
            'Fuel efficiency tips'
          ],
          color: 'green',
          isRecommended: false,
          isActive: true,
          instructor: 'Mike Chen',
          location: 'North Region',
          duration: '3 weeks',
          startDate: '2024-04-08',
          availability: 15,
          enrolled: 5,
          maxStudents: 20,
          rating: 4.6,
          reviews: 89,
          category: 'Advanced Skills',
          prerequisites: ['Basic driving skills', 'Highway theory knowledge'],
          certification: true
        },
        {
          id: 3,
          title: 'Complete Beginner Package',
          description: 'Perfect for absolute beginners - learn driving fundamentals from the ground up with patient instruction.',
          level: 'absolute-beginner',
          totalHours: 30,
          price: 399,
          features: [
            'Basic vehicle controls',
            'Traffic rules education',
            'Practical driving sessions',
            'Theory test preparation',
            'Mock practical tests',
            'Confidence building exercises'
          ],
          color: 'purple',
          isRecommended: true,
          isActive: true,
          instructor: 'Emma Wilson',
          location: 'South District',
          duration: '6 weeks',
          startDate: '2024-04-15',
          availability: 3,
          enrolled: 17,
          maxStudents: 20,
          rating: 4.9,
          reviews: 156,
          category: 'Basic Driving',
          prerequisites: ['Age 17+ with provisional license'],
          certification: true
        },
        {
          id: 4,
          title: 'Intensive Test Preparation',
          description: 'Focused preparation for your practical driving test with mock tests and examiner tips.',
          level: 'intermediate',
          totalHours: 10,
          price: 179,
          features: [
            'Mock practical tests',
            'Examiner route practice',
            'Maneuver perfection',
            'Test day preparation',
            'Confidence building',
            'Last-minute tips'
          ],
          color: 'yellow',
          isRecommended: false,
          isActive: true,
          instructor: 'David Brown',
          location: 'East Side',
          duration: '2 weeks',
          startDate: '2024-04-22',
          availability: 12,
          enrolled: 8,
          maxStudents: 20,
          rating: 4.7,
          reviews: 94,
          category: 'Test Preparation',
          prerequisites: ['Completed basic driving course'],
          certification: false
        },
        {
          id: 5,
          title: 'Defensive Driving Advanced',
          description: 'Advanced defensive driving techniques for experienced drivers seeking to enhance safety skills.',
          level: 'advanced',
          totalHours: 12,
          price: 249,
          features: [
            'Hazard perception mastery',
            'Emergency braking techniques',
            'Adverse weather driving',
            'Night driving skills',
            'Fatigue management',
            'Advanced observation skills'
          ],
          color: 'red',
          isRecommended: false,
          isActive: true,
          instructor: 'Lisa Zhang',
          location: 'West District',
          duration: '3 weeks',
          startDate: '2024-04-29',
          availability: 18,
          enrolled: 2,
          maxStudents: 20,
          rating: 4.5,
          reviews: 67,
          category: 'Advanced Skills',
          prerequisites: ['Full driving license', '2+ years experience'],
          certification: true
        },
        {
          id: 6,
          title: 'Automatic Transmission Specialist',
          description: 'Specialized course for automatic transmission vehicles with focus on efficiency and control.',
          level: 'beginner',
          totalHours: 18,
          price: 269,
          features: [
            'Automatic gear understanding',
            'Smooth acceleration control',
            'Parking assistance systems',
            'Fuel economy techniques',
            'Maintenance awareness',
            'Technology integration'
          ],
          color: 'indigo',
          isRecommended: false,
          isActive: true,
          instructor: 'James Miller',
          location: 'City Centre',
          duration: '4 weeks',
          startDate: '2024-05-06',
          availability: 10,
          enrolled: 10,
          maxStudents: 20,
          rating: 4.4,
          reviews: 73,
          category: 'Specialized Training',
          prerequisites: ['Valid provisional license'],
          certification: true
        }
      ];

      setCourses(mockCourses);
    } catch (error) {
      console.error('Failed to load courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortCourses = () => {
    let filtered = [...courses];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'All Courses') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }

    // Level filter
    if (selectedLevel !== 'All Levels') {
      filtered = filtered.filter(course => course.level === selectedLevel);
    }

    // Price filter
    filtered = filtered.filter(course => 
      course.price >= priceRange.min && course.price <= priceRange.max
    );

    // Sort
    switch (sortBy) {
      case 'recommended':
        filtered.sort((a, b) => {
          if (a.isRecommended && !b.isRecommended) return -1;
          if (!a.isRecommended && b.isRecommended) return 1;
          return b.rating - a.rating;
        });
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'duration':
        filtered.sort((a, b) => a.totalHours - b.totalHours);
        break;
      default:
        break;
    }

    setFilteredCourses(filtered);
  };

  const handleViewDetails = (course: Course) => {
    setSelectedCourse(course);
    setIsDetailModalOpen(true);
  };

  const handleEnrollNow = (course: Course) => {
    setSelectedCourse(course);
    setIsEnrollModalOpen(true);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All Courses');
    setSelectedLevel('All Levels');
    setPriceRange({ min: 0, max: 1000 });
    setSortBy('recommended');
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
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Driving Courses
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our comprehensive range of driving courses designed to help you become a confident and safe driver
          </p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categoryFilters.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            {/* Level Filter */}
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {levelFilters.map(level => (
                <option key={level} value={level}>
                  {level === 'All Levels' ? level : level.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="duration">Duration</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Price Range:</span>
            <div className="flex items-center gap-2">
              <span className="text-sm">£{priceRange.min}</span>
              <input
                type="range"
                min="0"
                max="1000"
                value={priceRange.max}
                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                className="flex-1"
              />
              <span className="text-sm">£{priceRange.max}</span>
            </div>
            <Button variant="outline" size="sm" onClick={resetFilters}>
              Reset Filters
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">
              {selectedCategory !== 'All Courses' && `${selectedCategory} • `}
              {selectedLevel !== 'All Levels' && `${selectedLevel} • `}
              {searchTerm && `"${searchTerm}" • `}
              Sorted by {sortBy}
            </span>
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters or search terms</p>
            <Button onClick={resetFilters}>Reset Filters</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow duration-300 relative">
                {course.isRecommended && (
                  <Badge className="absolute top-4 right-4 bg-green-500 hover:bg-green-600">
                    Recommended
                  </Badge>
                )}
                
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge className={levelColors[course.level]}>
                      {course.level.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </Badge>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">£{course.price}</div>
                      <div className="text-sm text-gray-500">total cost</div>
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl mb-2">{course.title}</CardTitle>
                  <p className="text-gray-600 text-sm line-clamp-2">{course.description}</p>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Course Stats */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{course.totalHours} hours</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span>{course.enrolled}/{course.maxStudents} enrolled</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{course.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(course.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-medium">{course.rating}</span>
                    <span className="text-sm text-gray-500">({course.reviews} reviews)</span>
                  </div>

                  {/* Instructor */}
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium">Instructor:</span>
                    <span className="text-blue-600">{course.instructor}</span>
                  </div>

                  {/* Key Features */}
                  <div>
                    <h4 className="font-medium mb-2">What you'll learn:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {course.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-green-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                      {course.features.length > 3 && (
                        <li className="text-blue-600 text-xs">
                          +{course.features.length - 3} more features
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Availability */}
                  <div className={`p-2 rounded text-sm ${
                    course.availability > 10 
                      ? 'bg-green-50 text-green-800' 
                      : course.availability > 5 
                      ? 'bg-yellow-50 text-yellow-800' 
                      : 'bg-red-50 text-red-800'
                  }`}>
                    {course.availability > 0 
                      ? `${course.availability} spots available` 
                      : 'Waitlist only'}
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2 pt-4">
                    <Button 
                      className="w-full"
                      onClick={() => handleEnrollNow(course)}
                      disabled={course.availability === 0}
                    >
                      {course.availability > 0 ? 'Enroll Now' : 'Join Waitlist'}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => handleViewDetails(course)}
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Modals */}
        {selectedCourse && (
          <>
            <CourseDetailModal
              course={selectedCourse}
              isOpen={isDetailModalOpen}
              onClose={() => setIsDetailModalOpen(false)}
              onEnroll={() => {
                setIsDetailModalOpen(false);
                setIsEnrollModalOpen(true);
              }}
            />
            
            <EnrollmentModal
              course={selectedCourse}
              isOpen={isEnrollModalOpen}
              onClose={() => setIsEnrollModalOpen(false)}
              onSuccess={() => {
                setIsEnrollModalOpen(false);
                // Refresh courses or show success message
                loadCourses();
              }}
            />
          </>
        )}
      </div>
    </div>
  );
}