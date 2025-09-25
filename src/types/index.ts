export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'employer' | 'university' | 'admin';
  createdAt: string;
  biometricData?: string;
}

export interface Certificate {
  id: string;
  studentId: string;
  universityId: string;
  title: string;
  description: string;
  issueDate: string;
  grade?: string;
  certificateHash: string;
  blockchainTxId?: string;
  isVerified: boolean;
  qrCode: string;
  qrExpiry: string;
  imageUrl?: string;
  ocrData?: OCRResult;
  fraudScore: number;
}

export interface OCRResult {
  text: string;
  confidence: number;
  extractedFields: {
    studentName?: string;
    institutionName?: string;
    degree?: string;
    date?: string;
    grade?: string;
  };
}

export interface VerificationRequest {
  id: string;
  qrCode: string;
  employerId: string;
  timestamp: string;
  result: 'genuine' | 'suspicious' | 'fake';
  fraudScore: number;
  details: string;
  certificateId?: string;
}

export interface BlockchainRecord {
  txId: string;
  certificateHash: string;
  timestamp: string;
  universityAddress: string;
  studentAddress: string;
}

export interface AnalyticsData {
  totalVerifications: number;
  genuineCount: number;
  suspiciousCount: number;
  fakeCount: number;
  topUniversities: Array<{ name: string; count: number }>;
  fraudTrends: Array<{ date: string; count: number }>;
}