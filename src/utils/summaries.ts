import type { CrimeSearchResult } from "../types/crime";

export interface BreakdownItem {
    name: string;
    count: number;
}

interface PostcodeSummary {
    postcode: string;
    total: number;
    categories: BreakdownItem[];
    outcomes: BreakdownItem[];
}

export const getBreakdown = (values: string[]): BreakdownItem[] => {
    const counts = values.reduce<Record<string, number>>((acc, value) => {
        acc[value] = (acc[value] ?? 0) + 1;
        return acc;
    }, {});

    return Object.entries(counts)
        .map(([name, count]) => ({
            name,
            count,
        }))
        .sort((a, b) => b.count - a.count);
};

export const getPostcodeSummary = (
    result: CrimeSearchResult
): PostcodeSummary => {
    return {
        postcode: result.postcode,
        total: result.crimes.length,
        categories: getBreakdown(result.crimes.map((crime) => crime.category)),
        outcomes: getBreakdown(
            result.crimes.map(
                (crime) =>
                    crime.outcome_status?.category ?? "no-outcome-recorded"
            )
        ),
    };
};
