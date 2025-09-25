import { OCRResult } from '../types';

class MockAIService {
  async detectFraud(imageUrl: string): Promise<{ fraudScore: number; details: string }> {
    // Simulate AI fraud detection
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const fraudScore = Math.random() * 100;
    let details = 'Certificate appears genuine';
    
    if (fraudScore > 70) {
      details = 'High risk: Potential image manipulation detected';
    } else if (fraudScore > 40) {
      details = 'Medium risk: Some inconsistencies found';
    }
    
    return { fraudScore, details };
  }

  async performOCR(imageUrl: string): Promise<OCRResult> {
    // Simulate OCR processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockTexts = [
      'Certificate of Completion\nThis is to certify that\nJohn Smith\nhas successfully completed\nBachelor of Science in Computer Science\nAwarded on: June 15, 2023\nGrade: First Class Honors',
      'Certificate of Achievement\nPresented to\nMary Johnson\nFor completing\nMaster of Business Administration\nDate: December 10, 2023\nGPA: 3.8/4.0',
      'Diploma Certificate\nAwarded to\nRobert Davis\nFor successful completion of\nCertificate in Data Science\nIssue Date: March 20, 2024\nGrade: Distinction'
    ];

    const text = mockTexts[Math.floor(Math.random() * mockTexts.length)];
    
    return {
      text,
      confidence: 0.85 + Math.random() * 0.15,
      extractedFields: {
        studentName: text.match(/(?:certify that|Presented to|Awarded to)\s+([A-Z][a-z]+ [A-Z][a-z]+)/)?.[1],
        institutionName: 'Mock University',
        degree: text.match(/(Bachelor|Master|Certificate|Diploma)[^\\n]+/)?.[0],
        date: text.match(/(?:Awarded on|Date|Issue Date):\s*([^\\n]+)/)?.[1],
        grade: text.match(/(?:Grade|GPA):\s*([^\\n]+)/)?.[1],
      }
    };
  }

  async verifyBiometric(storedBiometric: string, providedBiometric: string): Promise<boolean> {
    // Simulate biometric verification
    await new Promise(resolve => setTimeout(resolve, 1000));
    return Math.random() > 0.1; // 90% success rate
  }
}

export const aiService = new MockAIService();