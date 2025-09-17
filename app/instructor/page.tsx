'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Users, Plus, Search, Edit, Trash2, Phone, Mail, MapPin, 
  Star, Calendar, CheckCircle, XCircle, Clock, Award, 
  AlertCircle, RefreshCw, X
} from 'lucide-react';

interface Instructor {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  licenseNumber: string;
  experience: number;
  rating: number;
  totalLessons: number;
  specializations: string[];
  status: 'active' | 'inactive' | 'pending' | 'suspended';
  joinDate: string;
  availability: string[];
  vehicleType: 'manual' | 'automatic' | 'both';
  certifications: string[];
  bio: string;
}

export default function InstructorManagement() {
  // State for instructors data
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [filteredInstructors, setFilteredInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(true);
  
  // State for search and filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // State for modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(null);
  
  // State for form data
  const [formData, setFormData] = useState<Partial<Instructor>>({
    name: '', email: '', phone: '', address: '', licenseNumber: '',
    experience: 0, specializations: [], vehicleType: 'manual',
    certifications: [], bio: '', availability: []
  });
  // Mock data
  const mockInstructors: Instructor[] = [
    {
      id: '1', name: 'Sarah Wilson', email: 'sarah.wilson@driveschool.com',
      phone: '+44 7456 123456', address: '123 High Street, London, SW1A 1AA',
      licenseNumber: 'DL123456789', experience: 5, rating: 4.9, totalLessons: 245,
      specializations: ['Beginner Lessons', 'Highway Driving', 'Parallel Parking'],
      status: 'active', joinDate: '2019-03-15',
      availability: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
      vehicleType: 'both', certifications: ['ADI Certification', 'Defensive Driving'],
      bio: 'Experienced driving instructor with 5 years of teaching.'
    },
    {
      id: '2', name: 'David Brown', email: 'david.brown@driveschool.com',
      phone: '+44 7456 789012', address: '456 Oak Avenue, Manchester, M1 1AA',
      licenseNumber: 'DL987654321', experience: 8, rating: 4.7, totalLessons: 389,
      specializations: ['Advanced Driving', 'Night Driving', 'Motorway Training'],
      status: 'active', joinDate: '2016-07-22',
      availability: ['Monday', 'Wednesday', 'Thursday', 'Saturday'],
      vehicleType: 'manual', certifications: ['ADI Certification', 'Advanced Driving Instructor'],
      bio: 'Senior driving instructor with extensive experience.'
    }
  ];

  // Effect hooks
  useEffect(() => { loadInstructors(); }, []);
  useEffect(() => { filterInstructors(); }, [instructors, searchTerm, statusFilter]);

  // Utility functions
  const getStatusBadge = (status: Instructor['status']) => {
    const config = {
      active: { color: 'bg-green-100 text-green-800', label: 'Active' },
      pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
      inactive: { color: 'bg-gray-100 text-gray-800', label: 'Inactive' },
      suspended: { color: 'bg-red-100 text-red-800', label: 'Suspended' }
    };
    return <Badge className={`${config[status].color} border`}>{config[status].label}</Badge>;
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
    ));
  };
