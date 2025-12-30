export const fetchAlerts = async (limit = 500) => {
    try {
        const response = await fetch(`https://api.weather.gov/alerts?limit=${limit}`);
        if (!response.ok) {
            throw new Error(`Error fetching alerts: ${response.statusText}`);
        }
        const data = await response.json();
        return data.features;
    } catch (error) {
        console.error("Failed to fetch weather alerts:", error);
        throw error;
    }
};
