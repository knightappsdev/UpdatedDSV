'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Star, 
  Calendar,
  MessageCircle,
  CheckCircle,
  XCircle,
  Send
} from 'lucide-react';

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

interface InstructorDetailModalProps {
  instructor: Instructor;
  isOpen: boolean;
  onClose: () => void;
  onApprove: (id: number) => void;
  onRevoke: (id: number) => void;
}

export default function InstructorDetailModal({ 
  instructor, 
  isOpen, 
  onClose, 
  onApprove, 
  onRevoke 
}: InstructorDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'details' | 'chat'>('details');
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    {
      id: 1,
      sender: 'admin',
      message: 'Welcome to DriveSchool Pro! Please complete your profile.',
      timestamp: '2024-03-15 10:30 AM',
      isRead: true
    },
    {
      id: 2,
      sender: 'instructor',
      message: 'Thank you! I have uploaded my documents. When will they be reviewed?',
      timestamp: '2024-03-15 11:45 AM',
      isRead: true
    }
  ]);

  if (!isOpen) return null;

  const sendMessage = async () => {
    if (!chatMessage.trim()) return;

    const newMessage = {
      id: chatHistory.length + 1,
      sender: 'admin',
      message: chatMessage,
      timestamp: new Date().toLocaleString(),
      isRead: true
    };

    setChatHistory([...chatHistory, newMessage]);
    setChatMessage('');

    // Send notification to instructor
    try {
      await fetch('/api/admin/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instructorId: instructor.id,
          type: 'admin_message',
          title: 'New Message from Admin',
          message: chatMessage,
          priority: 'medium'
        })
      });
    } catch (error) {
      console.error('Failed to send notification:', error);
    }
  };

  const handleApprove = async () => {
    onApprove(instructor.id);
    
    // Send approval notification
    try {
      await fetch('/api/admin/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instructorId: instructor.id,
          type: 'approval',
          title: 'Application Approved! 🎉',
          message: 'Congratulations! Your instructor application has been approved. You can now start accepting student bookings.',
          priority: 'high'
        })
      });
    } catch (error) {
      console.error('Failed to send notification:', error);
    }
    
    onClose();
  };

  const handleRevoke = async () => {
    onRevoke(instructor.id);
    
    // Send revocation notification
    try {
      await fetch('/api/admin/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instructorId: instructor.id,
          type: 'revocation',
          title: 'Access Revoked',
          message: 'Your instructor access has been temporarily revoked. Please contact admin for more information.',
          priority: 'high'
        })
      });
    } catch (error) {
      console.error('Failed to send notification:', error);
    }
    
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold">Instructor Details - {instructor.name}</h2>
          <Button variant="outline" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('details')}
            className={`px-6 py-3 font-medium ${
              activeTab === 'details' 
                ? 'border-b-2 border-blue-500 text-blue-600' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Details & Actions
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-6 py-3 font-medium ${
              activeTab === 'chat' 
                ? 'border-b-2 border-blue-500 text-blue-600' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Internal Chat
          </button>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {activeTab === 'details' && (
            <div className="space-y-6">
              {/* Status Banner */}
              <div className={`p-4 rounded-lg ${
                instructor.isApproved 
                  ? 'bg-green-50 border border-green-200' 
                  : 'bg-yellow-50 border border-yellow-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {instructor.isApproved ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-yellow-600" />
                    )}
                    <span className="font-medium">
                      Status: {instructor.isApproved ? 'Approved' : 'Pending Approval'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {instructor.isApproved ? (
                      <Button 
                        onClick={handleRevoke}
                        variant="outline" 
                        className="text-red-600 hover:text-red-700"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Revoke Access
                      </Button>
                    ) : (
                      <Button 
                        onClick={handleApprove}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve Application
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <span className="font-medium">Email:</span>
                        <span>{instructor.email}</span>
                      </div>
                      {instructor.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <span className="font-medium">Phone:</span>
                          <span>{instructor.phone}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span className="font-medium">Location:</span>
                        <span>{instructor.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="font-medium">Join Date:</span>
                        <span>{instructor.joinDate}</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <span className="font-medium">License Number:</span>
                        <p className="text-gray-600">{instructor.licenseNumber}</p>
                      </div>
                      <div>
                        <span className="font-medium">Experience:</span>
                        <p className="text-gray-600">{instructor.experience} years</p>
                      </div>
                      <div>
                        <span className="font-medium">Completed Lessons:</span>
                        <p className="text-gray-600">{instructor.completedLessons}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Professional Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Professional Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <span className="font-medium">Specialties:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {instructor.specialties.map((specialty, index) => (
                          <span 
                            key={index}
                            className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                    {instructor.bio && (
                      <div>
                        <span className="font-medium">Bio:</span>
                        <p className="text-gray-600 mt-2">{instructor.bio}</p>
                      </div>
                    )}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{instructor.rating}</span>
                      </div>
                      <span className="text-gray-600">({instructor.totalReviews} reviews)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="space-y-4">
              {/* Chat History */}
              <div className="border rounded-lg p-4 h-96 overflow-y-auto bg-gray-50">
                <div className="space-y-4">
                  {chatHistory.map((message) => (
                    <div 
                      key={message.id}
                      className={`flex ${message.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender === 'admin' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-white border'
                      }`}>
                        <p className="text-sm">{message.message}</p>
                        <p className={`text-xs mt-1 ${
                          message.sender === 'admin' ? 'text-blue-200' : 'text-gray-500'
                        }`}>
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="flex gap-2">
                <Input
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Type your message to the instructor..."
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                />
                <Button onClick={sendMessage} disabled={!chatMessage.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>

              {/* Quick Message Templates */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-600">Quick Messages:</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Please upload your driving license document',
                    'Your application is under review',
                    'Welcome to DriveSchool Pro!',
                    'Please update your availability'
                  ].map((template, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => setChatMessage(template)}
                      className="text-xs"
                    >
                      {template}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}