const loadInstructors = async () => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setInstructors(mockInstructors);
    } catch (error) {
      console.error('Failed to load instructors:', error);
    } finally {
      setLoading(false);
    }
  };

  const createInstructor = async () => {
    try {
      const newInstructor: Instructor = {
        ...formData, id: Date.now().toString(), rating: 0, totalLessons: 0,
        status: 'pending', joinDate: new Date().toISOString().split('T')[0],
        specializations: formData.specializations || [],
        certifications: formData.certifications || [],
        availability: formData.availability || []
      } as Instructor;
      setInstructors(prev => [...prev, newInstructor]);
      setIsCreateModalOpen(false);
      resetForm();
    } catch (error) {
      console.error('Failed to create instructor:', error);
    }
  };

  const updateInstructor = async () => {
    if (!selectedInstructor) return;
    try {
      const updated = { ...selectedInstructor, ...formData };
      setInstructors(prev => prev.map(i => i.id === selectedInstructor.id ? updated : i));
      setIsEditModalOpen(false);
      setSelectedInstructor(null);
      resetForm();
    } catch (error) {
      console.error('Failed to update instructor:', error);
    }
  };

  const deleteInstructor = async (id: string) => {
    try {
      setInstructors(prev => prev.filter(i => i.id !== id));
      setDeleteConfirmId(null);
    } catch (error) {
      console.error('Failed to delete instructor:', error);
    }
  };

  const filterInstructors = () => {
    let filtered = instructors;
    if (searchTerm) {
      filtered = filtered.filter(i => 
        i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.phone.includes(searchTerm)
      );
    }
    if (statusFilter !== 'all') {
      filtered = filtered.filter(i => i.status === statusFilter);
    }
    setFilteredInstructors(filtered);
  };

  const resetForm = () => {
    setFormData({
      name: '', email: '', phone: '', address: '', licenseNumber: '',
      experience: 0, specializations: [], vehicleType: 'manual',
      certifications: [], bio: '', availability: []
    });
  };

  const openEditModal = (instructor: Instructor) => {
    setSelectedInstructor(instructor);
    setFormData(instructor);
    setIsEditModalOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700">Loading Instructors...</h2>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Instructor Management</h1>
            <p className="text-gray-600">Manage driving instructors, approvals, and performance</p>
          </div>
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <Plus className="w-5 h-5 mr-2" />
            Add Instructor
          </Button>
        </div>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Instructors</p>
                  <p className="text-3xl font-bold text-blue-600">{instructors.length}</p>
                </div>
                <Users className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active</p>
                  <p className="text-3xl font-bold text-green-600">
                    {instructors.filter(i => i.status === 'active').length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-yellow-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-3xl font-bold text-yellow-600">
                    {instructors.filter(i => i.status === 'pending').length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-l-4 border-l-purple-500">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Rating</p>
                  <p className="text-3xl font-bold text-purple-600">
                    {(instructors.reduce((acc, i) => acc + i.rating, 0) / instructors.length).toFixed(1)}
                  </p>
                </div>
                <Star className="w-8 h-8 text-purple-500" />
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
                    placeholder="Search by name, email, or phone..."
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
                  <option value="pending">Pending</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>
        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredInstructors.map((instructor) => (
            <Card key={instructor.id} className="bg-white hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{instructor.name}</CardTitle>
                      <p className="text-sm text-gray-600">{instructor.experience} years experience</p>
                    </div>
                  </div>
                  {getStatusBadge(instructor.status)}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700 truncate">{instructor.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{instructor.phone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {getRatingStars(instructor.rating)}
                  </div>
                  <span className="text-sm font-medium">{instructor.rating}</span>
                  <span className="text-sm text-gray-500">({instructor.totalLessons} lessons)</span>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => openEditModal(instructor)}>
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-red-600 border-red-300 hover:bg-red-50"
                      onClick={() => setDeleteConfirmId(instructor.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredInstructors.length === 0 && (
          <Card className="bg-white">
            <CardContent className="p-12 text-center">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No instructors found</h3>
              <p className="text-gray-500 mb-4">Get started by adding your first instructor.</p>
              <Button onClick={() => setIsCreateModalOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Instructor
              </Button>
            </CardContent>
          </Card>
        )}
        {/* Create Instructor Modal */}
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => setIsCreateModalOpen(false)}></div>
            <div className="relative bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto mx-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Add New Instructor</h2>
                <button 
                  onClick={() => setIsCreateModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-sm text-gray-600 mb-6">Fill in the details to add a new driving instructor.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                      placeholder="Enter full name"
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
                    <Label htmlFor="license">License Number *</Label>
                    <Input
                      id="license"
                      value={formData.licenseNumber}
                      onChange={(e) => setFormData(prev => ({...prev, licenseNumber: e.target.value}))}
                      placeholder="Enter driving license number"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input
                      id="experience"
                      type="number"
                      min="0"
                      value={formData.experience}
                      onChange={(e) => setFormData(prev => ({...prev, experience: parseInt(e.target.value) || 0}))}
                      placeholder="Years of teaching experience"
                    />
                  </div>
                </div>

                <div className="space-y-4">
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
                    <Label htmlFor="bio">Bio</Label>
                    <textarea
                      id="bio"
                      value={formData.bio}
                      onChange={(e) => setFormData(prev => ({...prev, bio: e.target.value}))}
                      placeholder="Brief description of teaching style"
                      rows={4}
                      className="w-full p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-6 border-t">
                <Button variant="outline" onClick={() => {setIsCreateModalOpen(false); resetForm();}}>
                  Cancel
                </Button>
                <Button onClick={createInstructor} disabled={!formData.name || !formData.email || !formData.phone}>
                  Create Instructor
                </Button>
              </div>
            </div>
          </div>
        )}
        {/* Edit Instructor Modal */}
        {isEditModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50" onClick={() => setIsEditModalOpen(false)}></div>
            <div className="relative bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto mx-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Edit Instructor</h2>
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-sm text-gray-600 mb-6">Update instructor information and settings.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="edit-name">Full Name *</Label>
                    <Input
                      id="edit-name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                      placeholder="Enter full name"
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
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="edit-address">Address</Label>
                    <textarea
                      id="edit-address"
                      value={formData.address}
                      onChange={(e) => setFormData(prev => ({...prev, address: e.target.value}))}
                      placeholder="Enter full address"
                      rows={3}
                      className="w-full p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="edit-bio">Bio</Label>
                    <textarea
                      id="edit-bio"
                      value={formData.bio}
                      onChange={(e) => setFormData(prev => ({...prev, bio: e.target.value}))}
                      placeholder="Brief description of teaching style"
                      rows={4}
                      className="w-full p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-6 border-t">
                <Button variant="outline" onClick={() => {setIsEditModalOpen(false); setSelectedInstructor(null); resetForm();}}>
                  Cancel
                </Button>
                <Button onClick={updateInstructor}>
                  Update Instructor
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
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Instructor</h3>
              <p className="text-sm text-gray-600 mb-6">
                Are you sure you want to delete this instructor? This action cannot be undone.
              </p>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>
                  Cancel
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={() => deleteInstructor(deleteConfirmId)}
                  className="bg-red-600 hover:bg-red-700"
                >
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