import { useEffect, useState } from 'react';

type Coords = { latitude: number; longitude: number };

export type GeolocationStatus = 'idle' | 'pending' | 'granted' | 'denied' | 'unsupported';

export type GeolocationState = {
    coords: Coords | null;
    status: GeolocationStatus;
    error: string | null;
};

const STORAGE_KEY = 'tabletalk:geolocation';

export function useGeolocation(): GeolocationState {
    const [state, setState] = useState<GeolocationState>(() => {
        if (typeof window === 'undefined') {
            return { coords: null, status: 'idle', error: null };
        }
        const cached = sessionStorage.getItem(STORAGE_KEY);
        if (cached) {
            try {
                const coords = JSON.parse(cached) as Coords;
                return { coords, status: 'granted', error: null };
            } catch {
                /* ignore parse error */
            }
        }
        return { coords: null, status: 'idle', error: null };
    });

    useEffect(() => {
        if (state.status !== 'idle') {
            return;
        }
        if (!('geolocation' in navigator)) {
            setState({ coords: null, status: 'unsupported', error: 'Geolocation not supported.' });
            return;
        }

        setState((prev) => ({ ...prev, status: 'pending' }));

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const coords: Coords = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                };
                sessionStorage.setItem(STORAGE_KEY, JSON.stringify(coords));
                setState({ coords, status: 'granted', error: null });
            },
            (error) => {
                setState({ coords: null, status: 'denied', error: error.message });
            },
            { enableHighAccuracy: false, timeout: 8000, maximumAge: 60_000 },
        );
    }, [state.status]);

    return state;
}
