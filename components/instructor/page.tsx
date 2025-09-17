'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserCheck, Mail, Phone, MapPin, Star } from 'lucide-react';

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
}

export default function InstructorsPage() {
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for now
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
        specialties: ['Manual Transmission', 'Defensive Driving']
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
        specialties: ['Automatic Transmission', 'Highway Driving']
      }
    ]);
    setLoading(false);
  }, []);

  const handleApprove = (id: number) => {
    setInstructors(prev => 
      prev.map(instructor => 
        instructor.id === id ? { ...instructor, isApproved: true } : instructor
      )
    );
  };

  const handleReject = (id: number) => {
    setInstructors(prev => 
      prev.map(instructor => 
        instructor.id === id ? { ...instructor, isApproved: false } : instructor
      )
    );
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Instructor Management</h1>
        <p className="text-gray-600">Manage and approve instructor applications</p>
      </div>

      <div className="grid gap-6">
        {instructors.map((instructor) => (
          <Card key={instructor.id}>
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
                <div className={`px-3 py-1 rounded-full text-sm ${
                  instructor.isApproved 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {instructor.isApproved ? 'Approved' : 'Pending'}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Details</h4>
                  <p className="text-sm text-gray-600">Experience: {instructor.experience} years</p>
                  <p className="text-sm text-gray-600">Specialties: {instructor.specialties.join(', ')}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Rating</h4>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{instructor.rating}</span>
                    <span className="text-sm text-gray-600">({instructor.totalReviews} reviews)</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2 mt-4">
                {!instructor.isApproved && (
                  <Button 
                    onClick={() => handleApprove(instructor.id)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Approve
                  </Button>
                )}
                <Button 
                  variant="outline"
                  onClick={() => handleReject(instructor.id)}
                >
                  {instructor.isApproved ? 'Revoke' : 'Reject'}
                </Button>
                <Button variant="outline">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}