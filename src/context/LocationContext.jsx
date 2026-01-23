
import React, { createContext, useContext, useState, useEffect } from 'react';

const LocationContext = createContext();

export function useLocation() {
    return useContext(LocationContext);
}

export function LocationProvider({ children }) {
    const [location, setLocation] = useState(null); // { lat, lng, address }
    const [nearbyFacilities, setNearbyFacilities] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [permissionStatus, setPermissionStatus] = useState('prompt'); // 'prompt', 'granted', 'denied'

    const requestLocation = () => {
        setLoading(true);
        setError(null);

        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser");
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                // Fetch address (Reverse Geocoding)
                try {
                    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
                    const data = await response.json();
                    const address = data.display_name || "Unknown Location";

                    const newLocation = { lat: latitude, lng: longitude, address };
                    setLocation(newLocation);
                    setPermissionStatus('granted');

                    // Auto-fetch facilities
                    fetchNearbyFacilities(latitude, longitude);

                } catch (err) {
                    console.error("Error fetching address:", err);
                    setLocation({ lat: latitude, lng: longitude, address: "Current Location" });
                } finally {
                    setLoading(false);
                }
            },
            (err) => {
                console.error("Geolocation error:", err);
                setPermissionStatus('denied');
                setError("Location access denied. Please enter manually.");
                setLoading(false);
            }
        );
    };

    const setManualLocation = async (manualAddress) => {
        setLoading(true);
        setError(null);
        try {
            // Forward Geocoding
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(manualAddress)}`);
            const data = await response.json();

            if (data && data.length > 0) {
                const { lat, lon, display_name } = data[0];
                const newLocation = { lat: parseFloat(lat), lng: parseFloat(lon), address: display_name };

                setLocation(newLocation);
                setPermissionStatus('granted'); // Treat manual entry as "granted" access to a location
                fetchNearbyFacilities(parseFloat(lat), parseFloat(lon));
            } else {
                setError("Address not found.");
            }
        } catch (err) {
            setError("Failed to find location.");
        } finally {
            setLoading(false);
        }
    };

    const fetchNearbyFacilities = (lat, lng) => {
        // Mock data generation based on location to make it feel "real"
        // We will generate random offsets
        const categories = ['Hospital', 'Pharmacy', 'Clinic'];
        const names = [
            'City General Hospital', 'HealthPlus Pharmacy', 'Sunrise Clinic',
            'Apollo Emergency Care', 'MedLife Chemist', 'CareWell Hospital'
        ];

        const mockFacilities = names.map((name, index) => {
            const latOffset = (Math.random() - 0.5) * 0.05; // Approx +/- 2-3km
            const lngOffset = (Math.random() - 0.5) * 0.05;
            const dist = Math.sqrt(latOffset * latOffset + lngOffset * lngOffset) * 111; // Approx km

            return {
                id: index,
                name: name,
                type: categories[index % categories.length],
                address: `${(Math.random() * 100).toFixed(0)} Main St, Near ${name}`,
                distance: dist.toFixed(1) + ' km',
                lat: lat + latOffset,
                lng: lng + lngOffset
            };
        }).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

        setNearbyFacilities(mockFacilities);
    };

    const value = {
        location,
        nearbyFacilities,
        loading,
        error,
        permissionStatus,
        requestLocation,
        setManualLocation,
        fetchNearbyFacilities
    };

    return (
        <LocationContext.Provider value={value}>
            {children}
        </LocationContext.Provider>
    );
}
