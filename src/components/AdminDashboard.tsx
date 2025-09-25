import React, { useState, useEffect } from 'react';
import { Shield, TrendingUp, Users, AlertTriangle, FileText, Eye, Activity } from 'lucide-react';
import { AnalyticsData, VerificationRequest } from '../types';

interface AdminDashboardProps {
  userId: string;
  currentRoute: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ userId, currentRoute }) => {
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    totalVerifications: 1247,
    genuineCount: 1089,
    suspiciousCount: 98,
    fakeCount: 60,
    topUniversities: [
      { name: 'Tech University', count: 245 },
      { name: 'Business College', count: 189 },
      { name: 'State University', count: 167 },
      { name: 'Medical Institute', count: 143 },
      { name: 'Arts Academy', count: 98 }
    ],
    fraudTrends: [
      { date: '2024-01-01', count: 5 },
      { date: '2024-01-02', count: 8 },
      { date: '2024-01-03', count: 3 },
      { date: '2024-01-04', count: 12 },
      { date: '2024-01-05', count: 7 },
      { date: '2024-01-06', count: 15 },
      { date: '2024-01-07', count: 10 }
    ]
  });

  const [fraudAlerts, setFraudAlerts] = useState([
    {
      id: '1',
      type: 'high_risk',
      message: 'Certificate with high fraud score (95/100) detected',
      timestamp: '2024-01-15T10:30:00Z',
      employerId: 'emp-123',
      certificateId: 'cert-456'
    },
    {
      id: '2',
      type: 'duplicate',
      message: 'Duplicate certificate hash found in verification attempt',
      timestamp: '2024-01-15T09:15:00Z',
      employerId: 'emp-789',
      certificateId: 'cert-101'
    },
    {
      id: '3',
      type: 'suspicious_pattern',
      message: 'Unusual verification pattern detected from employer account',
      timestamp: '2024-01-14T16:45:00Z',
      employerId: 'emp-456',
      certificateId: null
    }
  ]);

  const [users, setUsers] = useState([
    { id: '1', name: 'Tech University', email: 'admin@techuni.edu', role: 'university', status: 'active', certificates: 245 },
    { id: '2', name: 'Global Corp', email: 'hr@globalcorp.com', role: 'employer', status: 'active', verifications: 89 },
    { id: '3', name: 'John Smith', email: 'john@example.com', role: 'student', status: 'active', certificates: 3 },
    { id: '4', name: 'Business College', email: 'info@bizcollege.edu', role: 'university', status: 'pending', certificates: 0 }
  ]);

  if (currentRoute === 'dashboard') {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Monitor system health and fraud detection</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Verifications</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.totalVerifications.toLocaleString()}</p>
                <p className="text-xs text-green-600">+12% from last week</p>
              </div>
              <Activity className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Genuine Certificates</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.genuineCount.toLocaleString()}</p>
                <p className="text-xs text-gray-500">{Math.round((analytics.genuineCount / analytics.totalVerifications) * 100)}% success rate</p>
              </div>
              <Shield className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Suspicious Cases</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.suspiciousCount}</p>
                <p className="text-xs text-yellow-600">Require review</p>
              </div>
              <Eye className="w-8 h-8 text-yellow-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Fraud Detected</p>
                <p className="text-2xl font-bold text-gray-900">{analytics.fakeCount}</p>
                <p className="text-xs text-red-600">{Math.round((analytics.fakeCount / analytics.totalVerifications) * 100)}% fraud rate</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Top Universities */}
          <div className="bg-white rounded-xl shadow-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Top Universities by Certificates</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {analytics.topUniversities.map((university, index) => (
                  <div key={university.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold text-sm">
                        {index + 1}
                      </div>
                      <span className="font-medium text-gray-900">{university.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">{university.count} certificates</span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(university.count / analytics.topUniversities[0].count) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Fraud Alerts */}
          <div className="bg-white rounded-xl shadow-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Recent Fraud Alerts</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {fraudAlerts.map((alert) => (
                  <div key={alert.id} className={`p-4 rounded-lg border-l-4 ${
                    alert.type === 'high_risk' ? 'bg-red-50 border-red-400' :
                    alert.type === 'duplicate' ? 'bg-yellow-50 border-yellow-400' :
                    'bg-orange-50 border-orange-400'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className={`font-medium ${
                          alert.type === 'high_risk' ? 'text-red-800' :
                          alert.type === 'duplicate' ? 'text-yellow-800' :
                          'text-orange-800'
                        }`}>
                          {alert.message}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {new Date(alert.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <AlertTriangle className={`w-5 h-5 ${
                        alert.type === 'high_risk' ? 'text-red-500' :
                        alert.type === 'duplicate' ? 'text-yellow-500' :
                        'text-orange-500'
                      }`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* System Health */}
        <div className="bg-white rounded-xl shadow-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">System Health</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900">Blockchain Network</h4>
                <p className="text-sm text-green-600">Healthy</p>
                <p className="text-xs text-gray-500">99.9% uptime</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Activity className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900">AI Fraud Detection</h4>
                <p className="text-sm text-blue-600">Active</p>
                <p className="text-xs text-gray-500">Processing 156 req/min</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <FileText className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900">OCR Service</h4>
                <p className="text-sm text-purple-600">Operational</p>
                <p className="text-xs text-gray-500">Average 2.3s response</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentRoute === 'analytics') {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
          <p className="text-gray-600">Detailed system analytics and trends</p>
        </div>

        {/* Fraud Trends Chart */}
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Fraud Detection Trends</h3>
          </div>
          <div className="p-6">
            <div className="h-64 flex items-end justify-between space-x-2">
              {analytics.fraudTrends.map((trend, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-red-500 rounded-t-lg mb-2"
                    style={{ height: `${(trend.count / Math.max(...analytics.fraudTrends.map(t => t.count))) * 200}px` }}
                  />
                  <span className="text-xs text-gray-600">
                    {new Date(trend.date).toLocaleDateString('en', { weekday: 'short' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Verification Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Verification Results</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span className="text-gray-900">Genuine</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold">{analytics.genuineCount}</span>
                    <span className="text-sm text-gray-500 ml-2">
                      {Math.round((analytics.genuineCount / analytics.totalVerifications) * 100)}%
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                    <span className="text-gray-900">Suspicious</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold">{analytics.suspiciousCount}</span>
                    <span className="text-sm text-gray-500 ml-2">
                      {Math.round((analytics.suspiciousCount / analytics.totalVerifications) * 100)}%
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span className="text-gray-900">Fake</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold">{analytics.fakeCount}</span>
                    <span className="text-sm text-gray-500 ml-2">
                      {Math.round((analytics.fakeCount / analytics.totalVerifications) * 100)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">System Performance</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Average Response Time</span>
                  <span className="text-sm text-gray-900">1.2s</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">OCR Accuracy</span>
                  <span className="text-sm text-gray-900">94%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '94%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Fraud Detection Rate</span>
                  <span className="text-sm text-gray-900">97%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '97%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentRoute === 'users') {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
          <p className="text-gray-600">Manage universities, employers, and student accounts</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">All Users</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Activity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <Users className="h-5 w-5 text-blue-600" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.role === 'university' ? 'bg-purple-100 text-purple-800' :
                        user.role === 'employer' ? 'bg-blue-100 text-blue-800' :
                        user.role === 'student' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.status === 'active' ? 'bg-green-100 text-green-800' :
                        user.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {user.role === 'university' || user.role === 'student' ? 
                        `${user.certificates || 0} certificates` :
                        `${(user as any).verifications || 0} verifications`
                      }
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-4">View</button>
                      <button className="text-red-600 hover:text-red-900">Suspend</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Fraud alerts view
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Fraud Alerts</h1>
        <p className="text-gray-600">Monitor and respond to security threats</p>
      </div>

      <div className="space-y-6">
        {fraudAlerts.map((alert) => (
          <div key={alert.id} className={`bg-white rounded-xl shadow-lg border-l-4 ${
            alert.type === 'high_risk' ? 'border-red-500' :
            alert.type === 'duplicate' ? 'border-yellow-500' :
            'border-orange-500'
          }`}>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className={`w-8 h-8 ${
                    alert.type === 'high_risk' ? 'text-red-500' :
                    alert.type === 'duplicate' ? 'text-yellow-500' :
                    'text-orange-500'
                  }`} />
                  <div>
                    <h3 className={`text-lg font-semibold ${
                      alert.type === 'high_risk' ? 'text-red-800' :
                      alert.type === 'duplicate' ? 'text-yellow-800' :
                      'text-orange-800'
                    }`}>
                      {alert.type.replace('_', ' ').toUpperCase()}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {new Date(alert.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  alert.type === 'high_risk' ? 'bg-red-100 text-red-800' :
                  alert.type === 'duplicate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  Active
                </span>
              </div>

              <p className="text-gray-700 mb-4">{alert.message}</p>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div>
                  <span className="text-gray-500">Employer ID:</span>
                  <p className="font-medium">{alert.employerId}</p>
                </div>
                {alert.certificateId && (
                  <div>
                    <span className="text-gray-500">Certificate ID:</span>
                    <p className="font-medium">{alert.certificateId}</p>
                  </div>
                )}
              </div>

              <div className="flex space-x-4">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Investigate
                </button>
                <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                  Mark Reviewed
                </button>
                <button className="bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors">
                  Block User
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};