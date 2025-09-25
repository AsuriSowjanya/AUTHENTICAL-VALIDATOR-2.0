import React, { useState, useRef } from 'react';
import { Upload, FileText, Users, Award, Scan, Camera, CheckCircle, User } from 'lucide-react';
import { Certificate, OCRResult } from '../types';
import { aiService } from '../services/mockAI';
import { blockchainService } from '../services/mockBlockchain';
import { qrService } from '../services/qrService';

interface UniversityPortalProps {
  userId: string;
  currentRoute: string;
}

export const UniversityPortal: React.FC<UniversityPortalProps> = ({ userId, currentRoute }) => {
  const [issuedCertificates, setIssuedCertificates] = useState<Certificate[]>([]);
  const [students, setStudents] = useState([
    { id: '1', name: 'John Smith', email: 'john@example.com', certificates: 2 },
    { id: '2', name: 'Jane Doe', email: 'jane@example.com', certificates: 1 },
    { id: '3', name: 'Robert Davis', email: 'robert@example.com', certificates: 3 }
  ]);
  const [newCertificate, setNewCertificate] = useState({
    studentName: '',
    studentEmail: '',
    title: '',
    description: '',
    grade: '',
    issueDate: new Date().toISOString().split('T')[0]
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null);
  const [processing, setProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setProcessing(true);

    try {
      // Create a temporary URL for the file
      const imageUrl = URL.createObjectURL(file);
      
      // Perform OCR on the uploaded image
      const ocrData = await aiService.performOCR(imageUrl);
      setOcrResult(ocrData);

      // Auto-fill form with OCR data if available
      if (ocrData.extractedFields) {
        setNewCertificate(prev => ({
          ...prev,
          studentName: ocrData.extractedFields.studentName || prev.studentName,
          title: ocrData.extractedFields.degree || prev.title,
          grade: ocrData.extractedFields.grade || prev.grade,
          issueDate: ocrData.extractedFields.date ? new Date(ocrData.extractedFields.date).toISOString().split('T')[0] : prev.issueDate
        }));
      }
    } catch (error) {
      console.error('OCR processing failed:', error);
    } finally {
      setProcessing(false);
    }
  };

  const issueCertificate = async () => {
    if (!newCertificate.studentName || !newCertificate.title) return;

    setProcessing(true);

    try {
      const certificateId = Math.random().toString(36).substr(2, 9);
      const certificateHash = `hash-${certificateId}`;
      
      // Store on blockchain
      const txId = await blockchainService.storeCertificateHash(
        certificateHash,
        userId, // University address
        'student-address' // Student address (would be real in production)
      );

      // Generate QR code
      const qrData = await qrService.generateDynamicQR(certificateId);

      // Perform fraud detection if image was uploaded
      let fraudScore = 0;
      if (selectedFile) {
        const imageUrl = URL.createObjectURL(selectedFile);
        const fraudResult = await aiService.detectFraud(imageUrl);
        fraudScore = fraudResult.fraudScore;
      }

      const certificate: Certificate = {
        id: certificateId,
        studentId: 'student-' + Math.random().toString(36).substr(2, 9),
        universityId: userId,
        title: newCertificate.title,
        description: newCertificate.description,
        issueDate: newCertificate.issueDate,
        grade: newCertificate.grade,
        certificateHash,
        blockchainTxId: txId,
        isVerified: true,
        qrCode: qrData.qrCode,
        qrExpiry: qrData.expiry,
        imageUrl: selectedFile ? URL.createObjectURL(selectedFile) : undefined,
        ocrData: ocrResult || undefined,
        fraudScore
      };

      setIssuedCertificates(prev => [...prev, certificate]);
      
      // Reset form
      setNewCertificate({
        studentName: '',
        studentEmail: '',
        title: '',
        description: '',
        grade: '',
        issueDate: new Date().toISOString().split('T')[0]
      });
      setSelectedFile(null);
      setOcrResult(null);
      
      alert('Certificate issued successfully!');
    } catch (error) {
      console.error('Failed to issue certificate:', error);
      alert('Failed to issue certificate. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (currentRoute === 'dashboard') {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">University Dashboard</h1>
          <p className="text-gray-600">Manage certificates and student records</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Certificates</p>
                <p className="text-2xl font-bold text-gray-900">{issuedCertificates.length}</p>
              </div>
              <Award className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Students</p>
                <p className="text-2xl font-bold text-gray-900">{students.length}</p>
              </div>
              <Users className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Blockchain Records</p>
                <p className="text-2xl font-bold text-gray-900">{issuedCertificates.filter(c => c.blockchainTxId).length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-purple-600" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Verifications</p>
                <p className="text-2xl font-bold text-gray-900">245</p>
              </div>
              <Scan className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Recent Certificates */}
        <div className="bg-white rounded-xl shadow-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Certificates</h3>
          </div>
          <div className="p-6">
            {issuedCertificates.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No certificates issued yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {issuedCertificates.slice(-5).map((certificate) => (
                  <div key={certificate.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Award className="w-8 h-8 text-blue-600" />
                      <div>
                        <h4 className="font-medium text-gray-900">{certificate.title}</h4>
                        <p className="text-sm text-gray-600">Grade: {certificate.grade}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        {new Date(certificate.issueDate).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-green-600">Verified</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (currentRoute === 'issue') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Issue Certificate</h1>
          <p className="text-gray-600">Create and digitize certificates with OCR and blockchain verification</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Certificate Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Student Name</label>
                <input
                  type="text"
                  value={newCertificate.studentName}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, studentName: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter student's full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Student Email</label>
                <input
                  type="email"
                  value={newCertificate.studentEmail}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, studentEmail: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="student@university.edu"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Certificate Title</label>
                <input
                  type="text"
                  value={newCertificate.title}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Bachelor of Science in Computer Science"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newCertificate.description}
                  onChange={(e) => setNewCertificate(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Additional details about the certificate"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Grade</label>
                  <input
                    type="text"
                    value={newCertificate.grade}
                    onChange={(e) => setNewCertificate(prev => ({ ...prev, grade: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="First Class Honors"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date</label>
                  <input
                    type="date"
                    value={newCertificate.issueDate}
                    onChange={(e) => setNewCertificate(prev => ({ ...prev, issueDate: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <button
                onClick={issueCertificate}
                disabled={processing || !newCertificate.studentName || !newCertificate.title}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {processing ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Award className="w-5 h-5" />
                )}
                <span>{processing ? 'Processing...' : 'Issue Certificate'}</span>
              </button>
            </div>
          </div>

          {/* OCR Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Digitize Existing Certificate</h3>
            
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                {selectedFile ? (
                  <div>
                    <img 
                      src={URL.createObjectURL(selectedFile)} 
                      alt="Certificate preview"
                      className="max-w-full h-48 object-contain mx-auto mb-4"
                    />
                    <p className="text-sm text-gray-600">{selectedFile.name}</p>
                  </div>
                ) : (
                  <div>
                    <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Upload an existing certificate for OCR processing</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      ref={fileInputRef}
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2 mx-auto"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Choose File</span>
                    </button>
                  </div>
                )}
              </div>

              {processing && (
                <div className="text-center py-4">
                  <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Processing with OCR and AI...</p>
                </div>
              )}

              {ocrResult && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-medium text-green-800 mb-2">OCR Results</h4>
                  <p className="text-sm text-green-700 mb-3">
                    Confidence: {Math.round(ocrResult.confidence * 100)}%
                  </p>
                  <div className="text-xs text-green-600 bg-white p-3 rounded border">
                    {ocrResult.text.split('\n').map((line, index) => (
                      <div key={index}>{line}</div>
                    ))}
                  </div>
                  {ocrResult.extractedFields && (
                    <div className="mt-3 text-sm text-green-700">
                      <p><strong>Extracted Data:</strong></p>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        {ocrResult.extractedFields.studentName && (
                          <li>Student: {ocrResult.extractedFields.studentName}</li>
                        )}
                        {ocrResult.extractedFields.degree && (
                          <li>Degree: {ocrResult.extractedFields.degree}</li>
                        )}
                        {ocrResult.extractedFields.grade && (
                          <li>Grade: {ocrResult.extractedFields.grade}</li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Students view
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Students</h1>
        <p className="text-gray-600">Manage student records and certificates</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">All Students</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Certificates
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <User className="h-5 w-5 text-blue-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{student.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {student.certificates} certificates
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-blue-600 hover:text-blue-900 mr-4">View</button>
                    <button className="text-green-600 hover:text-green-900">Issue Certificate</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};