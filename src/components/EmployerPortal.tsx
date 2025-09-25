import React, { useState, useRef, useEffect } from 'react';
import { Scan, CheckCircle, AlertTriangle, XCircle, Clock, FileText, Camera } from 'lucide-react';
import { VerificationRequest, Certificate } from '../types';

interface EmployerPortalProps {
  userId: string;
  currentRoute: string;
}

export const EmployerPortal: React.FC<EmployerPortalProps> = ({ userId, currentRoute }) => {
  const [scanning, setScanning] = useState(false);
  const [verificationResult, setVerificationResult] = useState<any>(null);
  const [verificationHistory, setVerificationHistory] = useState<VerificationRequest[]>([]);
  const [loading, setLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    loadVerificationHistory();
  }, []);

  const loadVerificationHistory = () => {
    // Mock verification history
    const mockHistory: VerificationRequest[] = [
      {
        id: '1',
        qrCode: 'qr123',
        employerId: userId,
        timestamp: '2024-01-15T10:30:00Z',
        result: 'genuine',
        fraudScore: 5,
        details: 'Certificate verified successfully',
        certificateId: 'cert-1'
      },
      {
        id: '2',
        qrCode: 'qr456',
        employerId: userId,
        timestamp: '2024-01-14T15:45:00Z',
        result: 'suspicious',
        fraudScore: 65,
        details: 'Some inconsistencies detected',
        certificateId: 'cert-2'
      },
      {
        id: '3',
        qrCode: 'qr789',
        employerId: userId,
        timestamp: '2024-01-14T09:15:00Z',
        result: 'fake',
        fraudScore: 92,
        details: 'High probability of forgery',
        certificateId: 'cert-3'
      }
    ];
    setVerificationHistory(mockHistory);
  };

  const startCamera = async () => {
    try {
      setScanning(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setScanning(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
    setScanning(false);
  };

  const simulateQRScan = async () => {
    setLoading(true);
    
    // Simulate scanning delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock verification results
    const results = [
      {
        result: 'genuine',
        fraudScore: Math.random() * 20,
        certificate: {
          id: 'cert-' + Math.random().toString(36).substr(2, 9),
          title: 'Bachelor of Science in Computer Science',
          studentName: 'John Smith',
          universityName: 'Tech University',
          issueDate: '2023-06-15',
          grade: 'First Class Honors'
        },
        details: 'Certificate verified successfully. All blockchain and biometric checks passed.'
      },
      {
        result: 'suspicious',
        fraudScore: 50 + Math.random() * 30,
        certificate: {
          id: 'cert-' + Math.random().toString(36).substr(2, 9),
          title: 'Master of Business Administration',
          studentName: 'Jane Doe',
          universityName: 'Business College',
          issueDate: '2023-12-10',
          grade: 'Merit'
        },
        details: 'Some inconsistencies detected. Manual verification recommended.'
      },
      {
        result: 'fake',
        fraudScore: 80 + Math.random() * 20,
        certificate: null,
        details: 'High probability of forgery detected. Certificate not found in blockchain.'
      }
    ];

    const randomResult = results[Math.floor(Math.random() * results.length)];
    setVerificationResult(randomResult);
    setLoading(false);
    stopCamera();
  };

  const getResultIcon = (result: string) => {
    switch (result) {
      case 'genuine':
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      case 'suspicious':
        return <AlertTriangle className="w-8 h-8 text-yellow-500" />;
      case 'fake':
        return <XCircle className="w-8 h-8 text-red-500" />;
      default:
        return <Clock className="w-8 h-8 text-gray-500" />;
    }
  };

  const getResultColor = (result: string) => {
    switch (result) {
      case 'genuine':
        return 'bg-green-50 border-green-200';
      case 'suspicious':
        return 'bg-yellow-50 border-yellow-200';
      case 'fake':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  if (currentRoute === 'scanner') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Certificate Scanner</h1>
          <p className="text-gray-600">Scan QR codes to verify certificate authenticity</p>
        </div>

        {!scanning && !verificationResult && (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <Scan className="w-16 h-16 text-blue-600 mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Ready to Scan</h3>
            <p className="text-gray-600 mb-6">
              Position the QR code from the student's certificate wallet within the scanning area
            </p>
            <button
              onClick={startCamera}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto"
            >
              <Camera className="w-5 h-5" />
              <span>Start Scanner</span>
            </button>
          </div>
        )}

        {scanning && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 bg-blue-600 text-white">
              <h3 className="text-lg font-semibold">Scanning QR Code...</h3>
              <p className="text-blue-100">Position the QR code in the camera view</p>
            </div>
            
            <div className="relative">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full h-96 object-cover"
              />
              <canvas ref={canvasRef} className="hidden" />
              
              {/* QR Code overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 border-4 border-blue-500 border-dashed rounded-lg bg-black bg-opacity-20 flex items-center justify-center">
                  <div className="text-white text-center">
                    <Scan className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">Align QR code here</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 flex space-x-4">
              <button
                onClick={simulateQRScan}
                disabled={loading}
                className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <CheckCircle className="w-5 h-5" />
                )}
                <span>{loading ? 'Verifying...' : 'Simulate Scan'}</span>
              </button>
              <button
                onClick={stopCamera}
                className="px-6 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {verificationResult && (
          <div className={`bg-white rounded-xl shadow-lg border-2 ${getResultColor(verificationResult.result)}`}>
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-6">
                {getResultIcon(verificationResult.result)}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 capitalize">
                    {verificationResult.result}
                  </h3>
                  <p className="text-gray-600">Fraud Score: {Math.round(verificationResult.fraudScore)}/100</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-2">Verification Details</h4>
                <p className="text-gray-700">{verificationResult.details}</p>
              </div>

              {verificationResult.certificate && (
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Certificate Information</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Student Name:</span>
                      <p className="font-medium">{verificationResult.certificate.studentName}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">University:</span>
                      <p className="font-medium">{verificationResult.certificate.universityName}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Degree:</span>
                      <p className="font-medium">{verificationResult.certificate.title}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Grade:</span>
                      <p className="font-medium">{verificationResult.certificate.grade}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Issue Date:</span>
                      <p className="font-medium">{new Date(verificationResult.certificate.issueDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex space-x-4">
                <button
                  onClick={() => setVerificationResult(null)}
                  className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Scan Another
                </button>
                <button className="px-6 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                  Save Result
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // History view
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Verification History</h1>
        <p className="text-gray-600">Review all certificate verifications</p>
      </div>

      <div className="space-y-4">
        {verificationHistory.map((verification) => (
          <div key={verification.id} className={`bg-white rounded-lg shadow border-l-4 ${
            verification.result === 'genuine' ? 'border-green-500' :
            verification.result === 'suspicious' ? 'border-yellow-500' : 'border-red-500'
          }`}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getResultIcon(verification.result)}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 capitalize">
                      {verification.result}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {new Date(verification.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Fraud Score</p>
                  <p className="text-lg font-semibold">{verification.fraudScore}/100</p>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{verification.details}</p>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Certificate ID: {verification.certificateId}
                </span>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};