export interface PostcodeData {
    postcode: string;
    status: "live" | "terminated";
    usertype: "small" | "large";
    easting: number | null;
    northing: number | null;
    country: string;
    latitude: string | null;
    longitude: string | null;
    postcode_no_space: string;
    postcode_area: string;
    postcode_district: string;
    postcode_sector: string;
    outcode: string;
    incode: string;
}

export interface PostcodeApiResponse {
    status: "match" | "no_match";
    match_type?:
        | "unit_postcode"
        | "postcode_sector"
        | "postcode_district"
        | "postcode_area";
    input: string;
    data?: PostcodeData;
    error?: string;
    copyright?: string[];
}

export interface ValidatedPostcode {
    valid: boolean;
    postcode: string;
    latitude?: number;
    longitude?: number;
    error?: string;
}
