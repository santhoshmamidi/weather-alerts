import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchAlerts } from './weatherApi';

global.fetch = vi.fn();

describe('weatherApi', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('fetches alerts successfully', async () => {
        const mockData = {
            features: [
                { id: '1', properties: { event: 'Storm' } }
            ]
        };

        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => mockData,
        });

        const alerts = await fetchAlerts();
        expect(alerts).toEqual(mockData.features);
        expect(fetch).toHaveBeenCalledWith('https://api.weather.gov/alerts?limit=500');
    });

    it('handles fetch errors', async () => {
        fetch.mockResolvedValueOnce({
            ok: false,
            statusText: 'Not Found',
        });

        await expect(fetchAlerts()).rejects.toThrow('Error fetching alerts: Not Found');
    });

    it('handles network errors', async () => {
        fetch.mockRejectedValueOnce(new Error('Network Error'));

        await expect(fetchAlerts()).rejects.toThrow('Network Error');
    });
});
