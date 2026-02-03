const API_URL = import.meta.env.PROD || window.location.hostname !== 'localhost' ? '/api' : 'http://localhost:5000/api';

export const api = {
    async login(username, password) {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        return data;
    },

    async signup(username, password) {
        const res = await fetch(`${API_URL}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        return data;
    },

    async getProgress(token: string) {
        const res = await fetch(`${API_URL}/progress`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (!res.ok) return null;
        return data;
    },

    async saveProgress(token: string, progress: any) {
        const res = await fetch(`${API_URL}/progress`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(progress)
        });
        if (!res.ok) throw new Error('Failed to sync progress');
        return res.json();
    },

    // Admin Access
    async getAllUsers(token: string) {
        const res = await fetch(`${API_URL}/admin/users`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        return data;
    },

    async deleteUser(token: string, userId: string) {
        const res = await fetch(`${API_URL}/admin/users/${userId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Failed to purge identity');
        return res.json();
    }
};
