import type { PostcodeApiResponse, ValidatedPostcode } from "../types/postcode";

const API_URL = "https://api.getthedata.com/postcode";

async function validateSinglePostcode(
    postcode: string
): Promise<ValidatedPostcode> {
    try {
        const encodedPostcode = encodeURIComponent(postcode);

        const response = await fetch(`${API_URL}/${encodedPostcode}`);

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }

        const result: PostcodeApiResponse = await response.json();

        if (
            result.status !== "match" ||
            result.match_type !== "unit_postcode" ||
            !result.data
        ) {
            return {
                postcode,
                valid: false,
                error: result.error ?? "Invalid or incomplete postcode.",
            };
        }

        const { data } = result;

        if (data.latitude === null || data.longitude === null) {
            return {
                postcode,

                valid: false,
                error: "No geographic coordinates available.",
            };
        }

        return {
            valid: true,
            postcode: data.postcode,
            latitude: Number(data.latitude),
            longitude: Number(data.longitude),
        };
    } catch (error) {
        console.error(`Failed to validate ${postcode}:`, error);

        return {
            postcode,

            valid: false,
            error: "Unable to validate postcode. Please try again.",
        };
    }
}

export async function validatePostcodes(
    postcodes: string[]
): Promise<ValidatedPostcode[]> {
    const uniquePostcodes = [
        ...new Set(
            postcodes
                .map((postcode) => postcode.trim().toUpperCase())
                .filter(Boolean)
        ),
    ];

    return Promise.all(uniquePostcodes.map(validateSinglePostcode));
}
