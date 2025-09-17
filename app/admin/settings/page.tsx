'use client';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { 
  Settings, User, Bell, Shield, CreditCard, Building, Clock, 
  Mail, Phone, MapPin, Calendar, Users, Car, FileText, 
  Database, Smartphone, Globe, Key, Download, Upload,
  AlertTriangle, CheckCircle, XCircle, Eye, EyeOff
} from 'lucide-react';

interface SchoolSettings {
  schoolName: string;
  schoolLicense: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  businessHours: {
    monday: { open: string; close: string; enabled: boolean };
    tuesday: { open: string; close: string; enabled: boolean };
    wednesday: { open: string; close: string; enabled: boolean };
    thursday: { open: string; close: string; enabled: boolean };
    friday: { open: string; close: string; enabled: boolean };
    saturday: { open: string; close: string; enabled: boolean };
    sunday: { open: string; close: string; enabled: boolean };
  };
  lessonPricing: {
    practicalDriving: number;
    theoryReview: number;
    testPreparation: number;
    highwayDriving: number;
    parkingPractice: number;
  };
  notifications: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    bookingReminders: boolean;
    paymentReminders: boolean;
    instructorAlerts: boolean;
    systemUpdates: boolean;
  };
  security: {
    twoFactorAuth: boolean;
    passwordExpiry: number;
    sessionTimeout: number;
    loginAttempts: number;
  };
  preferences: {
    defaultBookingDuration: number;
    autoConfirmBookings: boolean;
    allowOnlinePayments: boolean;
    requireDeposit: boolean;
    depositAmount: number;
    cancellationPolicy: string;
  };
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [unsavedChanges, setUnsavedChanges] = useState(false);
  
  const [settings, setSettings] = useState<SchoolSettings>({
    schoolName: 'DriveSchool Pro Academy',
    schoolLicense: 'DSL-2024-001',
    address: '123 Driving Street, London, UK',
    phone: '+44 20 1234 5678',
    email: 'admin@driveschoolpro.com',
    website: 'www.driveschoolpro.com',
    
    businessHours: {
      monday: { open: '08:00', close: '18:00', enabled: true },
      tuesday: { open: '08:00', close: '18:00', enabled: true },
      wednesday: { open: '08:00', close: '18:00', enabled: true },
      thursday: { open: '08:00', close: '18:00', enabled: true },
      friday: { open: '08:00', close: '18:00', enabled: true },
      saturday: { open: '09:00', close: '16:00', enabled: true },
      sunday: { open: '10:00', close: '15:00', enabled: false },
    },
    
    lessonPricing: {
      practicalDriving: 45,
      theoryReview: 35,
      testPreparation: 55,
      highwayDriving: 50,
      parkingPractice: 40,
    },
    
    notifications: {
      emailNotifications: true,
      smsNotifications: true,
      bookingReminders: true,
      paymentReminders: true,
      instructorAlerts: true,
      systemUpdates: false,
    },
    
    security: {
      twoFactorAuth: false,
      passwordExpiry: 90,
      sessionTimeout: 30,
      loginAttempts: 5,
    },
    
    preferences: {
      defaultBookingDuration: 2,
      autoConfirmBookings: false,
      allowOnlinePayments: true,
      requireDeposit: true,
      depositAmount: 20,
      cancellationPolicy: '24 hours notice required for cancellations',
    },
  });

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'business', label: 'Business Hours', icon: Clock },
    { id: 'pricing', label: 'Pricing & Policies', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: User },
    { id: 'backup', label: 'Backup & Export', icon: Database },
  ];

  const saveSettings = async () => {
    setIsLoading(true);
    try {
      // Simulate save operation
      await new Promise(resolve => setTimeout(resolve, 1000));
      setLastSaved(new Date());
      setUnsavedChanges(false);
      console.log('Settings saved successfully');
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Manage your driving school configuration and preferences</p>
          
          {unsavedChanges && (
            <div className="mt-4 flex items-center gap-2 text-amber-600 bg-amber-50 p-3 rounded-md">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm">You have unsaved changes</span>
            </div>
          )}
          
          {lastSaved && (
            <div className="mt-2 flex items-center gap-2 text-green-600 text-sm">
              <CheckCircle className="h-4 w-4" />
              <span>Last saved: {lastSaved.toLocaleTimeString()}</span>
            </div>
          )}
        </div>

        <div className="flex gap-6">
          {/* Sidebar Navigation */}
          <div className="w-64 bg-white rounded-lg shadow-sm p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-md transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
            {/* General Tab */}
            {activeTab === 'general' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    School Information
                  </CardTitle>
                  <CardDescription>
                    Update your driving school's basic information and contact details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="school-name">School Name *</Label>
                      <Input
                        id="school-name"
                        value={settings.schoolName}
                        onChange={(e) => {
                          setSettings(prev => ({...prev, schoolName: e.target.value}));
                          setUnsavedChanges(true);
                        }}
                        placeholder="Enter school name"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="school-license">License Number</Label>
                      <Input
                        id="school-license"
                        value={settings.schoolLicense}
                        onChange={(e) => {
                          setSettings(prev => ({...prev, schoolLicense: e.target.value}));
                          setUnsavedChanges(true);
                        }}
                        placeholder="DSL-YYYY-XXX"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      value={settings.address}
                      onChange={(e) => {
                        setSettings(prev => ({...prev, address: e.target.value}));
                        setUnsavedChanges(true);
                      }}
                      placeholder="Complete business address"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="phone"
                          value={settings.phone}
                          onChange={(e) => {
                            setSettings(prev => ({...prev, phone: e.target.value}));
                            setUnsavedChanges(true);
                          }}
                          placeholder="+44 20 1234 5678"
                          className="pl-10"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          value={settings.email}
                          onChange={(e) => {
                            setSettings(prev => ({...prev, email: e.target.value}));
                            setUnsavedChanges(true);
                          }}
                          placeholder="admin@school.com"
                          className="pl-10"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input
                          id="website"
                          value={settings.website}
                          onChange={(e) => {
                            setSettings(prev => ({...prev, website: e.target.value}));
                            setUnsavedChanges(true);
                          }}
                          placeholder="www.yourschool.com"
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Business Hours Tab */}
            {activeTab === 'business' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Business Hours
                  </CardTitle>
                  <CardDescription>
                    Set your operating hours for each day of the week
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(settings.businessHours).map(([day, hours]) => (
                      <div key={day} className="flex items-center gap-4 p-4 border rounded-lg">
                        <div className="w-24">
                          <span className="font-medium capitalize">{day}</span>
                        </div>
                        
                        <Switch
                          checked={hours.enabled}
                          onCheckedChange={(enabled) => {
                            setSettings(prev => ({
                              ...prev,
                              businessHours: {
                                ...prev.businessHours,
                                [day]: { ...hours, enabled }
                              }
                            }));
                            setUnsavedChanges(true);
                          }}
                        />
                        
                        <div className="flex items-center gap-2 flex-1">
                          <Label>Open:</Label>
                          <Input
                            type="time"
                            value={hours.open}
                            disabled={!hours.enabled}
                            onChange={(e) => {
                              setSettings(prev => ({
                                ...prev,
                                businessHours: {
                                  ...prev.businessHours,
                                  [day]: { ...hours, open: e.target.value }
                                }
                              }));
                              setUnsavedChanges(true);
                            }}
                            className="w-32"
                          />
                          
                          <Label>Close:</Label>
                          <Input
                            type="time"
                            value={hours.close}
                            disabled={!hours.enabled}
                            onChange={(e) => {
                              setSettings(prev => ({
                                ...prev,
                                businessHours: {
                                  ...prev.businessHours,
                                  [day]: { ...hours, close: e.target.value }
                                }
                              }));
                              setUnsavedChanges(true);
                            }}
                            className="w-32"
                          />
                        </div>
                        
                        <div className="text-sm text-gray-500">
                          {hours.enabled ? (
                            <span className="text-green-600">Open</span>
                          ) : (
                            <span className="text-red-600">Closed</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Pricing Tab */}
            {activeTab === 'pricing' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Lesson Pricing (per hour)
                  </CardTitle>
                  <CardDescription>
                    Set hourly rates for different types of driving lessons
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(settings.lessonPricing).map(([type, price]) => (
                      <div key={type} className="p-4 border rounded-lg">
                        <Label className="capitalize font-medium">
                          {type.replace(/([A-Z])/g, ' $1').trim()}
                        </Label>
                        <div className="mt-2 relative">
                          <span className="absolute left-3 top-3 text-gray-500">£</span>
                          <Input
                            type="number"
                            value={price}
                            onChange={(e) => {
                              setSettings(prev => ({
                                ...prev,
                                lessonPricing: {
                                  ...prev.lessonPricing,
                                  [type]: parseFloat(e.target.value) || 0
                                }
                              }));
                              setUnsavedChanges(true);
                            }}
                            className="pl-8"
                            step="0.01"
                            min="0"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Simple placeholders for other tabs */}
            {activeTab === 'notifications' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notification Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(settings.notifications).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                        <Label className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</Label>
                        <Switch
                          checked={value}
                          onCheckedChange={(checked) => {
                            setSettings(prev => ({
                              ...prev,
                              notifications: { ...prev.notifications, [key]: checked }
                            }));
                            setUnsavedChanges(true);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'security' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Security Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <Label>Two-Factor Authentication</Label>
                    <Switch
                      checked={settings.security.twoFactorAuth}
                      onCheckedChange={(checked) => {
                        setSettings(prev => ({
                          ...prev,
                          security: { ...prev.security, twoFactorAuth: checked }
                        }));
                        setUnsavedChanges(true);
                      }}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'preferences' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    System Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="default-duration">Default Lesson Duration (hours)</Label>
                      <select
                        id="default-duration"
                        value={settings.preferences.defaultBookingDuration}
                        onChange={(e) => {
                          setSettings(prev => ({
                            ...prev,
                            preferences: { ...prev.preferences, defaultBookingDuration: parseFloat(e.target.value) }
                          }));
                          setUnsavedChanges(true);
                        }}
                        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
                      >
                        <option value={1}>1 hour</option>
                        <option value={1.5}>1.5 hours</option>
                        <option value={2}>2 hours</option>
                        <option value={2.5}>2.5 hours</option>
                        <option value={3}>3 hours</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'backup' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5" />
                    Data Backup & Export
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button className="w-full justify-start" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export All Data (JSON)
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Students (CSV)
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <Button
            onClick={saveSettings}
            disabled={!unsavedChanges || isLoading}
            className="bg-blue-600 hover:bg-blue-700 shadow-lg"
            size="lg"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Saving...
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                {unsavedChanges ? 'Save Changes' : 'All Saved'}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}