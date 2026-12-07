export interface CrimeRecord {
    category: string;
    persistent_id: string;
    id: number;
    month: string;
    location: {
        latitude: string;
        longitude: string;
        street: {
            id: number;
            name: string;
        };
    };
    context: string;
    location_type: string;
    location_subtype: string;
    outcome_status: {
        category: string;
        date: string;
    } | null;
}

export interface CrimeSearchResult {
    postcode: string;
    crimes: CrimeRecord[];
}
