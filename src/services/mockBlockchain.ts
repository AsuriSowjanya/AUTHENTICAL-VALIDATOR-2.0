import { BlockchainRecord } from '../types';

class MockBlockchainService {
  private records: Map<string, BlockchainRecord> = new Map();

  async storeCertificateHash(
    certificateHash: string,
    universityAddress: string,
    studentAddress: string
  ): Promise<string> {
    // Simulate blockchain transaction
    const txId = `0x${Math.random().toString(16).substr(2, 64)}`;
    
    const record: BlockchainRecord = {
      txId,
      certificateHash,
      timestamp: new Date().toISOString(),
      universityAddress,
      studentAddress,
    };

    this.records.set(certificateHash, record);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return txId;
  }

  async getRecord(certificateHash: string): Promise<BlockchainRecord | null> {
    return this.records.get(certificateHash) || null;
  }

  async verifyIntegrity(certificateHash: string): Promise<boolean> {
    const record = this.records.get(certificateHash);
    return !!record;
  }

  getAllRecords(): BlockchainRecord[] {
    return Array.from(this.records.values());
  }
}

export const blockchainService = new MockBlockchainService();