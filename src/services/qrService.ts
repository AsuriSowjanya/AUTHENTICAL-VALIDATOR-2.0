import QRCode from 'qrcode';

class QRService {
  async generateDynamicQR(certificateId: string): Promise<{ qrCode: string; expiry: string }> {
    const timestamp = Date.now();
    const expiry = new Date(timestamp + 24 * 60 * 60 * 1000); // 24 hours
    
    const qrData = {
      certificateId,
      timestamp,
      hash: this.generateHash(`${certificateId}-${timestamp}`)
    };

    const qrString = await QRCode.toDataURL(JSON.stringify(qrData), {
      width: 256,
      margin: 2,
      color: {
        dark: '#1E40AF',
        light: '#FFFFFF'
      }
    });

    return {
      qrCode: qrString,
      expiry: expiry.toISOString()
    };
  }

  parseQRData(qrString: string): { certificateId: string; timestamp: number; hash: string } | null {
    try {
      return JSON.parse(qrString);
    } catch {
      return null;
    }
  }

  isQRValid(qrData: { timestamp: number }): boolean {
    const now = Date.now();
    const expiry = qrData.timestamp + 24 * 60 * 60 * 1000; // 24 hours
    return now < expiry;
  }

  private generateHash(input: string): string {
    let hash = 0;
    for (let i = 0; i < input.length; i++) {
      const char = input.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return hash.toString(16);
  }
}

export const qrService = new QRService();