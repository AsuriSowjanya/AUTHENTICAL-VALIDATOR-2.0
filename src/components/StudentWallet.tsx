import React, { useState, useEffect } from 'react';
import { Award, QrCode, Share2, Shield, Eye, Download, RefreshCw } from 'lucide-react';
import { Certificate } from '../types';
import { qrService } from '../services/qrService';

interface StudentWalletProps {
  userId: string;
  currentRoute: string;
}

export const StudentWallet: React.FC<StudentWalletProps> = ({ userId, currentRoute }) => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCertificates();
  }, [userId]);

  const loadCertificates = async () => {
    setLoading(true);
    // Mock certificates for demo
    const mockCertificates: Certificate[] = [
      {
        id: '1',
        studentId: userId,
        universityId: 'univ-1',
        title: 'Bachelor of Science in Computer Science',
        description: 'Completed with First Class Honors',
        issueDate: '2023-06-15',
        grade: 'First Class Honors',
        certificateHash: 'hash123',
        blockchainTxId: '0x1234567890',
        isVerified: true,
        qrCode: '',
        qrExpiry: '',
        fraudScore: 5,
        imageUrl: 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=400'
      },
      {
        id: '2',
        studentId: userId,
        universityId: 'univ-2',
        title: 'Certificate in Data Science',
        description: 'Professional certification program',
        issueDate: '2024-03-20',
        grade: 'Distinction',
        certificateHash: 'hash456',
        isVerified: true,
        qrCode: '',
        qrExpiry: '',
        fraudScore: 3,
        imageUrl: 'https://images.pexels.com/photos/301920/pexels-photo-301920.jpeg?auto=compress&cs=tinysrgb&w=400'
      }
    ];

    // Generate QR codes for certificates
    for (const cert of mockCertificates) {
      const qrData = await qrService.generateDynamicQR(cert.id);
      cert.qrCode = qrData.qrCode;
      cert.qrExpiry = qrData.expiry;
    }

    setCertificates(mockCertificates);
    setLoading(false);
  };

  const refreshQRCode = async (certificateId: string) => {
    const qrData = await qrService.generateDynamicQR(certificateId);
    setCertificates(prev => prev.map(cert => 
      cert.id === certificateId 
        ? { ...cert, qrCode: qrData.qrCode, qrExpiry: qrData.expiry }
        : cert
    ));
  };

  const shareQRCode = (certificate: Certificate) => {
    if (navigator.share) {
      navigator.share({
        title: `Certificate: ${certificate.title}`,
        text: 'Scan this QR code to verify my certificate',
        url: certificate.qrCode
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(certificate.qrCode);
      alert('QR code copied to clipboard!');
    }
  };

  if (currentRoute === 'wallet') {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Certificate Wallet</h1>
          <p className="text-gray-600">Securely store and share your verified certificates</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Certificates List */}
            <div className="lg:col-span-2">
              <div className="space-y-6">
                {certificates.map((certificate) => (
                  <div 
                    key={certificate.id}
                    className={`bg-white rounded-xl shadow-lg p-6 cursor-pointer transition-all hover:shadow-xl ${
                      selectedCertificate?.id === certificate.id ? 'ring-2 ring-blue-500' : ''
                    }`}
                    onClick={() => setSelectedCertificate(certificate)}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                        <Award className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {certificate.title}
                        </h3>
                        <p className="text-gray-600 mb-2">{certificate.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>Issued: {new Date(certificate.issueDate).toLocaleDateString()}</span>
                          <span>Grade: {certificate.grade}</span>
                          {certificate.isVerified && (
                            <div className="flex items-center space-x-1 text-green-600">
                              <Shield className="w-4 h-4" />
                              <span>Verified</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* QR Code Panel */}
            <div className="lg:col-span-1">
              {selectedCertificate ? (
                <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Share Certificate</h3>
                  
                  <div className="text-center mb-6">
                    {selectedCertificate.qrCode ? (
                      <img 
                        src={selectedCertificate.qrCode} 
                        alt="QR Code" 
                        className="w-48 h-48 mx-auto border border-gray-200 rounded-lg"
                      />
                    ) : (
                      <div className="w-48 h-48 mx-auto border border-gray-200 rounded-lg flex items-center justify-center">
                        <QrCode className="w-16 h-16 text-gray-400" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => shareQRCode(selectedCertificate)}
                      className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Share2 className="w-5 h-5" />
                      <span>Share QR Code</span>
                    </button>

                    <button
                      onClick={() => refreshQRCode(selectedCertificate.id)}
                      className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                    >
                      <RefreshCw className="w-5 h-5" />
                      <span>Refresh QR</span>
                    </button>

                    <div className="text-center text-sm text-gray-500">
                      Expires: {new Date(selectedCertificate.qrExpiry).toLocaleString()}
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-2 text-green-800">
                      <Shield className="w-5 h-5" />
                      <span className="font-medium">Security Status</span>
                    </div>
                    <p className="text-sm text-green-700 mt-1">
                      Fraud Score: {selectedCertificate.fraudScore}/100 (Low Risk)
                    </p>
                    <p className="text-sm text-green-700">
                      Blockchain: {selectedCertificate.blockchainTxId ? 'Verified' : 'Pending'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-xl p-8 text-center sticky top-8">
                  <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Certificate</h3>
                  <p className="text-gray-600">Choose a certificate to view and share its QR code</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Certificates detail view
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Certificates</h1>
        <p className="text-gray-600">View detailed information about your certificates</p>
      </div>

      <div className="space-y-6">
        {certificates.map((certificate) => (
          <div key={certificate.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{certificate.title}</h3>
                    <p className="text-gray-600">{certificate.description}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
                    <Eye className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500">Issue Date</p>
                  <p className="font-medium">{new Date(certificate.issueDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Grade</p>
                  <p className="font-medium">{certificate.grade}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Fraud Score</p>
                  <p className="font-medium text-green-600">{certificate.fraudScore}/100</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <div className="flex items-center space-x-1">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-green-600">Verified</span>
                  </div>
                </div>
              </div>

              {certificate.imageUrl && (
                <div className="mb-4">
                  <img 
                    src={certificate.imageUrl} 
                    alt="Certificate"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-500">
                  Blockchain TX: {certificate.blockchainTxId || 'Pending...'}
                </div>
                <button
                  onClick={() => shareQRCode(certificate)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};