'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCheck, Mail, Phone, MapPin, Star, Eye } from 'lucide-react';
import InstructorDetailModal from '@/components/admin/instructor-detail-modal';

interface Instructor {
  id: number;
  name: string;
  email: string;
  phone?: string;
  location: string;
  rating: number;
  totalReviews: number;
  isApproved: boolean;
  experience: number;
  specialties: string[];
  bio?: string;
  joinDate: string;
  licenseNumber: string;
  completedLessons: number;
}

export default function InstructorsPage() {
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Enhanced mock data with all required fields
    setInstructors([
      {
        id: 1,
        name: 'Sarah Johnson',
        email: 'sarah@driveschool.com',
        phone: '+44 7700 900123',
        location: 'City Centre',
        rating: 4.8,
        totalReviews: 127,
        isApproved: true,
        experience: 5,
        specialties: ['Manual Transmission', 'Defensive Driving'],
        bio: 'Experienced driving instructor with passion for safe driving education.',
        joinDate: '2023-06-15',
        licenseNumber: 'ADI123456',
        completedLessons: 450
      },
      {
        id: 2,
        name: 'Mike Chen',
        email: 'mike@driveschool.com',
        phone: '+44 7700 900124',
        location: 'North Region',
        rating: 4.6,
        totalReviews: 89,
        isApproved: false,
        experience: 3,
        specialties: ['Automatic Transmission', 'Highway Driving'],
        bio: 'Patient and understanding instructor specializing in nervous drivers.',
        joinDate: '2024-01-10',
        licenseNumber: 'ADI789012',
        completedLessons: 180
      },
      {
        id: 3,
        name: 'Emma Wilson',
        email: 'emma@driveschool.com',
        phone: '+44 7700 900125',
        location: 'South District',
        rating: 4.7,
        totalReviews: 94,
        isApproved: true,
        experience: 4,
        specialties: ['Test Preparation', 'Parallel Parking'],
        bio: 'Specialist in test preparation with high pass rates.',
        joinDate: '2023-09-20',
        licenseNumber: 'ADI345678',
        completedLessons: 320
      }
    ]);
    setLoading(false);
  }, []);

  const handleViewDetails = (instructor: Instructor) => {
    setSelectedInstructor(instructor);
    setIsModalOpen(true);
  };

  const handleApprove = (id: number) => {
    setInstructors(prev => 
      prev.map(instructor => 
        instructor.id === id ? { ...instructor, isApproved: true } : instructor
      )
    );
  };

  const handleRevoke = (id: number) => {
    setInstructors(prev => 
      prev.map(instructor => 
        instructor.id === id ? { ...instructor, isApproved: false } : instructor
      )
    );
  };

  if (loading) return <div>Loading instructors...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Instructor Management</h1>
        <p className="text-gray-600">Manage instructor applications and communications</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">
              {instructors.filter(i => i.isApproved).length}
            </div>
            <p className="text-sm text-gray-600">Approved</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-yellow-600">
              {instructors.filter(i => !i.isApproved).length}
            </div>
            <p className="text-sm text-gray-600">Pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">
              {instructors.length}
            </div>
            <p className="text-sm text-gray-600">Total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">
              {(instructors.reduce((sum, i) => sum + i.rating, 0) / instructors.length).toFixed(1)}
            </div>
            <p className="text-sm text-gray-600">Avg Rating</p>
          </CardContent>
        </Card>
      </div>

      {/* Instructors List */}
      <div className="grid gap-6">
        {instructors.map((instructor) => (
          <Card key={instructor.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <UserCheck className="w-5 h-5" />
                    {instructor.name}
                  </CardTitle>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {instructor.email}
                    </div>
                    {instructor.phone && (
                      <div className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        {instructor.phone}
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {instructor.location}
                    </div>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  instructor.isApproved 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {instructor.isApproved ? 'Approved' : 'Pending Review'}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div>
                  <h4 className="font-medium mb-2">Professional Info</h4>
                  <p className="text-sm text-gray-600">Experience: {instructor.experience} years</p>
                  <p className="text-sm text-gray-600">Lessons: {instructor.completedLessons}</p>
                  <p className="text-sm text-gray-600">License: {instructor.licenseNumber}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Specialties</h4>
                  <div className="flex flex-wrap gap-1">
                    {instructor.specialties.slice(0, 2).map((specialty, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs"
                      >
                        {specialty}
                      </span>
                    ))}
                    {instructor.specialties.length > 2 && (
                      <span className="text-xs text-gray-500">
                        +{instructor.specialties.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Performance</h4>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{instructor.rating}</span>
                    <span className="text-sm text-gray-600">({instructor.totalReviews} reviews)</span>
                  </div>
                  <p className="text-sm text-gray-600">Joined: {instructor.joinDate}</p>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  onClick={() => handleViewDetails(instructor)}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  View Details & Chat
                </Button>
                
                {!instructor.isApproved ? (
                  <Button 
                    onClick={() => handleApprove(instructor.id)}
                    className="bg-green-600 hover:bg-green-700 flex items-center gap-2"
                  >
                    <UserCheck className="w-4 h-4" />
                    Quick Approve
                  </Button>
                ) : (
                  <Button 
                    onClick={() => handleRevoke(instructor.id)}
                    variant="outline"
                    className="text-red-600 hover:text-red-700 flex items-center gap-2"
                  >
                    Revoke Access
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Instructor Detail Modal */}
      {selectedInstructor && (
        <InstructorDetailModal
          instructor={selectedInstructor}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onApprove={handleApprove}
          onRevoke={handleRevoke}
        />
      )}
    </div>
  );
}