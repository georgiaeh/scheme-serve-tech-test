import type { CrimeRecord } from "../types/crime";

const CRIME_API_URL = "https://data.police.uk/api/crimes-street/all-crime";

export const fetchCrimes = async (
    latitude: number,
    longitude: number,
    date: string
): Promise<CrimeRecord[]> => {
    const url = new URL(CRIME_API_URL);

    url.searchParams.set("lat", latitude.toString());
    url.searchParams.set("lng", longitude.toString());
    url.searchParams.set("date", date);

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Crime API error: ${response.status}`);
    }

    return response.json();
};
