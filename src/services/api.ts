const API_BASE_URL = '/api';

class ApiService {
  private async request(endpoint: string, options: RequestInit = {}) {
    const token = localStorage.getItem('auth_token');
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(userData: any) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  // Certificate endpoints
  async getCertificates(userId?: string) {
    const query = userId ? `?userId=${userId}` : '';
    return this.request(`/certificates${query}`);
  }

  async issueCertificate(certificateData: any) {
    return this.request('/certificates/issue', {
      method: 'POST',
      body: JSON.stringify(certificateData),
    });
  }

  async verifyCertificate(qrCode: string) {
    return this.request('/certificates/verify', {
      method: 'POST',
      body: JSON.stringify({ qrCode }),
    });
  }

  async uploadCertificateImage(file: File) {
    const formData = new FormData();
    formData.append('certificate', file);
    
    const token = localStorage.getItem('auth_token');
    const response = await fetch(`${API_BASE_URL}/certificates/upload`, {
      method: 'POST',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: formData,
    });

    return response.json();
  }

  // Analytics endpoints
  async getAnalytics() {
    return this.request('/analytics');
  }

  async getVerificationHistory() {
    return this.request('/verifications');
  }

  // Blockchain endpoints
  async getBlockchainRecord(certificateHash: string) {
    return this.request(`/blockchain/record/${certificateHash}`);
  }
}

export const apiService = new ApiService();