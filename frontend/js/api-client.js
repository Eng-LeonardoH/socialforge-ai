// SocialForge AI - API Client

const API_BASE = process.env.API_BASE || 'http://localhost:3000/api';

class APIClient {
    static async request(endpoint, options = {}) {
        const url = `${API_BASE}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    static async getInsights() {
        return this.request('/insights');
    }

    static async getAnalytics(period = '7d') {
        return this.request(`/analytics?period=${period}`);
    }

    static async getContent(platform = 'all', period = '7d') {
        return this.request(`/content?platform=${platform}&period=${period}`);
    }
}

// Export for use in main.js
window.APIClient = APIClient;